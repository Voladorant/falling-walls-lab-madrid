/* Envío de los formularios de la web por correo, con Brevo.
   La clave NO va aquí. Se guarda en Vercel, en Environment Variables, con el
   nombre BREVO_API_KEY. Mientras no exista, la web abre el programa de correo. */

const CORREO_LAB = "fallingwallsspain@gmail.com"; // remitente verificado en Brevo y destino
const CORREO_OK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FORMULARIOS = {
  aviso: {
    asunto: "Aviso convocatoria Falling Walls Lab Madrid 2027",
    campos: { Nombre: [100, true], Correo: [150, true], "Área": [150, false] },
  },
  partners: {
    asunto: "Colaboración con Falling Walls Lab Madrid 2027",
    asuntos: { "Pedir una sesión de Walls That Speak": "Walls That Speak, petición de sesión" },
    campos: { Motivo: [60, false], Nombre: [100, true], "Organización": [150, true], Correo: [150, true], Mensaje: [1500, false] },
  },
};

// Freno sencillo: 5 envíos por conexión cada 10 minutos
const envios = new Map();
function demasiados(ip) {
  const ahora = Date.now();
  if (envios.size > 1000) envios.clear();
  const recientes = (envios.get(ip) || []).filter((t) => ahora - t < 6e5);
  recientes.push(ahora);
  envios.set(ip, recientes);
  return recientes.length > 5;
}

const responder = (status, estado) => Response.json({ estado }, { status, headers: { "Cache-Control": "no-store" } });
const escapar = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export async function POST(request) {
  // Solo se aceptan envíos hechos desde la propia web
  let origen = "";
  try { origen = new URL(request.headers.get("origin")).host; } catch { /* sin origen */ }
  if (!origen || origen !== request.headers.get("host")) return responder(403, "origen");

  const clave = process.env.BREVO_API_KEY;
  if (!clave) return responder(503, "sin-configurar");

  let datos;
  try {
    const texto = await request.text();
    if (texto.length > 10000) return responder(413, "largo");
    datos = JSON.parse(texto);
  } catch { return responder(400, "datos"); }
  if (!datos || typeof datos !== "object") return responder(400, "datos");
  if (datos.web) return responder(200, "ok"); // robot: se descarta sin avisarle

  const form = Object.hasOwn(FORMULARIOS, datos.formulario) && FORMULARIOS[datos.formulario];
  if (!form || datos.privacidad !== true) return responder(400, "datos");

  const valores = {};
  for (const [campo, [max, obligatorio]] of Object.entries(form.campos)) {
    const v = typeof datos[campo] === "string" ? datos[campo].trim() : "";
    if (v.length > max || (obligatorio && !v)) return responder(400, "datos");
    valores[campo] = campo === "Mensaje" ? v : v.replace(/\s+/g, " ");
  }
  if (!CORREO_OK.test(valores.Correo)) return responder(400, "datos");

  if (demasiados(request.headers.get("x-real-ip") || "")) return responder(429, "limite");

  const lineas = Object.entries(valores).filter(([, v]) => v);
  if (datos.idioma === "en") lineas.push(["Idioma", "Escribe desde la versión en inglés"]);
  lineas.push(["Privacidad", "Aceptada el " + new Date().toLocaleString("es-ES", { timeZone: "Europe/Madrid" })]);

  try {
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": clave, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender: { name: "Web Falling Walls Lab Madrid", email: CORREO_LAB },
        to: [{ email: CORREO_LAB }],
        replyTo: { email: valores.Correo, name: valores.Nombre },
        subject: (form.asuntos && Object.hasOwn(form.asuntos, valores.Motivo) && form.asuntos[valores.Motivo]) || form.asunto,
        textContent: lineas.map(([k, v]) => `${k}: ${v}`).join("\n"),
        htmlContent: lineas.map(([k, v]) => `<p><strong>${k}</strong><br>${escapar(v).replace(/\n/g, "<br>")}</p>`).join(""),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) return responder(200, "ok");
    // Al registro va el motivo de Brevo, nunca los datos de la persona
    const motivo = await r.json().catch(() => ({}));
    console.error("Brevo", r.status, motivo.code || "");
  } catch (e) {
    console.error("Brevo", e.name);
  }
  return responder(502, "error");
}
