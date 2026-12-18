/* LB Solutions — lógica de la app */
(() => {
  const D = window.LB;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const mxn = (n) => "$" + n.toLocaleString("es-MX");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wa = (msg) => `https://wa.me/${D.empresa.whatsapp}?text=${encodeURIComponent(msg)}`;
  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const catName = (id) => (D.categorias.find((c) => c.id === id) || {}).nombre || "";

  // Imagen con respaldo si no carga
  const img = (src, alt, ph = "sun") => !src ? `<div class="ph">${icon(ph)}</div>` :
    `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-ph="${ph}" />`;
  document.addEventListener("error", (e) => {
    const t = e.target;
    if (t.tagName === "IMG" && t.dataset.ph) {
      const d = document.createElement("div");
      d.className = "ph";
      d.innerHTML = icon(t.dataset.ph);
      t.replaceWith(d);
    }
  }, true);

  /* ---------- Enlaces globales ---------- */
  $$(".js-wa").forEach((a) => { if (a.dataset.msg) a.href = wa(a.dataset.msg); });
  $$(".js-ig").forEach((a) => (a.href = D.empresa.instagram));
  $$(".js-phone").forEach((el) => (el.textContent = D.empresa.whatsappVisible));
  $$(".js-iguser").forEach((el) => (el.textContent = D.empresa.instagramUser));
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Catálogo ---------- */
  const state = { cat: "todos", q: "" };
  const chips = $("#chips");
  chips.innerHTML = D.categorias
    .map((c) => `<button class="chip" role="tab" data-cat="${c.id}" aria-selected="${c.id === state.cat}">${esc(c.nombre)}</button>`)
    .join("");
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    state.cat = b.dataset.cat;
    $$(".chip", chips).forEach((c) => c.setAttribute("aria-selected", c === b));
    renderProducts();
  });
  $("#search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); renderProducts(); });

  const priceHTML = (p) =>
    p.precio ? `<span class="price">${mxn(p.precio)}<small>MXN</small></span>` : `<span class="price quote">Cotizar</span>`;

  function renderProducts() {
    const list = D.productos.filter((p) => {
      if (state.cat !== "todos" && p.categoria !== state.cat) return false;
      if (!state.q) return true;
      return [p.nombre, p.resumen, catName(p.categoria), ...(p.ideal || [])].join(" ").toLowerCase().includes(state.q);
    });
    $("#products").innerHTML = list
      .map((p, i) => `
        <button class="card" data-id="${p.id}" style="animation-delay:${i * 50}ms" aria-label="Ver ${esc(p.nombre)}">
          <div class="card-media">
            ${p.etiqueta ? `<span class="badge">${esc(p.etiqueta)}</span>` : ""}
            ${img(p.img, p.nombre, p.categoria === "paisajismo" ? "leaf" : "sun")}
          </div>
          <div class="card-body">
            <span class="card-cat">${esc(catName(p.categoria))}</span>
            <h3>${esc(p.nombre)}</h3>
            <p>${esc(p.resumen)}</p>
            <span class="meta">${icon("sun")} ${esc(p.cobertura)}</span>
            <div class="card-foot">${priceHTML(p)}<span class="card-go">${icon("arrow")}</span></div>
          </div>
        </button>`)
      .join("");
    $("#empty").hidden = list.length > 0;
  }
  $("#products").addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    if (c) openSheet(c.dataset.id);
  });
  renderProducts();

  /* ---------- Detalle de producto ---------- */
  const sheet = $("#sheet");
  let current = null, qty = 1;

  function updateSheetWa() {
    const p = current;
    const total = p.precio ? ` (aprox. ${mxn(p.precio * qty)} MXN)` : "";
    $("#qty").textContent = qty;
    $("#sheetWa").href = wa(`Hola LB Solutions, me interesa: ${qty} x ${p.nombre}${total}. ¿Me pueden cotizar?`);
  }
  function openSheet(id) {
    current = D.productos.find((p) => p.id === id);
    if (!current) return;
    qty = 1;
    const p = current;
    $("#sheetMedia").innerHTML = img(p.img, p.nombre, p.categoria === "paisajismo" ? "leaf" : "sun");
    $("#sheetCat").textContent = catName(p.categoria);
    $("#sheetTitle").textContent = p.nombre;
    $("#sheetDesc").textContent = p.resumen;
    $("#sheetPrice").innerHTML = p.precio ? `${mxn(p.precio)} <small>MXN · c/u</small>` : `<span class="price quote">Precio según proyecto</span>`;
    $("#sheetSpecs").innerHTML = (p.specs || []).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
    $("#sheetIdeal").innerHTML = (p.ideal || []).map((t) => `<span>${esc(t)}</span>`).join("");
    updateSheetWa();
    sheet.showModal();
    history.replaceState(null, "", `#producto-${p.id}`);
  }
  $("#qtyMinus").onclick = () => { qty = Math.max(1, qty - 1); updateSheetWa(); };
  $("#qtyPlus").onclick = () => { qty = Math.min(999, qty + 1); updateSheetWa(); };
  $("#sheetClose").onclick = () => sheet.close();
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener("close", () => history.replaceState(null, "", "#catalogo"));
  const deep = location.hash.match(/^#producto-(.+)$/);
  if (deep) openSheet(deep[1]);

  /* ---------- Calculadora ---------- */
  // Modelos con cobertura en m² (reflectores TITAN). Se recalcula si cambia el catálogo.
  let solares = [];
  const leerSolares = () => {
    solares = D.productos
      .filter((p) => p.precio && /m²/.test(p.cobertura || ""))
      .map((p) => ({ ...p, m2: parseInt(String(p.cobertura).replace(/\D/g, ""), 10) }))
      .filter((p) => p.m2 > 0);
  };

  // Combinación más económica que cubre el área (programación dinámica por m²)
  function bestCombo(area) {
    const cost = new Float64Array(area + 1), n = new Int32Array(area + 1), pick = new Int16Array(area + 1);
    for (let x = 1; x <= area; x++) {
      cost[x] = Infinity;
      solares.forEach((p, i) => {
        const prev = Math.max(0, x - p.m2), c = cost[prev] + p.precio, k = n[prev] + 1;
        if (c < cost[x] || (c === cost[x] && k < n[x])) { cost[x] = c; n[x] = k; pick[x] = i; }
      });
    }
    const q = solares.map(() => 0);
    for (let x = area; x > 0; x = Math.max(0, x - solares[pick[x]].m2)) q[pick[x]]++;
    return q.map((k, i) => ({ p: solares[i], q: k })).filter((x) => x.q > 0).sort((a, b) => b.p.m2 - a.p.m2);
  }

  const areaIn = $("#area"), areaRange = $("#areaRange");
  function renderCalc() {
    const area = Math.min(20000, Math.max(1, parseInt(areaIn.value, 10) || 1));
    if (!solares.length) { $("#calcResult").innerHTML = `<p class="muted">Escríbenos y te asesoramos con la mejor opción para tu espacio.</p>`; $("#calcWa").href = wa(`Hola LB Solutions, quiero iluminar aprox. ${area} m². ¿Me pueden asesorar?`); return; }
    const combo = bestCombo(area);
    const total = combo.reduce((s, x) => s + x.q * x.p.precio, 0);
    const units = combo.reduce((s, x) => s + x.q, 0);
    $("#calcResult").innerHTML =
      combo.map((x) => `<div class="combo"><span><strong>${x.q} ×</strong> ${esc(x.p.nombre)}<span class="meta">${x.p.m2} m² c/u</span></span><span>${mxn(x.q * x.p.precio)}</span></div>`).join("") +
      `<div class="combo-total"><span class="muted">${units} luminaria${units > 1 ? "s" : ""} · ${area.toLocaleString("es-MX")} m²</span><strong>${mxn(total)}</strong></div>`;
    const detalle = combo.map((x) => `${x.q} x ${x.p.nombre}`).join(", ");
    $("#calcWa").href = wa(`Hola LB Solutions, quiero iluminar aprox. ${area} m². La calculadora sugiere: ${detalle} (aprox. ${mxn(total)} MXN). ¿Me pueden asesorar?`);
  }
  areaRange.addEventListener("input", () => { areaIn.value = areaRange.value; renderCalc(); });
  areaIn.addEventListener("input", () => { areaRange.value = Math.min(2000, areaIn.value || 0); renderCalc(); });
  leerSolares();
  renderCalc();

  // Precios y productos editados desde el centro de control
  D.cargarCatalogo().then(() => {
    renderProducts();
    leerSolares();
    renderCalc();
    if (deep && !sheet.open) openSheet(deep[1]);
  });

  /* ---------- Servicios, proyectos, pasos, FAQ ---------- */
  $("#services").innerHTML = D.servicios
    .map((s) => `<article class="service reveal"><div class="service-ico">${icon(s.icono)}</div><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p></article>`)
    .join("");

  $("#projects").innerHTML = D.proyectos
    .map((p) => `
      <a class="project reveal" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(p.titulo)} (abre Instagram)">
        ${img(p.img, p.titulo)}
        ${p.video ? `<span class="play">${icon("play")}</span>` : ""}
        <div class="project-info"><small>${esc(p.lugar)}</small><strong>${esc(p.titulo)}</strong></div>
      </a>`)
    .join("");

  $("#steps").innerHTML = D.pasos.map((s) => `<li class="reveal"><strong>${esc(s.titulo)}</strong><p>${esc(s.texto)}</p></li>`).join("");

  $("#faqList").innerHTML = D.faq.map((f) => `<details class="reveal"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");

  /* ---------- Historia: del día a la noche al hacer scroll ---------- */
  const story = $("#inicio.story");
  if (story && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const scene = $("#storyScene");
    const dusk = $(".sc-dusk", story), dark = $(".sc-dark", story), night = $(".sc-night", story);
    const glint = $(".sc-glint", story), bloom = $(".sc-bloom", story);
    const steps = $$(".story-step", story), dots = $$(".story-progress span", story);
    const hud = $(".story-hud", story), hudFill = $("#hudFill"), hudPct = $("#hudPct"), hudLabel = $("#hudLabel"), hudIcon = $("#hudIcon use");
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const ramp = (a, b, p) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

    // Parpadeo al encender: [inicio del tramo (0–1), intensidad]; se mantiene cada valor (efecto de foco que arranca)
    const flicker = [[0, 0], [0.12, 0.55], [0.22, 0.08], [0.36, 0.85], [0.46, 0.25], [0.6, 1], [0.7, 0.75], [0.8, 1]];
    const lampOn = (p) => {
      if (p < 0.68) return 0;
      if (p >= 0.77) return 1;
      const t = (p - 0.68) / 0.09;
      let v = 0;
      for (const [k, val] of flicker) if (t >= k) v = val;
      return v;
    };

    // Coloca brillo y destello sobre el panel y el LED de la foto, respetando object-fit: cover
    function placeFx() {
      const W = scene.clientWidth, H = scene.clientHeight, iw = 1920, ih = 1080;
      const s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
      const ox = parseFloat(getComputedStyle(story).getPropertyValue("--ox")) / 100 || 0.5;
      const offX = (W - dw) * ox, offY = (H - dh) / 2;
      [glint, bloom].forEach((el) => {
        el.style.setProperty("--x", offX + parseFloat(el.dataset.fx) * dw + "px");
        el.style.setProperty("--y", offY + parseFloat(el.dataset.fy) * dh + "px");
      });
    }

    let lastStep = -1, ticking = false;
    function update() {
      ticking = false;
      const r = story.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - innerHeight));
      const on = lampOn(p);
      document.body.classList.toggle("in-story", r.top <= 1 && r.bottom >= innerHeight - 1);

      // Tramos: 0 intro · 1 día (carga) · 2 atardecer · 3 noche
      dusk.style.opacity = ramp(0.42, 0.6, p);
      dark.style.opacity = ramp(0.58, 0.68, p) * 0.55;
      night.style.opacity = on;
      bloom.style.opacity = on * 0.9;
      glint.style.opacity = 1 - ramp(0.3, 0.48, p);

      const step = p < 0.16 ? 0 : p < 0.42 ? 1 : p < 0.68 ? 2 : 3;
      if (step !== lastStep) {
        steps.forEach((el, i) => el.classList.toggle("is-active", i === step));
        dots.forEach((el, i) => el.classList.toggle("on", i < step));
        story.classList.toggle("at-intro", step === 0);
        lastStep = step;
      }

      // Batería: carga de día, llena al atardecer, se usa un poco de noche
      let pct, label, ico;
      if (p < 0.42) { pct = 20 + 80 * ramp(0.14, 0.4, p); label = pct >= 99.5 ? "Batería llena" : "Cargando"; ico = "sun"; }
      else if (on < 1) { pct = 100; label = "Batería llena"; ico = "moon"; }
      else { pct = 100 - 12 * ramp(0.77, 1, p); label = "Encendida"; ico = "bulb"; }
      hudFill.style.width = pct + "%";
      hudPct.textContent = Math.round(pct) + "%";
      hudLabel.textContent = label;
      hudIcon.setAttribute("href", "#i-" + ico);
      hud.classList.toggle("is-on", on >= 1);
    }
    const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", () => { placeFx(); request(); });
    placeFx();
    update();
  }

  /* ---------- Animaciones y navegación activa ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));

  const topbar = $("#topbar");
  const navLinks = $$(".topnav a, .bottomnav a");
  const sections = ["inicio", "catalogo", "calculadora", "servicios", "proyectos", "contacto"].map((id) => document.getElementById(id));
  function onScroll() {
    topbar.classList.toggle("scrolled", scrollY > 8);
    const y = scrollY + innerHeight * 0.35;
    let cur = "inicio";
    sections.forEach((s) => { if (s && s.offsetTop <= y) cur = s.id; });
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
