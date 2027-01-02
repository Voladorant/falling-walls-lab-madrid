/* ==========================================================================
   Falling Walls Lab Spain · Madrid — componentes comunes.
   Cabecera, pie, cinta de partners y banner de cookies se definen AQUÍ
   una sola vez para todas las páginas.
   ========================================================================== */
(function () {
  "use strict";

  /* Las páginas en inglés están en en/ (las crea herramientas/generar_ingles.py) y sus
     textos comunes en js/en.js. t() traduce un texto y pag() enlaza a la página del mismo idioma. */
  var EN = document.documentElement.lang === "en";
  function t(s) { return (EN && window.FW_EN && window.FW_EN[s]) || s; }
  function pag(p) { return (EN ? "en/" : "") + p; }

  var CONFIG = {
    // Partidos en dos para que los robots de spam no los lean en el código
    email: ["fallingwallsspain", "gmail.com"].join("@"),
    emailMuseo: ["culturacientifica", "mncn.csic.es"].join("@"),
    instagram: "https://www.instagram.com/falling_walls_lab_spain/",
    linkedin: "https://www.linkedin.com/company/falling-walls-lab-madrid-spain/",
    youtube: "https://www.youtube.com/@FallingWallsFoundation",
    labInternacional: "https://falling-walls.com/lab"
  };

  var NAV = [
    { href: "el-lab.html", label: "Lab" },
    { href: "ediciones.html", label: "Ediciones" },
    { href: "mapa.html", label: "Mapa" },
    { href: "partners.html", label: "Partners" }
  ];

  var PARTNERS = [
    { id: "csic", alt: "Ministerio de Ciencia, Innovación y Universidades · CSIC · MNCN" },
    { id: "embajada", alt: "Embajada de la República Federal de Alemania" },
    { id: "daad", alt: "DAAD" },
    { id: "sebbm", alt: "SEBBM" },
    { id: "compluemprende", alt: "Compluemprende · UCM" },
    { id: "ajde", alt: "Academia Joven de España" },
    { id: "innogate", alt: "Innogate to Europe" },
    { id: "alsa", alt: "Alsa" }
  ];

  var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var ICONS = {
    li: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.2 8.7h3.9V21H3.2zM5.15 2.8a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5zM9.5 8.7h3.7v1.7h.05c.52-.95 1.8-2 3.7-2 3.95 0 4.7 2.6 4.7 5.95V21h-3.9v-5.9c0-1.4 0-3.2-1.95-3.2s-2.25 1.5-2.25 3.1V21H9.5z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h20a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm10 8.2L3.6 6H3v.4l9 6.6 9-6.6V6h-.6L12 12.2z"/></svg>'
  };

  /* Versiones ligeras de una foto de assets/fotos (las crea herramientas/optimizar_fotos.py) */
  function fotoWeb(src, w) { return src.replace(/^assets\/fotos\/([\w-]+)\.\w+$/, "assets/fotos/web/$1-" + w + ".webp"); }
  function fotoSet(src) { return [640, 1200, 2000].map(function (w) { return fotoWeb(src, w) + " " + w + "w"; }).join(", "); }

  /* ---------- Cabecera ---------- */
  // La página de error no tiene pareja, así que cambia de idioma llevando a la portada
  var pareja = document.querySelector(".brickwall--404") || !/\.html$/.test(current) ? "index.html" : current;
  var idiomas = '<div class="lang" role="group" aria-label="' + t("Idioma") + '">' + [["es", "Castellano", ""], ["en", "English", "en/"]].map(function (l) {
    var este = (l[0] === "en") === EN;
    return '<a href="' + l[2] + pareja + '" lang="' + l[0] + '" hreflang="' + l[0] + '" aria-label="' + l[1] + '"' + (este ? ' aria-current="true"' : "") + ">" + l[0].toUpperCase() + "</a>";
  }).join("") + "</div>";
  var header =
    '<a class="skip" href="' + location.pathname + '#main">' + t("Saltar al contenido") + '</a>' +
    '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="' + pag("index.html") + '"><img src="assets/logos/fwlab-madrid-spain.png" alt="Falling Walls Lab Madrid, Spain" width="678" height="800"></a>' +
      '<button class="nav-toggle" aria-controls="nav" aria-expanded="false" aria-label="' + t("Abrir menú") + '"><span></span><span></span><span></span></button>' +
      '<nav class="nav" id="nav" aria-label="' + t("Principal") + '"><ul>' +
        NAV.map(function (n) { return '<li><a href="' + pag(n.href) + '"' + (n.href === current ? ' aria-current="page"' : "") + ">" + t(n.label) + "</a></li>"; }).join("") +
      '</ul><a class="btn" href="' + pag("inscripciones.html") + '">' + t("Inscripciones") + '</a></nav>' +
      idiomas +
    "</div></header>";

  /* ---------- Cinta de partners + pie ---------- */
  var logosModo = /[?&]logos=luz/.test(location.search) ? "luz" : "muro"; // BORRADOR: dos propuestas
  var logoList = '<ul class="logos logos--' + logosModo + '">' + PARTNERS.map(function (p) { return '<li class="logo--' + p.id + '"><img src="assets/logos/apoyan/' + p.id + '.png" alt="' + esc(t(p.alt)) + '"></li>'; }).join("") + '<li class="logo--tu"><a href="' + pag("partners.html") + '">' + t("Hazte partner") + "</a></li></ul>";
  var band =
    '<section class="partners-band" aria-label="' + t("Organizan y apoyan") + '"><div class="wrap"><p class="partners-band__title">' + t("Organizan y apoyan") + '</p>' +
    logoList + "</div></section>";

  var wallFade = '<div class="wall-fade" aria-hidden="true"><img src="assets/fotos/muro-1989-multitud.jpg" srcset="' + fotoSet("assets/fotos/muro-1989-multitud.jpg") + '" sizes="(max-width: 760px) 130vw, 100vw" alt="" width="2000" height="1248" loading="lazy"></div>';
  var footer = band + wallFade +
    '<footer class="site-footer"><div class="wrap"><div class="footer-grid">' +
      "<div>" +
        '<h4>Falling Walls Lab Spain</h4>' +
        '<p class="footer-note">' + t("Falling Walls Lab Madrid, Spain es un evento organizado de manera independiente. Los organizadores son socios independientes de la Falling Walls Foundation.") + ' <a href="' + pag("el-lab.html#about") + '">' + t("Sobre Falling Walls Lab") + '</a></p>' +
        '<div class="social">' +
          '<a href="' + CONFIG.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + ICONS.ig + "</a>" +
          '<a href="' + CONFIG.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + ICONS.li + "</a>" +
          '<a href="' + CONFIG.youtube + '" target="_blank" rel="noopener" aria-label="YouTube">' + ICONS.yt + "</a>" +
          '<a href="mailto:' + CONFIG.email + '" aria-label="' + t("Correo") + '">' + ICONS.mail + "</a>" +
        "</div>" +
      "</div>" +
      '<div><h4>Lab</h4><ul><li><a href="' + pag("el-lab.html#about") + '">' + t("Sobre Falling Walls Lab") + '</a></li><li><a href="' + pag("el-lab.html#historia") + '">' + t("Nuestra historia") + '</a></li><li><a href="' + pag("inscripciones.html") + '">' + t("Inscripciones") + '</a></li></ul></div>' +
      '<div><h4>' + t("Descubre") + '</h4><ul><li><a href="' + pag("ediciones.html") + '">' + t("Ediciones") + '</a></li><li><a href="' + pag("mapa.html") + '">' + t("Mapa de Labs") + '</a></li><li><a href="' + pag("partners.html") + '">' + t("Hazte partner") + '</a></li></ul></div>' +
      "<div><h4>" + t("Contacto") + "</h4><ul>" +
        '<li><a href="mailto:' + CONFIG.email + '">' + CONFIG.email + "</a></li>" +
        '<li><a href="mailto:' + CONFIG.emailMuseo + '">' + CONFIG.emailMuseo + "</a></li>" +
        '<li><a href="' + CONFIG.labInternacional + '" target="_blank" rel="noopener">falling-walls.com/lab ↗</a></li>' +
      "</ul></div>" +
    "</div>" +
    '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " Falling Walls Lab Spain · Madrid</span>" +
    '<span>' + t("Foto inferior, Berlín, noviembre de 1989") + '</span><span><a href="' + pag("aviso-legal.html") + '">' + t("Aviso legal") + '</a> · <a href="' + pag("terminos.html") + '">' + t("Términos y condiciones") + '</a> · <a href="' + pag("privacidad.html") + '">' + t("Privacidad") + '</a> · <a href="' + pag("cookies.html") + '">Cookies</a></span></div>' +
    "</div></footer>";

  var h = document.getElementById("site-header"); if (h) h.outerHTML = header;
  var f = document.getElementById("site-footer"); if (f) f.outerHTML = footer;

  // Al cambiar de idioma se mantiene la pestaña abierta, por ejemplo la edición de 2024
  document.querySelectorAll(".lang a").forEach(function (a) { a.addEventListener("click", function () { a.hash = location.hash; }); });

  /* ---------- Correo de contacto en los textos ---------- */
  function correoCon(asunto, texto) {
    return "mailto:" + CONFIG.email + (asunto ? "?subject=" + encodeURIComponent(asunto) : "") + (texto ? "&body=" + encodeURIComponent(texto) : "");
  }
  document.querySelectorAll("[data-mail]").forEach(function (el) {
    el.innerHTML = '<a href="' + correoCon(el.getAttribute("data-subject")) + '">' + CONFIG.email + "</a>";
  });

  /* ---------- Menú móvil ---------- */
  var toggle = document.querySelector(".nav-toggle"), nav = document.getElementById("nav");
  if (toggle && nav) toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    if (!open) nav.style.top = document.querySelector(".site-header").getBoundingClientRect().bottom + "px";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", t(open ? "Abrir menú" : "Cerrar menú"));
    nav.classList.toggle("is-open", !open);
    document.body.style.overflow = open ? "" : "hidden";
  });

  /* ==========================================================================
     AVISO DE COOKIES
     Esta web no usa cookies de analítica ni publicidad ni carga contenido de
     terceros (los vídeos son enlaces a YouTube). El aviso solo informa, y se
     recuerda en el navegador (fwl-consent) durante 12 meses.
     ========================================================================== */
  var CONSENT_KEY = "fwl-consent";
  function avisoVisto() {
    try { var c = JSON.parse(store(CONSENT_KEY) || "null"); return !!c && Date.now() - c.t < 365 * 864e5; } catch (e) { return false; }
  }
  if (!avisoVisto()) {
    var aviso = document.createElement("div");
    aviso.className = "consent";
    aviso.setAttribute("role", "region"); aviso.setAttribute("aria-label", t("Aviso de cookies"));
    aviso.innerHTML =
      "<h4>" + t("Tu privacidad") + "</h4>" +
      '<p>' + t("Esta web no usa cookies de analítica ni de publicidad.") + ' <a href="' + pag("cookies.html") + '">' + t("Más información") + "</a></p>" +
      '<div class="row"><button class="btn" type="button">' + t("Entendido") + '</button></div>';
    document.body.appendChild(aviso);
    aviso.querySelector("button").addEventListener("click", function () {
      store(CONSENT_KEY, JSON.stringify({ t: Date.now() }));
      aviso.remove();
    });
  }

  /* ---------- Visor de imágenes (clic para ampliar) ---------- */
  var zoomables = Array.prototype.slice.call(document.querySelectorAll("img.zoom, .fotos img, .carousel img"));
  if (zoomables.length) {
    var lb = document.createElement("dialog");
    lb.className = "lightbox";
    lb.innerHTML = '<div class="lightbox__inner"><img alt=""><p></p></div>' +
      '<button class="lightbox__close" type="button" aria-label="' + t("Cerrar") + '">×</button>' +
      '<button class="lightbox__prev" type="button" aria-label="' + t("Anterior") + '">‹</button>' +
      '<button class="lightbox__next" type="button" aria-label="' + t("Siguiente") + '">›</button>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img"), lbCap = lb.querySelector("p"), idx = 0, grupo = zoomables;
    function caption(img) { var fc = img.closest("figure") && img.closest("figure").querySelector("figcaption"); return (fc && fc.textContent) || img.alt || ""; }
    function open(i) {
      idx = (i + grupo.length) % grupo.length;
      var img = grupo[idx];
      lbImg.src = img.src; lbImg.alt = img.alt; lbCap.textContent = caption(img);
      if (!lb.open) { if (lb.showModal) lb.showModal(); else lb.setAttribute("open", ""); }
    }
    // Las flechas pasan solo las fotos de la misma galería
    function abrir(img) {
      var caja = img.closest(".fotos, .carousel");
      grupo = zoomables.filter(function (z) { return z.closest(".fotos, .carousel") === caja; });
      open(grupo.indexOf(img));
    }
    zoomables.forEach(function (img) {
      img.classList.add("zoom"); img.tabIndex = 0; img.setAttribute("role", "button");
      img.addEventListener("click", function () { abrir(img); });
      img.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(img); } });
    });
    lb.addEventListener("click", function (e) {
      if (e.target.closest(".lightbox__prev")) return open(idx - 1);
      if (e.target.closest(".lightbox__next")) return open(idx + 1);
      if (e.target.closest(".lightbox__close") || e.target === lb || e.target.classList.contains("lightbox__inner")) lb.close();
    });
    lb.addEventListener("close", function () { var tira = grupo[idx].closest(".carousel"); if (tira && tira.irA) tira.irA(idx); });
    lb.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") open(idx - 1); if (e.key === "ArrowRight") open(idx + 1); });
  }

  /* ---------- Comparador deslizante 1989 / hoy ---------- */
  document.querySelectorAll("[data-compare]").forEach(function (box) {
    var range = box.querySelector("input"), touched = false;
    function set(v) { box.style.setProperty("--pos", v + "%"); range.value = v; }
    range.addEventListener("input", function () { touched = true; set(range.value); });
    // Con ratón, la cortina sigue al cursor (como el modo "hover" de los sliders de comparación)
    box.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      touched = true;
      var r = box.getBoundingClientRect();
      set(Math.max(+range.min || 0, Math.min(+range.max || 100, ((e.clientX - r.left) / r.width) * 100)).toFixed(1));
    });
    // Pequeña animación inicial para invitar a moverlo
    if ("IntersectionObserver" in window && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      var seen = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; seen.disconnect();
        var keys = [43, 28, 70, 43], i = 0;
        (function next() { if (touched || i >= keys.length) return; box.style.transition = "none"; animateTo(keys[i++], next); })();
      }, { threshold: 0.5 });
      seen.observe(box);
    }
    function animateTo(to, done) {
      var from = parseFloat(range.value), t0 = performance.now();
      (function step(t) {
        if (touched) return;
        var p = Math.min((t - t0) / 700, 1), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        set((from + (to - from) * e).toFixed(1));
        if (p < 1) requestAnimationFrame(step); else setTimeout(done, 150);
      })(t0);
    }
  });

  /* ---------- Logos de quienes organizan y apoyan ---------- */
  document.querySelectorAll(".logos").forEach(function (ul) {
    if (!("IntersectionObserver" in window) || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var li = Array.prototype.slice.call(ul.children), luz = ul.classList.contains("logos--luz"), turno = -1, reloj = null;
    if (!luz) ul.classList.add("por-caer");
    new IntersectionObserver(function (es, ob) {
      var v = es[es.length - 1].isIntersecting;
      if (!luz) { if (v) { ul.classList.add("cae"); ob.disconnect(); } return; }
      clearInterval(reloj); reloj = null;
      if (v) reloj = setInterval(function () { // se enciende uno cada vez, en su color
        if (ul.matches(":hover")) return;
        if (li[turno]) li[turno].classList.remove("is-on");
        turno = (turno + 1) % li.length; li[turno].classList.add("is-on");
      }, 1300);
    }, { threshold: 0.35 }).observe(ul);
  });

  /* ---------- Línea temporal interactiva ---------- */
  document.querySelectorAll("[data-ttl]").forEach(function (box) {
    var data = JSON.parse(box.querySelector("script[type='application/json']").textContent);
    var years = box.querySelector(".ttl__years"), panel = box.querySelector(".ttl__panel"), idx = 0, timer = null;
    years.innerHTML = '<span class="ttl__track"></span><span class="ttl__fill"></span>' + data.map(function (d, i) {
      return '<button type="button" role="tab" aria-selected="false" data-i="' + i + '">' + esc(d.year) + "</button>";
    }).join("");
    var btns = years.querySelectorAll("button"), fill = years.querySelector(".ttl__fill");
    function show(i, user) {
      idx = (i + data.length) % data.length;
      var d = data[idx];
      btns.forEach(function (b, k) { b.setAttribute("aria-selected", String(k === idx)); b.classList.toggle("is-past", k <= idx); b.tabIndex = k === idx ? 0 : -1; });
      var b = btns[idx]; fill.style.width = (b.offsetLeft + b.offsetWidth / 2) + "px";
      panel.innerHTML = '<div class="ttl__anim"><div class="ttl__year">' + esc(d.year) + "</div><h3>" + esc(d.title) + "</h3><p>" + esc(d.text) + "</p></div>" +
        '<div class="ttl__anim"><div class="ttl__media">' + (d.img ? '<img src="' + esc(fotoWeb(d.img, 1200)) + '" alt="' + esc(d.alt || d.title) + '" loading="lazy">' : "<span>" + esc(d.year) + "</span>") + "</div>" +
        (d.credit ? '<small class="ttl__credit">' + esc(d.credit) + "</small>" : "") + "</div>";
      if (user) { clearInterval(timer); timer = null; }
    }
    years.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) show(+b.getAttribute("data-i"), true); });
    years.addEventListener("keydown", function (e) {
      var k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!k) return;
      e.preventDefault(); show(idx + k, true); btns[idx].focus();
    });
    box.querySelectorAll("[data-step]").forEach(function (b) { b.addEventListener("click", function () { show(idx + +b.getAttribute("data-step"), true); }); });
    show(+(box.getAttribute("data-start") || 0));
    window.addEventListener("resize", function () { var b = btns[idx]; fill.style.width = (b.offsetLeft + b.offsetWidth / 2) + "px"; });

    // Modo scroll: la línea temporal se queda fija y avanza a medida que bajas
    if (box.hasAttribute("data-ttl-scroll")) {
      box.classList.add("ttl--scroll");
      var sticky = document.createElement("div"); sticky.className = "ttl__sticky";
      while (box.firstChild) sticky.appendChild(box.firstChild);
      box.appendChild(sticky);
      sticky.insertAdjacentHTML("beforeend", '<div class="ttl__progress" aria-hidden="true"><i></i></div>');
      var bar = sticky.querySelector(".ttl__progress i");
      var per = window.innerWidth < 760 ? 45 : 55; // vh de scroll por año
      // Si algún mes no cabe entero en la pantalla, la línea no se queda fija y los meses se cambian pulsando
      var pista = document.querySelector("[data-ttl-pista]"), textoPista = pista && pista.textContent;
      var libre = false, ajustar = function () {
        var antes = idx, alto = 0;
        box.classList.remove("ttl--libre");
        data.forEach(function (d, i) { show(i); alto = Math.max(alto, sticky.offsetHeight); });
        show(antes);
        libre = alto > window.innerHeight - parseFloat(getComputedStyle(sticky).top);
        box.classList.toggle("ttl--libre", libre);
        if (pista) pista.textContent = libre ? t("Pulsa un mes para verlo") : textoPista;
        box.style.height = libre ? "auto" : "calc(" + (data.length * per) + "vh + 520px)";
      };
      var onScroll = function () {
        if (libre) return;
        var r = box.getBoundingClientRect(), total = box.offsetHeight - sticky.offsetHeight - 40;
        var p = Math.max(0, Math.min(1, (-r.top + 120) / Math.max(1, total)));
        bar.style.width = (p * 100) + "%";
        var i = Math.min(data.length - 1, Math.floor(p * data.length));
        if (i !== idx) show(i);
      };
      ajustar(); window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
      var ancho = window.innerWidth, altoV = window.innerHeight;
      window.addEventListener("resize", function () { // la barra del navegador del móvil cambia un poco el alto al bajar; eso no cuenta
        if (window.innerWidth === ancho && Math.abs(window.innerHeight - altoV) < 120) return;
        ancho = window.innerWidth; altoV = window.innerHeight; ajustar(); onScroll();
      });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ajustar(); onScroll(); });
      // Pulsar un año lleva al punto de scroll correspondiente
      years.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b || libre) return;
        var total = box.offsetHeight - sticky.offsetHeight - 40;
        window.scrollTo({ top: box.getBoundingClientRect().top + scrollY - 120 + total * (+b.getAttribute("data-i") + 0.5) / data.length, behavior: "smooth" });
      });
      return;
    }
    // Avance automático hasta que la persona interactúa
    if (!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) timer = setInterval(function () { show(idx + 1); }, 5000);
  });

  /* ---------- Tres minutos: reloj de cuenta atrás + línea que se dibuja al bajar ---------- */
  document.querySelectorAll("[data-three]").forEach(function (sec) {
    var path = sec.querySelector(".three__line path");
    function draw() {
      var r = sec.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.max(0, Math.min(1, (vh - r.top) / (r.height + vh * 0.35)));
      path.style.strokeDashoffset = String(1 - p);
    }
    window.addEventListener("scroll", draw, { passive: true }); draw();
    var clock = sec.querySelector("[data-clock]"); if (!clock) return;
    var ring = clock.querySelector(".three__ring"), label = clock.querySelector(".three__time b");
    var DURATION = 12000; // los 180 s se muestran en 12 s
    function run() {
      clock.classList.remove("is-done");
      var t0 = performance.now();
      (function step(t) {
        var p = Math.min(1, (t - t0) / DURATION), left = Math.ceil(180 * (1 - p));
        ring.style.strokeDashoffset = String(p);
        label.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
        if (p < 1) requestAnimationFrame(step);
        else { clock.classList.add("is-done"); setTimeout(run, 3000); }
      })(t0);
    }
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var seen = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { seen.disconnect(); run(); } }, { threshold: 0.4 });
    seen.observe(clock);
  });

  /* ---------- Línea temporal vertical: se rellena y avanza al bajar ---------- */
  document.querySelectorAll("[data-vt]").forEach(function (vt) {
    var fill = vt.querySelector(".vt__line i"), items = vt.querySelectorAll(".vt__item");
    if ("IntersectionObserver" in window) {
      var io3 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io3.unobserve(e.target); } }); }, { rootMargin: "0px 0px -15% 0px" });
      items.forEach(function (it) { io3.observe(it); });
    } else items.forEach(function (it) { it.classList.add("is-in"); });
    function update() {
      var r = vt.getBoundingClientRect(), mark = window.innerHeight * 0.55;
      fill.style.height = Math.max(0, Math.min(r.height, mark - r.top)) + "px";
      var active = null;
      items.forEach(function (it) { var b = it.getBoundingClientRect(), past = b.top + b.height / 2 < mark; it.classList.toggle("is-past", past); if (past) active = it; });
      items.forEach(function (it) { it.classList.toggle("is-active", it === active); });
    }
    window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update); update();
  });

  /* ---------- Portadas interiores con efecto linterna ---------- */
  document.querySelectorAll(".page-head--photo").forEach(function (head) {
    var bg = head.querySelector(".page-head__bg"); if (!bg) return;
    var col = bg.cloneNode(); col.classList.add("page-head__color"); col.removeAttribute("style");
    if (bg.getAttribute("style")) col.setAttribute("style", bg.getAttribute("style"));
    bg.after(col);
    var last = 0, t0 = performance.now();
    function put(x, y) { col.style.setProperty("--x", x + "px"); col.style.setProperty("--y", y + "px"); }
    head.addEventListener("pointermove", function (e) { var r = head.getBoundingClientRect(); last = performance.now(); put(e.clientX - r.left, e.clientY - r.top); });
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    (function wander(t) {
      if (t - last > 2500) { var w = head.clientWidth, h = head.clientHeight, s = (t - t0) / 1000; put(w * (0.7 + 0.2 * Math.sin(s * 0.45)), h * (0.45 + 0.22 * Math.sin(s * 0.7 + 1))); }
      requestAnimationFrame(wander);
    })(t0);
  });

  /* ---------- Normas de marca: «Lab» nunca solo en mayúsculas ----------
     Si un texto con «Falling Walls Lab» está en un estilo en mayúsculas, se muestra tal cual. */
  window.FW_fixLab = function (root) {
    (root || document).querySelectorAll(".kicker, .card__label, .btn, .tag, .place, .podium .place, .brickwall__hint, .float-cta, figcaption").forEach(function (el) {
      if (/\bLab\b/.test(el.textContent) && getComputedStyle(el).textTransform === "uppercase") el.style.textTransform = "none";
    });
  };
  window.FW_fixLab();

  /* ---------- Muro de ladrillos que se derrumba ----------
     data-brickwall="click"  → cae al hacer clic, desde el punto pulsado
     data-wall-img / data-wall-ratio → foto del muro (se ajusta sin deformarse) */
  document.querySelectorAll("[data-brickwall]").forEach(function (box) {
    var grid = box.querySelector(".brickwall__grid");
    var img = box.getAttribute("data-wall-img"), ratio = parseFloat(box.getAttribute("data-wall-ratio")) || 1.5;
    var wallY = parseFloat(box.getAttribute("data-wall-y")); if (isNaN(wallY)) wallY = 0.5; // 0 = arriba, 0.5 = centro
    var narrow = window.innerWidth < 700, cols = narrow ? 6 : 10, rows = narrow ? 5 : 4;
    grid.style.setProperty("--cols", cols); grid.style.setProperty("--rows", rows);
    var bricks = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var b = document.createElement("span");
      b.className = "brick"; b.dataset.r = r; b.dataset.c = c;
      if (img) b.style.backgroundImage = 'url("' + img + '")';
      b.style.setProperty("--rot", (Math.random() * 50 - 25).toFixed(0) + "deg");
      b.style.setProperty("--fall", (120 + Math.random() * 120).toFixed(0) + "%");
      grid.appendChild(b); bricks.push(b);
    }
    // Recorta la foto como "cover": cada ladrillo muestra su trozo exacto, sin estirar
    function layout() {
      var W = box.clientWidth, H = box.clientHeight, cw = W / cols, ch = H / rows;
      var s = Math.max(W / ratio, H) , bw = s * ratio, bh = s;
      if (W / H > ratio) { bw = W; bh = W / ratio; } else { bh = H; bw = H * ratio; }
      var x0 = (W - bw) / 2, y0 = (H - bh) * wallY;
      // Ladrillos de píxeles enteros; con decimales, Firefox deja una línea entre filas
      function medidas(n, lado) { for (var v = [], i = 0; i < n; i++) v.push(Math.round((i + 1) * lado) - Math.round(i * lado) + "px"); return v.join(" "); }
      grid.style.gridTemplateColumns = medidas(cols, cw); grid.style.gridTemplateRows = medidas(rows, ch);
      bricks.forEach(function (b) {
        b.style.backgroundSize = bw + "px " + bh + "px";
        b.style.backgroundPosition = (x0 - Math.round(b.dataset.c * cw)) + "px " + (y0 - Math.round(b.dataset.r * ch)) + "px";
      });
    }
    layout(); window.addEventListener("resize", layout);
    function knockDown(cx, cy) {
      box.classList.add("is-open");
      bricks.forEach(function (b) {
        var d = Math.hypot(b.dataset.c - cx, (b.dataset.r - cy) * 1.6);
        setTimeout(function () { b.classList.add("is-down"); }, d * 130 + Math.random() * 160);
      });
    }
    function rebuild() { box.classList.remove("is-open"); bricks.forEach(function (b) { b.classList.remove("is-down"); }); }
    box.querySelector(".brickwall__redo").addEventListener("click", function (e) { e.stopPropagation(); rebuild(); });
    box.addEventListener("click", function (e) {
      if (box.classList.contains("is-open") || e.target.closest(".brickwall__redo")) return;
      var rc = box.getBoundingClientRect();
      knockDown((e.clientX - rc.left) / rc.width * cols - .5, (e.clientY - rc.top) / rc.height * rows - .5);
    });
  });

  /* ---------- Foco de luz que sigue al cursor (Partners) ---------- */
  document.querySelectorAll("[data-spot]").forEach(function (box) {
    var col = box.querySelector(".spot__color"), last = 0, t0 = performance.now();
    function put(x, y) { col.style.setProperty("--x", x + "px"); col.style.setProperty("--y", y + "px"); }
    box.addEventListener("pointermove", function (e) { var r = box.getBoundingClientRect(); last = performance.now(); put(e.clientX - r.left, e.clientY - r.top); });
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    (function wander(t) {
      if (t - last > 2500) { // sin ratón: el foco recorre la foto despacio
        var w = box.clientWidth, h = box.clientHeight, s = (t - t0) / 1000;
        put(w * (0.62 + 0.28 * Math.sin(s * 0.45)), h * (0.42 + 0.22 * Math.sin(s * 0.7 + 1)));
      }
      requestAnimationFrame(wander);
    })(t0);
  });

  /* ---------- «En imágenes», tira de fotos que se arrastra ----------
     La posición dice qué foto está activa. La primera queda pegada al margen izquierdo y la
     última al derecho, así que nunca hay huecos. Se mueve con ratón, dedo, flechas o ladrillos. */
  document.querySelectorAll("[data-carousel]").forEach(function (c) {
    var pista = c.querySelector(".carousel__track"), fotos = Array.prototype.slice.call(pista.children), n = fotos.length;
    var imgs = fotos.map(function (f) { return f.querySelector("img"); });
    var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var activa = -1, metas = [], arrastre = null, movido = false, pendiente = false, reposo = null, tocando = false, toque = null;
    var pie = document.createElement("div"), ladrillos = document.createElement("div");
    var flecha = function (d) { return '<svg viewBox="0 0 20 40" aria-hidden="true"><path d="' + (d < 0 ? "M17 2 3 20l14 18" : "M3 2l14 18L3 38") + '" fill="none" stroke="currentColor" stroke-width="3.5"/></svg>'; };
    pie.className = "carousel__pie"; ladrillos.className = "carousel__ladrillos";
    pie.innerHTML = '<p class="carousel__texto" aria-live="polite"></p><div class="carousel__nav"><button type="button" aria-label="' + t("Anterior") + '">' + flecha(-1) + '</button><button type="button" aria-label="' + t("Siguiente") + '">' + flecha(1) + "</button></div>";
    ladrillos.innerHTML = fotos.map(function (f, i) { return '<button type="button" tabindex="-1" aria-label="' + t("Foto") + " " + (i + 1) + '"></button>'; }).join("");
    pista.after(pie, ladrillos);
    c.classList.add("is-viva");
    var texto = pie.querySelector("p"), nav = pie.querySelectorAll("button"), marcas = ladrillos.querySelectorAll("button");

    function medir() {
      var lado = parseFloat(getComputedStyle(pista).paddingLeft), libre = pista.clientWidth - 2 * lado, x0 = fotos[0].offsetLeft;
      metas = fotos.map(function (f, i) { return f.offsetLeft - x0 - (n > 1 ? i / (n - 1) : 0) * (libre - f.offsetWidth); });
    }
    function ir(i, ya) {
      i = Math.max(0, Math.min(n - 1, i));
      pista.scrollTo({ left: metas[i], behavior: ya || quieto ? "auto" : "smooth" });
    }
    function pintar() {
      pendiente = false;
      var x = pista.scrollLeft, k = 0;
      while (k < n - 2 && x > metas[k + 1]) k++;
      var foco = n > 1 ? k + Math.max(0, Math.min(1, (x - metas[k]) / (metas[k + 1] - metas[k]))) : 0;
      imgs.forEach(function (im, i) { im.style.setProperty("--f", Math.max(0, 1 - Math.abs(i - foco)).toFixed(3)); });
      var nueva = Math.round(foco);
      if (nueva === activa) return;
      activa = nueva;
      var cap = fotos[activa].querySelector("figcaption");
      texto.innerHTML = "<span>" + esc(cap ? cap.textContent : "") + "</span><small>" + (activa + 1) + " / " + n + "</small>";
      fotos.forEach(function (f, i) { f.classList.toggle("is-activa", i === activa); imgs[i].tabIndex = i === activa ? 0 : -1; });
      marcas.forEach(function (m, i) { m.classList.toggle("is-vista", i <= activa); });
      nav[0].disabled = activa === 0; nav[1].disabled = activa === n - 1;
    }
    // Al soltar, la foto más cercana termina de encajar
    function encajar() { clearTimeout(reposo); reposo = setTimeout(function () { 
      if (arrastre || tocando) return;
      // Con el dedo basta un gesto corto para pasar de foto
      var dx = toque ? pista.scrollLeft - toque.left : 0, i = toque && activa === toque.desde && Math.abs(dx) > 30 ? activa + (dx > 0 ? 1 : -1) : activa;
      toque = null;
      if (Math.abs(pista.scrollLeft - metas[Math.max(0, Math.min(n - 1, i))]) > 2) ir(i);
    }, 140); }
    pista.addEventListener("scroll", function () { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } encajar(); }, { passive: true });
    pista.addEventListener("touchstart", function () { tocando = true; toque = { left: pista.scrollLeft, desde: activa }; }, { passive: true });
    ["touchend", "touchcancel"].forEach(function (ev) { pista.addEventListener(ev, function () { tocando = false; encajar(); }, { passive: true }); });

    // Arrastrar con el ratón. En pantallas táctiles ya lo hace el navegador
    pista.addEventListener("pointerdown", function (e) {
      movido = false;
      if (e.pointerType === "mouse" && e.button === 0) arrastre = { x: e.clientX, left: pista.scrollLeft, desde: activa };
    });
    window.addEventListener("pointermove", function (e) {
      if (!arrastre) return;
      var dx = e.clientX - arrastre.x;
      if (!movido && Math.abs(dx) < 6) return;
      movido = true; pista.classList.add("is-arrastrando");
      pista.scrollLeft = arrastre.left - dx;
    });
    function soltar(e) {
      if (!arrastre) return;
      var dx = e.clientX - arrastre.x, desde = arrastre.desde;
      arrastre = null; pista.classList.remove("is-arrastrando");
      if (movido) ir(activa === desde && Math.abs(dx) > 50 ? desde + (dx < 0 ? 1 : -1) : activa);
    }
    window.addEventListener("pointerup", soltar); window.addEventListener("pointercancel", soltar);
    pista.addEventListener("dragstart", function (e) { e.preventDefault(); });

    // La foto en color se abre a pantalla completa (visor de imágenes). Las demás pasan a ser la activa
    pista.addEventListener("click", function (e) {
      var i = imgs.indexOf(e.target);
      if (movido || (i >= 0 && i !== activa)) { e.stopPropagation(); if (!movido) ir(i); }
      movido = false;
    }, true);
    pista.addEventListener("keydown", function (e) {
      var i = e.key === "ArrowRight" ? activa + 1 : e.key === "ArrowLeft" ? activa - 1 : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
      if (i < 0 || i >= n) return;
      e.preventDefault(); imgs[i].focus({ preventScroll: true }); ir(i);
    });
    nav[0].addEventListener("click", function () { ir(activa - 1); }); nav[1].addEventListener("click", function () { ir(activa + 1); });
    marcas.forEach(function (m, i) { m.addEventListener("click", function () { ir(i); }); });
    c.irA = function (i) { ir(i, true); }; // al cerrar el visor, la tira queda en la última foto vista
    window.addEventListener("resize", function () { var i = activa; medir(); ir(i, true); });
    medir(); pintar();
  });

  /* ---------- Pestañas ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (box) {
    var btns = box.querySelectorAll('[role="tab"]');
    function show(b) {
      btns.forEach(function (x) { var on = x === b; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute("aria-controls")).hidden = !on; });
      try { history.replaceState(null, "", location.pathname + "#" + b.id); } catch (e) {}
    }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { show(b); });
      b.addEventListener("keydown", function (e) {
        var k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!k) return;
        var n = btns[(i + k + btns.length) % btns.length]; n.focus(); show(n);
      });
    });
    var start = location.hash && box.querySelector(location.hash + '[role="tab"]');
    if (start) show(start);
  });

  /* ---------- Aparición y contadores ---------- */
  function countUp(el) {
    var to = parseFloat(el.getAttribute("data-count")), pre = el.getAttribute("data-prefix") || "", suf = el.getAttribute("data-suffix") || "", t0 = performance.now();
    (function step(t) {
      var p = Math.min((t - t0) / 1600, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(to * e).toLocaleString(EN ? "en-GB" : "es-ES") + suf;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  var animated = document.querySelectorAll(".reveal, .slide-in, [data-count]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        if (e.target.hasAttribute("data-count")) countUp(e.target);
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -40px 0px" });
    animated.forEach(function (el) { io.observe(el); });
  } else animated.forEach(function (el) { el.classList.add("is-in"); });

  /* ---------- Formato móvil (css/movil.css) ----------
     Marcas de las tiras que se deslizan y botones que despliegan los bloques largos.
     En ordenador están ocultos y no cambian nada. */
  document.querySelectorAll(".season__grid, .vt ol, .benefits").forEach(function (tira) {
    var marcas = document.createElement("div"), piezas = tira.children;
    marcas.className = "tira solo-movil"; marcas.setAttribute("aria-hidden", "true");
    marcas.innerHTML = Array.prototype.map.call(piezas, function (p, i) { return "<i" + (i ? "" : ' class="is-vista"') + "></i>"; }).join("");
    tira.insertAdjacentElement("afterend", marcas);
    tira.addEventListener("scroll", function () {
      var paso = piezas[1].offsetLeft - piezas[0].offsetLeft, fin = tira.scrollLeft + tira.clientWidth >= tira.scrollWidth - 4;
      var vista = fin ? piezas.length - 1 : Math.round(tira.scrollLeft / paso);
      Array.prototype.forEach.call(marcas.children, function (m, i) { m.classList.toggle("is-vista", i <= vista); });
    }, { passive: true });
  });
  function plegar(bloque, clase, texto) {
    var boton = document.createElement("button");
    boton.type = "button"; boton.className = "btn btn--line desplegar solo-movil"; boton.textContent = texto;
    bloque.classList.add(clase);
    bloque.insertAdjacentElement("afterend", boton);
    boton.addEventListener("click", function () { bloque.classList.remove(clase); boton.remove(); });
  }
  document.querySelectorAll(".about-text__body").forEach(function (b) { plegar(b, "plegado--texto", t("Leer más")); });
  document.querySelectorAll(".fotos").forEach(function (b) { if (b.children.length > 2) plegar(b, "plegado--fotos", t("Ver todas las fotos")); });

  /* ---------- Botones que abren un correo ---------- */
  // Los botones de Partners abren un correo con el asunto puesto. También bajan a Contacto,
  // donde se ve la dirección, por si el ordenador no tiene programa de correo
  document.querySelectorAll("a[data-subject]").forEach(function (a) {
    a.addEventListener("click", function () {
      var campo = a.hasAttribute("data-lleva-pregunta") && document.getElementById("m-pregunta"), pregunta = campo ? campo.value.trim() : "";
      var texto = pregunta && t("Nuestra pregunta para el muro es") + (EN ? " “" : " «") + pregunta + (EN ? "”" : "»");
      setTimeout(function () { location.href = correoCon(a.getAttribute("data-subject"), texto); });
    });
  });

  /* ---------- Arco de piezas y muro de preguntas (Partners) ---------- */
  document.querySelectorAll("[data-arco]").forEach(function (arco) {
    if (!("IntersectionObserver" in window)) return;
    arco.classList.add("va-a-caer");
    var ioArco = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { ioArco.disconnect(); arco.classList.remove("va-a-caer"); arco.classList.add("cae"); }
    }, { threshold: 0.35 });
    ioArco.observe(arco);
  });
  document.querySelectorAll("[data-muro]").forEach(function (muro) {
    var piezas = muro.querySelectorAll("button.muro__pieza"), tuya = muro.querySelector("[data-pregunta]"), campo = muro.querySelector("input"), vacia = tuya.textContent;
    piezas.forEach(function (p) {
      p.addEventListener("click", function () { piezas.forEach(function (x) { x.classList.toggle("is-on", x === p && !p.classList.contains("is-on")); }); });
    });
    // Lo que se escribe aparece en el muro. No se guarda ni se envía hasta mandar el correo
    campo.addEventListener("input", function () { tuya.textContent = campo.value.trim() || vacia; tuya.parentNode.classList.toggle("is-on", !!campo.value.trim()); });
  });

  /* ==========================================================================
     MAPA DE LABS (d3 + world-atlas)
     ========================================================================== */
  // Las librerías del mapa pesan, así que se cargan cuando el mapa está a punto de verse
  function cargar(src, listo) { var s = document.createElement("script"); s.src = src; s.onload = listo; document.head.appendChild(s); }
  var mapBox = document.querySelector("[data-labmap]");
  if (mapBox && window.FW_LABS) {
    var cargarMapa = function () { cargar("assets/vendor/d3.min.js", function () { cargar("assets/vendor/topojson-client.min.js", pintarMapa); }); };
    if ("IntersectionObserver" in window) {
      var ioMapa = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { ioMapa.disconnect(); cargarMapa(); } }, { rootMargin: "600px" });
      ioMapa.observe(mapBox);
    } else cargarMapa();
  }
  function pintarMapa() {
    var labs = window.FW_LABS, compact = mapBox.hasAttribute("data-compact");
    var W = 960, H = 470, BERLIN = [13.405, 52.52];
    var svg = d3.select(mapBox).append("svg").attr("class", "map").attr("viewBox", "0 0 " + W + " " + H).attr("role", "img").attr("aria-label", t("Mapa de Falling Walls Labs con rutas hacia Berlín"));
    var tip = d3.select(mapBox).append("div").attr("class", "map-tip");
    var proj = d3.geoNaturalEarth1().scale(178).translate([W / 2 - 10, H / 2 + 30]);
    var path = d3.geoPath(proj);
    var gLand = svg.append("g"), gArc = svg.append("g"), gLab = svg.append("g"), gTop = svg.append("g");
    var listEl = document.getElementById("labList"), segEl = document.getElementById("labSeg");

    d3.json("assets/vendor/countries-110m.json").then(function (world) {
      var land = topojson.feature(world, world.objects.countries).features.filter(function (c) { return c.id !== "010"; });
      gLand.selectAll("path").data(land).join("path").attr("class", function (c) { return "land" + (c.id === "724" ? " is-spain" : ""); }).attr("d", path);
      draw(labs);
    }).catch(function () { draw(labs); });

    function arcD(l) { return path({ type: "LineString", coordinates: [[l.lon, l.lat], BERLIN] }); }
    function showTip(l) {
      if (!l) return;
      var p = proj([l.lon, l.lat]), r = mapBox.querySelector("svg").getBoundingClientRect(), k = r.width / W;
      tip.html(esc(l.nombre) + "<small>" + esc(t(l.pais)) + "</small>").style("left", p[0] * k + "px").style("top", p[1] * k + "px").classed("is-on", true);
      gLab.selectAll(".lab").classed("is-active", function (d) { return d === l; });
      gArc.selectAll(".arc").style("opacity", function (d) { return d === l ? 1 : .15; }).style("stroke-width", function (d) { return d === l ? 2.5 : 1.2; });
      if (listEl) listEl.querySelectorAll("button").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-n") === l.nombre); });
    }
    function hideTip() { tip.classed("is-on", false); gLab.selectAll(".lab").classed("is-active", false); gArc.selectAll(".arc").style("opacity", null).style("stroke-width", null); }
    function draw(data) {
      var arcs = gArc.selectAll(".arc").data(data, function (d) { return d.nombre; });
      arcs.exit().transition().duration(300).style("opacity", 0).remove();
      arcs.enter().append("path").attr("class", "arc").attr("d", arcD)
        .each(function () { var L = this.getTotalLength(); d3.select(this).attr("stroke-dasharray", L).attr("stroke-dashoffset", L); })
        .transition().delay(function (d, i) { return 300 + i * 40; }).duration(1100).ease(d3.easeCubicOut).attr("stroke-dashoffset", 0);
      var dots = gLab.selectAll(".lab").data(data, function (d) { return d.nombre; });
      dots.exit().transition().duration(300).attr("r", 0).remove();
      dots.enter().append("circle").attr("class", function (d) { return "lab" + (d.es ? " is-es" : ""); })
        .attr("cx", function (d) { return proj([d.lon, d.lat])[0]; }).attr("cy", function (d) { return proj([d.lon, d.lat])[1]; }).attr("r", 0)
        .on("mouseenter", function (e, d) { showTip(d); }).on("mouseleave", hideTip).on("click", function (e, d) { if (!compact) e.stopPropagation(); showTip(d); showCard(d); })
        .transition().delay(function (d, i) { return i * 40; }).duration(400).attr("r", function (d) { return d.es ? 6 : 4.5; });
      gTop.selectAll("*").remove();
      var b = proj(BERLIN);
      gTop.append("circle").attr("class", "pulse").attr("cx", b[0]).attr("cy", b[1]).attr("r", 6);
      gTop.append("circle").attr("class", "berlin").attr("cx", b[0]).attr("cy", b[1]).attr("r", 7);
      gTop.append("text").attr("class", "berlin-label").attr("x", b[0] + 11).attr("y", b[1] - 8).text(t("Berlín · Global Finale"));
      data.filter(function (d) { return d.es; }).forEach(function (d) { var p = proj([d.lon, d.lat]); gTop.append("circle").attr("class", "pulse").attr("cx", p[0]).attr("cy", p[1]).attr("r", 5); });
      if (listEl) listEl.innerHTML = data.slice().sort(function (a, b) { return (b.es ? 1 : 0) - (a.es ? 1 : 0) || t(a.pais).localeCompare(t(b.pais), EN ? "en" : "es"); })
        .map(function (l) { return '<button type="button" data-n="' + esc(l.nombre) + '">' + esc(l.nombre) + "<span>" + esc(t(l.pais)) + "</span></button>"; }).join("");
      var n = document.getElementById("labCount"), c = document.getElementById("labCountries");
      if (n) n.textContent = data.length;
      if (c) c.textContent = new Set(data.map(function (d) { return d.pais; })).size;
    }
    function byName(b) { return labs.filter(function (l) { return l.nombre === b.getAttribute("data-n"); })[0]; }
    // Ficha del Lab: enlace a su página oficial (o al listado de Labs) y contacto
    var cardEl = document.getElementById("labCard");
    function showCard(l) {
      if (!cardEl || !l) return;
      var url = l.url || "https://falling-walls.com/lab/apply";
      cardEl.hidden = false;
      cardEl.innerHTML = "<h3>Falling Walls Lab " + esc(l.nombre) + "</h3>" +
        "<p>" + esc(t(l.pais)) + " · " + esc(t(l.region)) + (l.host ? " · " + esc(t(l.host)) : "") + "</p>" +
        '<div class="cta-row" style="margin:0">' +
          '<a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">' + t(l.url ? "Ver Lab" : "Ver Labs en falling-walls.com") + " ↗</a>" +
          (l.email ? '<a class="btn btn--line" href="mailto:' + esc(l.email) + '">' + t("Contactar") + "</a>" : "") +
          (l.es && l.nombre.indexOf("Madrid") === 0 ? '<a class="btn btn--line" href="' + pag("inscripciones.html") + '">' + t("Inscripciones") + "</a>" : "") +
        "</div>";
      if (window.FW_fixLab) window.FW_fixLab(cardEl);
    }
    if (listEl) {
      listEl.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { showTip(byName(b)); showCard(byName(b)); } });
      listEl.addEventListener("mouseover", function (e) { var b = e.target.closest("button"); if (b) showTip(byName(b)); });
      listEl.addEventListener("focusin", function (e) { var b = e.target.closest("button"); if (b) showTip(byName(b)); });
      listEl.addEventListener("mouseleave", hideTip);
    }
    if (segEl) {
      var regions = ["Todas"].concat(Array.from(new Set(labs.map(function (l) { return l.region; }))));
      segEl.innerHTML = regions.map(function (r, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-r="' + r + '">' + t(r) + "</button>"; }).join("");
      segEl.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        segEl.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        var r = b.getAttribute("data-r"); hideTip();
        draw(r === "Todas" ? labs : labs.filter(function (l) { return l.region === r; }));
      });
    }
    if (compact) svg.on("click", function () { location.href = pag("mapa.html"); }).style("cursor", "pointer");
  }
})();
