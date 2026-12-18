/* ==========================================================
   LB Solutions — Centro de control (cotizaciones, pedidos, clientes)
   ========================================================== */
import * as db from "./db.js";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (n) => `<svg class="ico"><use href="#i-${n}"/></svg>`;
const view = $("#view");
const LB = window.LB;
const catalogo = () => LB.productos.filter((p) => p.precio);
const NOMBRE = { cotizacion: "Cotización", pedido: "Pedido" };

let dirty = false;
let ajustes = null;

/* ---------- Utilidades ---------- */
function toast(msg, err = false) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.toggle("err", err);
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 2800);
}
function addDays(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d + n);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}
function estadoReal(d) {
  if (d.tipo === "cotizacion" && ["borrador", "enviada"].includes(d.estado) && d.fecha && addDays(d.fecha, d.vigencia_dias || 0) < db.hoyISO()) return "vencida";
  return d.estado;
}
function estadoNombre(d) {
  const e = estadoReal(d);
  if (e === "vencida") return "Vencida";
  return (db.ESTADOS[d.tipo].find(([k]) => k === e) || [e, e])[1];
}
const pill = (d) => `<span class="pill ${estadoReal(d)}">${esc(estadoNombre(d))}</span>`;
const fechaCorta = (iso) => (iso ? new Date(iso.slice(0, 10) + "T12:00").toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" }) : "");
function waLink(tel, texto) {
  let n = String(tel || "").replace(/\D/g, "");
  if (n.length === 10) n = "52" + n;
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(texto)}` : "";
}
function confirmar(texto, ok = "Sí, continuar", peligro = false) {
  return new Promise((res) => {
    const d = document.createElement("dialog");
    d.className = "modal";
    d.innerHTML = `<div class="modal-body"><p>${esc(texto)}</p><div class="modal-foot"><button class="btn btn-ghost" value="no">Cancelar</button><button class="btn ${peligro ? "btn-danger" : "btn-primary"}" value="si">${esc(ok)}</button></div></div>`;
    document.body.append(d);
    d.addEventListener("click", (e) => { const v = e.target.closest("button")?.value; if (v) { d.close(); res(v === "si"); } });
    d.addEventListener("close", () => { d.remove(); res(false); });
    d.showModal();
  });
}
const mobileTop = () => `<div class="mobile-top"><img src="../assets/brand/logo-horizontal.png" alt="LB Solutions" /><button class="btn btn-ghost btn-sm" type="button" data-logout>${icon("out")}Salir</button></div>`;
const demoBar = () => (db.DEMO ? `<div class="demo-bar"><span><strong>Modo demostración:</strong> los datos se guardan solo en este navegador. Conecta Supabase en <code>admin/config.js</code> para usarlo en serio.</span><button class="btn btn-ghost btn-sm" type="button" data-reset-demo>Reiniciar datos de ejemplo</button></div>` : "");

/* ---------- Acceso ---------- */
async function start() {
  $("#demoNote").hidden = !db.DEMO;
  $("#forgotBtn").hidden = db.DEMO;
  db.onAuthChange((event, user) => {
    if (event === "PASSWORD_RECOVERY") showRecovery();
    else if (event === "SIGNED_OUT") showLogin();
  });
  const user = await db.getUser();
  if (user && !location.hash.includes("type=recovery")) enter(user);
  else if (!location.hash.includes("type=recovery")) showLogin();
}
function showLogin() {
  $("#app").hidden = true;
  $("#login").hidden = false;
  $("#loginForm").hidden = false;
  $("#newPassForm").hidden = true;
}
function showRecovery() {
  $("#app").hidden = true;
  $("#login").hidden = false;
  $("#loginForm").hidden = true;
  $("#newPassForm").hidden = false;
}
$("#loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = new FormData(e.target), btn = $("button[type=submit]", e.target);
  btn.disabled = true; $("#loginError").textContent = "";
  try { enter(await db.signIn(f.get("email").trim(), f.get("password"))); }
  catch (err) { $("#loginError").textContent = err.message; }
  finally { btn.disabled = false; }
});
$("#forgotBtn").addEventListener("click", async () => {
  const email = $("#loginForm [name=email]").value.trim();
  if (!email) { $("#loginError").textContent = "Escribe tu correo y vuelve a pulsar aquí."; return; }
  try { await db.resetPassword(email); $("#loginError").textContent = ""; toast("Te enviamos un correo para cambiar la contraseña."); }
  catch (err) { $("#loginError").textContent = err.message; }
});
$("#newPassForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try { await db.updatePassword(new FormData(e.target).get("password")); history.replaceState(null, "", location.pathname); toast("Contraseña actualizada."); enter(await db.getUser()); }
  catch (err) { $("#newPassError").textContent = err.message; }
});
async function logout() { await db.signOut(); location.hash = ""; showLogin(); }
$("#logoutBtn").addEventListener("click", logout);

async function enter(user) {
  if (!(await db.esAdmin())) {
    await db.signOut();
    showLogin();
    $("#loginError").textContent = "Tu usuario no tiene acceso al centro de control. Pide que te den de alta como administrador.";
    return;
  }
  $("#login").hidden = true;
  $("#app").hidden = false;
  $("#userEmail").textContent = user.email || "";
  ajustes = await db.getAjustes().catch(() => ({ ...db.AJUSTES_BASE }));
  LB.aplicarCatalogo(await db.listProductos().catch(() => []));
  if (!location.hash.startsWith("#/")) location.replace("#/inicio");
  else route();
}

/* ---------- Rutas ---------- */
let lastHash = location.hash;
window.addEventListener("hashchange", async () => {
  if (dirty && !(await confirmar("Tienes cambios sin guardar. ¿Salir sin guardar?", "Salir sin guardar", true))) {
    history.replaceState(null, "", lastHash);
    return;
  }
  dirty = false;
  route();
});
window.addEventListener("beforeunload", (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } });

async function route() {
  if ($("#app").hidden) return;
  lastHash = location.hash;
  const [, r, a] = location.hash.split("/");
  $$(".side-nav a").forEach((l) => l.classList.toggle("active", l.dataset.r === r));
  view.innerHTML = `<p class="loading">Cargando…</p>`;
  try {
    if (r === "cotizaciones") await renderLista("cotizacion");
    else if (r === "pedidos") await renderLista("pedido");
    else if (r === "nuevo") await renderEditor(null, a === "pedido" ? "pedido" : "cotizacion");
    else if (r === "doc") await renderEditor(a);
    else if (r === "clientes") await renderClientes();
    else if (r === "ajustes" && a === "catalogo") await renderCatalogo();
    else if (r === "ajustes") await renderAjustes();
    else await renderInicio();
  } catch (err) {
    view.innerHTML = `${mobileTop()}<div class="empty">No se pudo cargar: ${esc(err.message)}</div>`;
  }
  view.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
document.addEventListener("click", async (e) => {
  if (e.target.closest("[data-logout]")) logout();
  if (e.target.closest("[data-reset-demo]") && (await confirmar("Se borrarán los datos de prueba de este navegador.", "Reiniciar", true))) { db.resetDemo(); ajustes = await db.getAjustes(); LB.aplicarCatalogo([]); route(); }
});

/* ---------- Inicio ---------- */
async function renderInicio() {
  const docs = await db.listDocs();
  const cots = docs.filter((d) => d.tipo === "cotizacion");
  const peds = docs.filter((d) => d.tipo === "pedido");
  const abiertas = cots.filter((d) => ["borrador", "enviada"].includes(estadoReal(d)));
  const mes = db.hoyISO().slice(0, 7);
  const delMes = cots.filter((d) => (d.fecha || "").startsWith(mes));
  const activos = peds.filter((d) => ["pendiente", "en_proceso"].includes(d.estado));
  const porCobrar = peds.filter((d) => d.estado !== "cancelado").reduce((s, d) => s + Math.max(0, (+d.total || 0) - (+d.pagado || 0)), 0);
  const aceptadas = cots.filter((d) => d.estado === "aceptada").length;
  const cerradas = cots.filter((d) => ["aceptada", "rechazada"].includes(d.estado)).length;

  view.innerHTML = `${mobileTop()}${demoBar()}
    <div class="page-head">
      <div><p class="eyebrow">Centro de control</p><h1>Hola${ajustes.responsable ? ", " + esc(ajustes.responsable.split(" ")[0]) : ""}</h1></div>
      <div class="head-actions">
        <a class="btn btn-ghost" href="#/nuevo/pedido">${icon("plus")}Nuevo pedido</a>
        <a class="btn btn-primary" href="#/nuevo/cotizacion">${icon("plus")}Nueva cotización</a>
      </div>
    </div>
    <div class="kpis">
      <div class="kpi hl"><small>Por cobrar</small><strong>${db.mxn(porCobrar)}</strong><span>Saldo de pedidos</span></div>
      <div class="kpi"><small>Cotizaciones abiertas</small><strong>${abiertas.length}</strong><span>${db.mxn(abiertas.reduce((s, d) => s + (+d.total || 0), 0))}</span></div>
      <div class="kpi"><small>Cotizado este mes</small><strong>${db.mxn(delMes.reduce((s, d) => s + (+d.total || 0), 0))}</strong><span>${delMes.length} cotización${delMes.length === 1 ? "" : "es"}</span></div>
      <div class="kpi"><small>Pedidos activos</small><strong>${activos.length}</strong><span>${cerradas ? Math.round((aceptadas / cerradas) * 100) + "% de cotizaciones aceptadas" : "Sin cotizaciones cerradas"}</span></div>
    </div>
    <div class="cols">
      <section class="panel"><h2>Últimas cotizaciones</h2>${miniLista(cots.slice(0, 6), "cotizacion")}</section>
      <section class="panel"><h2>Pedidos en curso</h2>${miniLista(activos.slice(0, 6), "pedido")}</section>
    </div>`;
}
function miniLista(docs, tipo) {
  if (!docs.length) return `<div class="empty">Nada por aquí todavía.<br><a class="btn btn-ghost btn-sm" href="#/nuevo/${tipo}">${icon("plus")}Crear ${tipo === "pedido" ? "pedido" : "cotización"}</a></div>`;
  return `<div class="list">${docs.map((d) => `
    <a class="row" href="#/doc/${d.id}" style="grid-template-columns:70px 1fr auto auto">
      <span class="folio">#${d.folio}</span>
      <span class="who"><strong>${esc(d.cliente?.nombre || "Sin cliente")}</strong><small>${fechaCorta(d.fecha)}</small></span>
      ${pill(d)}
      <span class="amount">${db.mxn(d.total)}</span>
    </a>`).join("")}</div>`;
}

/* ---------- Listas ---------- */
async function renderLista(tipo) {
  const docs = await db.listDocs(tipo);
  const estados = [["todos", "Todos"], ...db.ESTADOS[tipo], ...(tipo === "cotizacion" ? [["vencida", "Vencida"]] : [])];
  view.innerHTML = `${mobileTop()}${demoBar()}
    <div class="page-head">
      <div><p class="eyebrow">${docs.length} en total</p><h1>${tipo === "pedido" ? "Pedidos" : "Cotizaciones"}</h1></div>
      <div class="head-actions"><a class="btn btn-primary" href="#/nuevo/${tipo}">${icon("plus")}${tipo === "pedido" ? "Nuevo pedido" : "Nueva cotización"}</a></div>
    </div>
    <div class="toolbar">
      <label class="search">${icon("search")}<input type="search" placeholder="Buscar cliente o folio" aria-label="Buscar" /></label>
      <div class="chips" role="group" aria-label="Filtrar por estado">${estados.map(([k, n], i) => `<button class="chip" type="button" data-e="${k}" aria-pressed="${i === 0}">${n}</button>`).join("")}</div>
    </div>
    <div class="list-head"><span>Folio</span><span>Cliente</span><span>Estado</span><span>Fecha</span><span>Total</span><span></span></div>
    <div class="list" id="lista"></div>`;
  let filtro = "todos", texto = "";
  const pinta = () => {
    const t = texto.toLowerCase();
    const res = docs.filter((d) => (filtro === "todos" || estadoReal(d) === filtro) && (!t || String(d.folio).includes(t) || `${d.cliente?.nombre || ""} ${d.cliente?.empresa || ""}`.toLowerCase().includes(t)));
    $("#lista").innerHTML = res.length
      ? res.map((d) => `
        <a class="row" href="#/doc/${d.id}">
          <span class="folio">#${d.folio}</span>
          <span class="who"><strong>${esc(d.cliente?.nombre || "Sin cliente")}</strong><small>${esc(d.cliente?.empresa || d.cliente?.ciudad || "")}</small></span>
          ${pill(d)}
          <span class="date">${fechaCorta(d.fecha)}</span>
          <span class="amount">${db.mxn(d.total)}</span>
          ${icon("arrow")}
        </a>`).join("")
      : `<div class="empty">${docs.length ? "No hay resultados con ese filtro." : `Aún no hay ${tipo === "pedido" ? "pedidos" : "cotizaciones"}.<br><a class="btn btn-primary btn-sm" href="#/nuevo/${tipo}">${icon("plus")}Crear la primera</a>`}</div>`;
  };
  $(".search input").addEventListener("input", (e) => { texto = e.target.value.trim(); pinta(); });
  $(".chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    filtro = b.dataset.e; $$(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
    pinta();
  });
  pinta();
}

/* ---------- Editor de cotización / pedido ---------- */
async function renderEditor(id, tipoNuevo) {
  const clientes = await db.listClientes();
  let doc;
  if (id) {
    doc = await db.getDoc(id);
    if (!doc) { view.innerHTML = `${mobileTop()}<div class="empty">Este documento no existe o fue eliminado.<br><a class="btn btn-ghost btn-sm" href="#/inicio">Volver</a></div>`; return; }
  } else {
    const t = tipoNuevo;
    doc = { tipo: t, estado: t === "pedido" ? "pendiente" : "borrador", fecha: db.hoyISO(), vigencia_dias: +ajustes.vigencia || 14, cliente: {}, cliente_id: null, partidas: [], iva_tasa: +ajustes.iva || 0, anticipo: 0, pagado: 0, notas: ajustes[`notas_${t}`] || "", terminos: ajustes[`terminos_${t}`] || "" };
  }
  const tipo = doc.tipo;
  $$(".side-nav a").forEach((l) => l.classList.toggle("active", l.dataset.r === (tipo === "pedido" ? "pedidos" : "cotizaciones")));
  const ivaBase = doc.iva_tasa > 0 ? +doc.iva_tasa : +ajustes.iva || 0.16;
  const c = doc.cliente || {};

  view.innerHTML = `${mobileTop()}${demoBar()}
    <div class="page-head">
      <div>
        <p class="eyebrow"><a href="#/${tipo === "pedido" ? "pedidos" : "cotizaciones"}">${icon("back")} ${tipo === "pedido" ? "Pedidos" : "Cotizaciones"}</a></p>
        <h1>${doc.id ? `${NOMBRE[tipo]} #${doc.folio}` : (tipo === "pedido" ? "Nuevo pedido" : "Nueva cotización")}</h1>
        ${doc.origen_id ? `<p class="origin">Viene de una <a href="#/doc/${doc.origen_id}">cotización</a></p>` : ""}
      </div>
      ${doc.id ? `<div class="head-actions">${pill(doc)}</div>` : ""}
    </div>
    <form class="editor" id="editor" novalidate>
      <div class="editor-main">
        <section class="panel">
          <h2>Cliente</h2>
          <div class="cliente-pick">
            <select id="clientePick" aria-label="Elegir cliente guardado">
              <option value="">+ Cliente nuevo</option>
              ${clientes.map((x) => `<option value="${x.id}" ${x.id === doc.cliente_id ? "selected" : ""}>${esc(x.nombre)}${x.empresa ? " · " + esc(x.empresa) : ""}</option>`).join("")}
            </select>
          </div>
          <div class="grid-2">
            <label class="field"><span>Nombre o razón social *</span><input name="c_nombre" value="${esc(c.nombre)}" required /></label>
            <label class="field"><span>Empresa / proyecto</span><input name="c_empresa" value="${esc(c.empresa)}" /></label>
            <label class="field"><span>Teléfono (WhatsApp)</span><input name="c_telefono" type="tel" value="${esc(c.telefono)}" /></label>
            <label class="field"><span>Correo</span><input name="c_email" type="email" value="${esc(c.email)}" /></label>
            <label class="field"><span>Ciudad</span><input name="c_ciudad" value="${esc(c.ciudad)}" placeholder="Monterrey, N.L." /></label>
            <label class="field"><span>Dirección de obra / entrega</span><input name="c_direccion" value="${esc(c.direccion)}" /></label>
          </div>
        </section>

        <section class="panel">
          <h2>Datos</h2>
          <div class="grid-3">
            <label class="field"><span>Fecha</span><input name="fecha" type="date" value="${esc(doc.fecha)}" /></label>
            ${tipo === "cotizacion"
              ? `<label class="field"><span>Vigencia (días)</span><input name="vigencia_dias" type="number" min="1" value="${esc(doc.vigencia_dias)}" /></label>`
              : `<label class="field"><span>Entrega / instalación</span><input name="fecha_entrega" type="date" value="${esc(doc.fecha_entrega || "")}" /></label>`}
            <label class="field"><span>Estado</span><select name="estado">${db.ESTADOS[tipo].map(([k, n]) => `<option value="${k}" ${k === doc.estado ? "selected" : ""}>${n}</option>`).join("")}</select></label>
          </div>
        </section>

        <section class="panel">
          <h2>Conceptos</h2>
          <div class="items" id="items"></div>
          <div class="add-row">
            <select id="catPick" aria-label="Agregar producto del catálogo">
              <option value="">Agregar producto del catálogo…</option>
              ${catalogo().map((p, i) => `<option value="${i}">${esc(p.nombre)} · ${db.mxn(p.precio)}</option>`).join("")}
            </select>
            <button class="btn btn-ghost" type="button" id="addFree">${icon("plus")}Concepto libre</button>
          </div>
        </section>

        <section class="panel">
          <h2>Notas y términos</h2>
          <div class="stack">
            <label class="field"><span>Notas para el cliente</span><textarea name="notas" rows="2">${esc(doc.notas)}</textarea></label>
            <label class="field"><span>Términos y condiciones</span><textarea name="terminos" rows="4">${esc(doc.terminos)}</textarea></label>
          </div>
        </section>
      </div>

      <aside class="editor-side">
        <section class="panel">
          <h2>Resumen</h2>
          <div class="sum" id="sum"></div>
          <label class="check" style="margin-top:.9rem"><input type="checkbox" name="con_iva" ${doc.iva_tasa > 0 ? "checked" : ""} /> Agregar IVA (${Math.round(ivaBase * 100)}%)</label>
          ${tipo === "pedido" ? `
          <div class="grid-2" style="margin-top:1rem">
            <label class="field"><span>Anticipo</span><input name="anticipo" type="number" min="0" step="0.01" value="${+doc.anticipo || 0}" /></label>
            <label class="field"><span>Pagado a la fecha</span><input name="pagado" type="number" min="0" step="0.01" value="${+doc.pagado || 0}" /></label>
          </div>` : ""}
        </section>
        <section class="panel actions">
          <button class="btn btn-primary btn-block" type="submit">Guardar</button>
          <button class="btn btn-ghost btn-block" type="button" id="pdfBtn">${icon("print")}Ver y descargar PDF</button>
          <button class="btn btn-wa btn-block" type="button" id="waBtn">${icon("wa")}Enviar por WhatsApp</button>
          ${tipo === "cotizacion" && doc.id ? `<button class="btn btn-ghost btn-block" type="button" id="toPedido">${icon("swap")}Convertir en pedido</button>` : ""}
          ${doc.id ? `<button class="btn btn-ghost btn-block" type="button" id="dupBtn">${icon("copy")}Duplicar</button>
          <button class="btn btn-danger btn-block" type="button" id="delBtn">${icon("trash")}Eliminar</button>` : ""}
        </section>
      </aside>
    </form>`;

  const form = $("#editor");
  const partidas = (doc.partidas || []).map((p) => ({ ...p }));
  const ivaOn = () => form.con_iva.checked;

  function leer() {
    const v = (n) => form.elements[n]?.value ?? "";
    return {
      ...doc,
      cliente: { nombre: v("c_nombre").trim(), empresa: v("c_empresa").trim(), telefono: v("c_telefono").trim(), email: v("c_email").trim(), ciudad: v("c_ciudad").trim(), direccion: v("c_direccion").trim() },
      fecha: v("fecha") || db.hoyISO(),
      vigencia_dias: tipo === "cotizacion" ? +v("vigencia_dias") || 14 : doc.vigencia_dias || 14,
      fecha_entrega: tipo === "pedido" ? v("fecha_entrega") || null : doc.fecha_entrega || null,
      estado: v("estado"),
      partidas: partidas.map((p) => ({ ...p, cantidad: +p.cantidad || 0, precio: +p.precio || 0, descuento: +p.descuento || 0 })),
      iva_tasa: ivaOn() ? ivaBase : 0,
      anticipo: tipo === "pedido" ? +v("anticipo") || 0 : 0,
      pagado: tipo === "pedido" ? +v("pagado") || 0 : 0,
      notas: v("notas"),
      terminos: v("terminos"),
    };
  }

  function pintaItems() {
    $("#items").innerHTML = partidas.length
      ? partidas.map((p, i) => `
        <div class="item" data-i="${i}">
          <div class="desc">
            <input data-k="descripcion" value="${esc(p.descripcion)}" placeholder="Concepto" aria-label="Concepto" />
            <textarea data-k="detalle" rows="2" placeholder="Detalle (opcional): qué incluye, medidas…" aria-label="Detalle">${esc(p.detalle)}</textarea>
          </div>
          <label class="mini"><em>Cantidad</em><input data-k="cantidad" type="number" min="0" step="any" value="${esc(p.cantidad)}" aria-label="Cantidad" /></label>
          <label class="mini"><em>Unidad</em><input data-k="unidad" value="${esc(p.unidad)}" aria-label="Unidad" /></label>
          <label class="mini"><em>Precio unitario</em><input data-k="precio" type="number" min="0" step="0.01" value="${esc(p.precio)}" aria-label="Precio unitario" /></label>
          <label class="mini"><em>Desc. %</em><input data-k="descuento" type="number" min="0" max="100" step="any" value="${esc(p.descuento || 0)}" aria-label="Descuento %" /></label>
          <button class="icon-btn del" type="button" data-del="${i}" aria-label="Quitar concepto">${icon("trash")}</button>
          <div class="importe">Importe: <strong>${db.mxn((+p.cantidad || 0) * (+p.precio || 0) * (1 - (+p.descuento || 0) / 100))}</strong></div>
        </div>`).join("")
      : `<div class="empty">Agrega productos del catálogo o un concepto libre (instalación, mano de obra, obra civil…).</div>`;
    pintaSuma();
  }
  function pintaSuma() {
    const d = leer(), t = db.totales(d);
    $("#sum").innerHTML = `
      <div><span>Subtotal</span><span>${db.mxn(t.subtotal)}</span></div>
      ${t.descuento ? `<div><span>Descuento</span><span>−${db.mxn(t.descuento)}</span></div>` : ""}
      <div><span>IVA</span><span>${db.mxn(t.iva)}</span></div>
      <div class="total"><span>Total</span><span>${db.mxn(t.total)}</span></div>
      ${tipo === "pedido" ? `<div class="saldo"><span>Saldo pendiente</span><span>${db.mxn(Math.max(0, t.total - d.pagado))}</span></div>` : ""}`;
  }
  pintaItems();

  form.addEventListener("input", (e) => {
    dirty = true;
    const it = e.target.closest(".item");
    if (it && e.target.dataset.k) {
      partidas[it.dataset.i][e.target.dataset.k] = e.target.value;
      const p = partidas[it.dataset.i];
      $(".importe strong", it).textContent = db.mxn((+p.cantidad || 0) * (+p.precio || 0) * (1 - (+p.descuento || 0) / 100));
    }
    pintaSuma();
  });
  form.addEventListener("change", (e) => { if (e.target.name === "con_iva") pintaSuma(); });
  $("#items").addEventListener("click", (e) => {
    const b = e.target.closest("[data-del]"); if (!b) return;
    partidas.splice(+b.dataset.del, 1); dirty = true; pintaItems();
  });
  $("#catPick").addEventListener("change", (e) => {
    const p = catalogo()[e.target.value]; if (!p) return;
    const sp = Object.fromEntries(p.specs || []);
    const detalle = [sp.Potencia && `Potencia ${sp.Potencia}`, sp.Cobertura, sp.Lúmenes, sp["Altura recomendada"] && `Altura ${sp["Altura recomendada"]}`, sp.Incluye && `Incluye ${sp.Incluye.toLowerCase()}`].filter(Boolean).join(" · ");
    partidas.push({ descripcion: p.nombre, detalle: detalle || p.resumen || "", cantidad: 1, unidad: "pza", precio: p.precio, descuento: 0 });
    e.target.value = ""; dirty = true; pintaItems();
    $$("#items .item").at(-1)?.querySelector("[data-k=cantidad]")?.focus();
  });
  $("#addFree").addEventListener("click", () => {
    partidas.push({ descripcion: "", detalle: "", cantidad: 1, unidad: "servicio", precio: 0, descuento: 0 });
    dirty = true; pintaItems();
    $$("#items .item").at(-1)?.querySelector("[data-k=descripcion]")?.focus();
  });
  $("#clientePick").addEventListener("change", (e) => {
    const x = clientes.find((k) => k.id === e.target.value) || {};
    for (const k of ["nombre", "empresa", "telefono", "email", "ciudad", "direccion"]) form.elements["c_" + k].value = x[k] || "";
    dirty = true;
  });

  async function guardar({ silencioso = false } = {}) {
    const d = leer();
    if (!d.cliente.nombre) { toast("Escribe el nombre del cliente.", true); form.c_nombre.focus(); return null; }
    if (!d.partidas.length) { toast("Agrega al menos un concepto.", true); return null; }
    const btn = $("button[type=submit]", form); btn.disabled = true;
    try {
      // Guarda o actualiza el cliente en la libreta
      const elegido = $("#clientePick").value;
      const cli = await db.saveCliente({ ...(elegido ? { id: elegido } : {}), ...d.cliente });
      d.cliente_id = cli.id;
      d.cliente = { ...d.cliente, id: cli.id };
      const saved = await db.saveDoc(d);
      dirty = false;
      if (!silencioso) toast(`${NOMBRE[tipo]} #${saved.folio} ${tipo === "pedido" ? "guardado" : "guardada"}`);
      if (!doc.id) { history.replaceState(null, "", `#/doc/${saved.id}`); lastHash = location.hash; }
      doc = saved;
      return saved;
    } catch (err) { toast(err.message, true); return null; }
    finally { btn.disabled = false; }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nuevo = !doc.id;
    const s = await guardar();
    if (s && nuevo) renderEditor(s.id);
  });
  $("#pdfBtn").addEventListener("click", async () => {
    const win = window.open("", "_blank");
    const s = dirty || !doc.id ? await guardar({ silencioso: true }) : doc;
    if (!s) { win?.close(); return; }
    const url = `documento.html?id=${encodeURIComponent(s.id)}`;
    if (win) win.location = url; else location.href = url;
  });
  $("#waBtn").addEventListener("click", async () => {
    const s = dirty || !doc.id ? await guardar({ silencioso: true }) : doc;
    if (!s) return;
    const nombre = (s.cliente?.nombre || "").split(" ")[0];
    const texto = tipo === "pedido"
      ? `Hola ${nombre}, te comparto la nota de venta #${s.folio} de LB Solutions por ${db.mxn(s.total)}. Saldo pendiente: ${db.mxn(Math.max(0, s.total - s.pagado))}. Te envío el PDF en este chat.`
      : `Hola ${nombre}, te comparto la cotización #${s.folio} de LB Solutions por ${db.mxn(s.total)} (vigencia ${s.vigencia_dias} días). Te envío el PDF en este chat. Quedo atento a tus comentarios.`;
    const link = waLink(s.cliente?.telefono, texto);
    if (!link) { toast("Agrega el teléfono del cliente.", true); form.c_telefono.focus(); return; }
    window.open(link, "_blank", "noopener");
    if (tipo === "cotizacion" && s.estado === "borrador") { await db.saveDoc({ ...s, estado: "enviada" }); renderEditor(s.id); }
  });
  $("#toPedido")?.addEventListener("click", async () => {
    if (!(await confirmar("Se creará un pedido con los mismos conceptos y la cotización quedará como aceptada.", "Crear pedido"))) return;
    const s = dirty ? await guardar({ silencioso: true }) : doc;
    if (!s) return;
    const { id, folio, created_at, updated_at, created_by, ...base } = s;
    const ped = await db.saveDoc({ ...base, tipo: "pedido", estado: "pendiente", origen_id: s.id, fecha: db.hoyISO(), notas: ajustes.notas_pedido || s.notas, terminos: ajustes.terminos_pedido || s.terminos, anticipo: 0, pagado: 0 });
    await db.saveDoc({ ...s, estado: "aceptada" });
    dirty = false;
    toast(`Pedido #${ped.folio} creado`);
    location.hash = `#/doc/${ped.id}`;
  });
  $("#dupBtn")?.addEventListener("click", async () => {
    const { id, folio, created_at, updated_at, created_by, origen_id, ...base } = leer();
    const copia = await db.saveDoc({ ...base, estado: tipo === "pedido" ? "pendiente" : "borrador", fecha: db.hoyISO(), anticipo: 0, pagado: 0 });
    dirty = false;
    toast(`Copia creada: #${copia.folio}`);
    location.hash = `#/doc/${copia.id}`;
  });
  $("#delBtn")?.addEventListener("click", async () => {
    if (!(await confirmar(`¿Eliminar ${tipo === "pedido" ? "el pedido" : "la cotización"} #${doc.folio}? No se puede deshacer.`, "Eliminar", true))) return;
    await db.deleteDoc(doc.id);
    dirty = false;
    toast("Eliminado");
    location.hash = tipo === "pedido" ? "#/pedidos" : "#/cotizaciones";
  });

  // "Cotizar" desde la ficha de un cliente: lo deja preseleccionado
  const pre = sessionStorage.getItem("lb-cliente-pre");
  if (!doc.id && pre && clientes.some((x) => x.id === pre)) {
    sessionStorage.removeItem("lb-cliente-pre");
    $("#clientePick").value = pre;
    $("#clientePick").dispatchEvent(new Event("change"));
    dirty = false;
  }
}

/* ---------- Clientes ---------- */
async function renderClientes() {
  const [clientes, docs] = await Promise.all([db.listClientes(), db.listDocs()]);
  const resumen = (id) => {
    const ds = docs.filter((d) => d.cliente?.id === id || d.cliente_id === id);
    return { n: ds.length, total: ds.filter((d) => d.tipo === "pedido" && d.estado !== "cancelado").reduce((s, d) => s + (+d.total || 0), 0) };
  };
  view.innerHTML = `${mobileTop()}${demoBar()}
    <div class="page-head">
      <div><p class="eyebrow">${clientes.length} guardados</p><h1>Clientes</h1></div>
      <div class="head-actions"><button class="btn btn-primary" type="button" id="newCli">${icon("plus")}Nuevo cliente</button></div>
    </div>
    <div class="toolbar"><label class="search">${icon("search")}<input type="search" placeholder="Buscar cliente" aria-label="Buscar cliente" /></label></div>
    <div class="list" id="lista"></div>`;
  const pinta = (t = "") => {
    const res = clientes.filter((c) => `${c.nombre} ${c.empresa || ""} ${c.telefono || ""}`.toLowerCase().includes(t.toLowerCase()));
    $("#lista").innerHTML = res.length
      ? res.map((c) => { const r = resumen(c.id); return `
        <button class="row cli-row" type="button" data-id="${c.id}">
          <span class="who"><strong>${esc(c.nombre)}</strong><small>${esc(c.empresa || c.ciudad || "Sin empresa")}</small></span>
          <span class="tel">${c.telefono ? icon("wa") + esc(c.telefono) : "Sin teléfono"}</span>
          <span class="docs">${r.n} documento${r.n === 1 ? "" : "s"}</span>
          <span class="amount">${db.mxn(r.total)}<small>en pedidos</small></span>
        </button>`; }).join("")
      : `<div class="empty">${clientes.length ? "Sin resultados." : "Los clientes se guardan solos al crear una cotización o pedido."}</div>`;
  };
  pinta();
  $(".search input").addEventListener("input", (e) => pinta(e.target.value.trim()));
  $("#lista").addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) editarCliente(clientes.find((c) => c.id === b.dataset.id), docs); });
  $("#newCli").addEventListener("click", () => editarCliente({}, docs));
}
function editarCliente(c, docs) {
  const d = document.createElement("dialog");
  d.className = "modal";
  const suyos = c.id ? docs.filter((x) => x.cliente?.id === c.id || x.cliente_id === c.id) : [];
  d.innerHTML = `<form class="modal-body" method="dialog">
    <h2>${c.id ? "Editar cliente" : "Nuevo cliente"}</h2>
    <div class="grid-2">
      ${[["nombre", "Nombre o razón social *"], ["empresa", "Empresa / proyecto"], ["telefono", "Teléfono"], ["email", "Correo"], ["ciudad", "Ciudad"], ["direccion", "Dirección"]].map(([k, l]) => `<label class="field"><span>${l}</span><input name="${k}" value="${esc(c[k])}" ${k === "nombre" ? "required" : ""} /></label>`).join("")}
    </div>
    <label class="field"><span>Notas internas</span><textarea name="notas" rows="2">${esc(c.notas)}</textarea></label>
    ${suyos.length ? `<div><p class="eyebrow">Documentos</p><div class="list">${suyos.map((x) => `<a class="row" href="#/doc/${x.id}" style="grid-template-columns:auto 1fr auto auto"><span class="folio">#${x.folio}</span><span class="date">${NOMBRE[x.tipo]} · ${fechaCorta(x.fecha)}</span>${pill(x)}<span class="amount">${db.mxn(x.total)}</span></a>`).join("")}</div></div>` : ""}
    <div class="modal-foot">
      ${c.id ? `<button class="btn btn-danger" type="button" data-a="del">Eliminar</button><span style="flex:1"></span>` : ""}
      <button class="btn btn-ghost" type="button" data-a="cancel">Cancelar</button>
      ${c.id ? `<a class="btn btn-ghost" href="#/nuevo/cotizacion" data-a="cot">Cotizar</a>` : ""}
      <button class="btn btn-primary" type="submit">Guardar</button>
    </div></form>`;
  document.body.append(d);
  d.addEventListener("close", () => d.remove());
  d.addEventListener("click", async (e) => {
    if (e.target.closest("a.row")) { d.close(); return; }
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "cancel") d.close();
    if (a === "cot") { sessionStorage.setItem("lb-cliente-pre", c.id); d.close(); }
    if (a === "del" && (await confirmar(`¿Eliminar a ${c.nombre}? Sus documentos se conservan.`, "Eliminar", true))) { await db.deleteCliente(c.id); d.close(); toast("Cliente eliminado"); route(); }
  });
  $("form", d).addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    if (!f.nombre.trim()) return;
    try { await db.saveCliente({ ...(c.id ? { id: c.id } : {}), ...f }); d.close(); toast("Cliente guardado"); route(); }
    catch (err) { toast(err.message, true); }
  });
  d.showModal();
}

/* ---------- Ajustes ---------- */
async function renderAjustes() {
  const a = (ajustes = await db.getAjustes());
  const f = (k, l, extra = "") => `<label class="field"><span>${l}</span><input name="${k}" value="${esc(a[k])}" ${extra} /></label>`;
  const t = (k, l) => `<label class="field"><span>${l}</span><textarea name="${k}" rows="3">${esc(a[k])}</textarea></label>`;
  view.innerHTML = `${mobileTop()}${demoBar()}
    <div class="page-head"><div><p class="eyebrow">Aparecen en tus PDF</p><h1>Ajustes</h1></div></div>
    ${ajTabs("empresa")}
    <form id="ajForm">
      <section class="panel"><h2>Empresa</h2><div class="grid-2">
        ${f("empresa", "Nombre comercial")}${f("giro", "Giro (línea bajo el logo)")}${f("ciudad", "Ciudad")}${f("telefono", "Teléfono")}${f("email", "Correo", 'type="email"')}${f("instagram", "Instagram")}${f("responsable", "Responsable que firma")}${f("cargo", "Cargo")}
      </div></section>
      <section class="panel"><h2>Datos bancarios</h2><p class="muted" style="margin:-.6rem 0 1rem;font-size:.88rem">Se imprimen en las cotizaciones. Se guardan en tu base de datos, no en el código del sitio.</p><div class="grid-2">
        ${f("banco", "Banco")}${f("titular", "Titular")}${f("cuenta", "Cuenta")}${f("clabe", "CLABE")}
      </div></section>
      <section class="panel"><h2>Valores por defecto</h2><div class="grid-2">
        <label class="field"><span>IVA (%)</span><input name="iva" type="number" min="0" max="100" step="any" value="${Math.round((+a.iva || 0) * 10000) / 100}" /></label>
        ${f("vigencia", "Vigencia de cotizaciones (días)", 'type="number" min="1"')}
      </div><div class="stack" style="margin-top:.9rem">
        ${t("notas_cotizacion", "Notas de cotización")}${t("terminos_cotizacion", "Términos de cotización")}${t("notas_pedido", "Notas de nota de venta")}${t("terminos_pedido", "Términos de nota de venta")}
      </div></section>
      <div class="head-actions" style="margin-top:1rem"><button class="btn btn-primary" type="submit">Guardar ajustes</button></div>
    </form>`;
  $("#ajForm").addEventListener("input", () => (dirty = true));
  $("#ajForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.target));
    datos.iva = (+datos.iva || 0) / 100;
    datos.vigencia = +datos.vigencia || 14;
    try { await db.saveAjustes(datos); ajustes = { ...db.AJUSTES_BASE, ...datos }; dirty = false; toast("Ajustes guardados"); }
    catch (err) { toast(err.message, true); }
  });
}

/* ---------- Ajustes → Catálogo (se ve en el sitio público) ---------- */
const ajTabs = (act) => `<nav class="tabs" aria-label="Secciones de ajustes">
  <a href="#/ajustes" class="${act === "empresa" ? "on" : ""}">${icon("gear")}Empresa y documentos</a>
  <a href="#/ajustes/catalogo" class="${act === "catalogo" ? "on" : ""}">${icon("box")}Catálogo</a></nav>`;
const fotoSrc = (src) => (!src ? "" : /^(https?:|data:|blob:)/.test(src) ? src : "../" + src);
const catNombre = (id) => (LB.categorias.find((c) => c.id === id) || {}).nombre || "Sin categoría";
const slug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "producto";

async function renderCatalogo() {
  LB.aplicarCatalogo(await db.listProductos());
  const lista = LB.catalogoCompleto;
  const ocultos = lista.filter((p) => !p.visible).length;
  view.innerHTML = `${mobileTop()}${demoBar()}
    <div class="page-head">
      <div><p class="eyebrow">Se ve en tu sitio web</p><h1>Ajustes</h1></div>
      <div class="head-actions"><button class="btn btn-primary" type="button" id="newProd">${icon("plus")}Agregar producto</button></div>
    </div>
    ${ajTabs("catalogo")}
    <p class="hint">Cambia precios, nombres, descripciones y fotos. Los cambios aparecen en el sitio y en el selector de productos de tus cotizaciones. ${lista.length} productos${ocultos ? ` · ${ocultos} oculto${ocultos > 1 ? "s" : ""}` : ""}.</p>
    <div class="toolbar"><label class="search">${icon("search")}<input type="search" placeholder="Buscar producto" aria-label="Buscar producto" /></label></div>
    <div class="list" id="lista"></div>`;
  const pinta = (t = "") => {
    const res = lista.filter((p) => `${p.nombre} ${catNombre(p.categoria)}`.toLowerCase().includes(t.toLowerCase()));
    $("#lista").innerHTML = res.length
      ? res.map((p) => `
        <button class="row prod-row${p.visible ? "" : " off"}" type="button" data-id="${esc(p.id)}">
          <span class="thumb">${p.img ? `<img src="${esc(fotoSrc(p.img))}" alt="" loading="lazy" />` : icon("box")}</span>
          <span class="who"><strong>${esc(p.nombre)}</strong><small>${esc(catNombre(p.categoria))}${p.cobertura ? " · " + esc(p.cobertura) : ""}</small></span>
          <span class="tags">${p.visible ? "" : `<span class="pill rechazada">Oculto</span>`}${p.nuevo ? `<span class="pill aceptada">Nuevo</span>` : p.editado ? `<span class="pill enviada">Editado</span>` : ""}</span>
          <span class="amount">${p.precio ? db.mxn(p.precio) : `<small>Cotizar</small>`}</span>
        </button>`).join("")
      : `<div class="empty">Sin resultados.</div>`;
  };
  pinta();
  $(".search input").addEventListener("input", (e) => pinta(e.target.value.trim()));
  $("#lista").addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) editarProducto(lista.find((p) => p.id === b.dataset.id)); });
  $("#newProd").addEventListener("click", () => editarProducto(null));
}

// Recorta a 4:3 y reduce a 1000 × 750 como las fotos del catálogo
async function reducirFoto(file) {
  const bmp = await createImageBitmap(file);
  const W = Math.min(1000, bmp.width), H = Math.round(W * 0.75);
  const s = Math.max(W / bmp.width, H / bmp.height);
  const c = Object.assign(document.createElement("canvas"), { width: W, height: H });
  c.getContext("2d").drawImage(bmp, (W - bmp.width * s) / 2, (H - bmp.height * s) / 2, bmp.width * s, bmp.height * s);
  const blob = (t, q) => new Promise((r) => c.toBlob(r, t, q));
  const webp = await blob("image/webp", 0.85);
  return webp && webp.type === "image/webp" ? webp : blob("image/jpeg", 0.85);
}

function editarProducto(p) {
  const nuevo = !p;
  p = p || { categoria: "solar", specs: [], ideal: [], visible: true };
  const esBase = !nuevo && LB.productosBase.some((b) => b.id === p.id);
  let img = p.img || "", foto = null;
  const d = document.createElement("dialog");
  d.className = "modal modal-lg";
  d.innerHTML = `<form class="modal-body">
    <h2>${nuevo ? "Nuevo producto" : "Editar producto"}</h2>
    <div class="prod-foto">
      <div class="prod-prev">${img ? `<img src="${esc(fotoSrc(img))}" alt="" />` : icon("box")}</div>
      <div class="stack" style="gap:.5rem">
        <label class="btn btn-ghost btn-sm file-btn">${icon("plus")}${img ? "Cambiar foto" : "Subir foto"}<input type="file" accept="image/*" /></label>
        <small class="muted">JPG, PNG o WebP. Se recorta sola a 4:3 (1000 × 750 px); se ve mejor con el producto al centro.</small>
      </div>
    </div>
    <label class="field"><span>Nombre del producto *</span><input name="nombre" required value="${esc(p.nombre)}" /></label>
    <div class="grid-2">
      <label class="field"><span>Categoría</span><select name="categoria">${LB.categorias.filter((c) => c.id !== "todos").map((c) => `<option value="${c.id}" ${c.id === p.categoria ? "selected" : ""}>${esc(c.nombre)}</option>`).join("")}</select></label>
      <label class="field"><span>Precio MXN (vacío = «Cotizar»)</span><input name="precio" type="number" min="0" step="any" inputmode="decimal" value="${p.precio ?? ""}" /></label>
      <label class="field"><span>Dato destacado</span><input name="cobertura" value="${esc(p.cobertura)}" placeholder="Hasta 150 m² · Hasta 12 h de luz" /></label>
      <label class="field"><span>Etiqueta (opcional)</span><input name="etiqueta" value="${esc(p.etiqueta)}" placeholder="Más vendido" /></label>
    </div>
    <label class="field"><span>Descripción corta</span><textarea name="resumen" rows="2">${esc(p.resumen)}</textarea></label>
    <label class="field"><span>Especificaciones (una por línea → Nombre: valor)</span><textarea name="specs" rows="6">${esc((p.specs || []).map(([k, v]) => (v ? `${k}: ${v}` : k)).join("\n"))}</textarea></label>
    <label class="field"><span>Ideal para (separado por comas)</span><input name="ideal" value="${esc((p.ideal || []).join(", "))}" /></label>
    <label class="check"><input type="checkbox" name="visible" ${p.visible !== false ? "checked" : ""} /> Mostrar en el sitio web</label>
    <p class="hint">Si el dato destacado tiene m² (por ejemplo «Hasta 150 m²»), la calculadora del sitio usa ese producto.</p>
    <div class="modal-foot">
      ${esBase && p.editado ? `<button class="btn btn-ghost" type="button" data-a="restore">Restaurar original</button>` : ""}
      ${p.nuevo ? `<button class="btn btn-danger" type="button" data-a="del">Eliminar</button>` : ""}
      <span style="flex:1"></span>
      <button class="btn btn-ghost" type="button" data-a="cancel">Cancelar</button>
      <button class="btn btn-primary" type="submit">Guardar</button>
    </div></form>`;
  document.body.append(d);
  d.addEventListener("close", () => d.remove());
  $("input[type=file]", d).addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try { foto = await reducirFoto(file); $(".prod-prev", d).innerHTML = `<img src="${URL.createObjectURL(foto)}" alt="" />`; }
    catch { toast("No se pudo leer esa imagen.", true); }
  });
  d.addEventListener("click", async (e) => {
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "cancel") d.close();
    if (a === "restore" && (await confirmar(`Se quitarán tus cambios y «${p.nombre}» volverá a sus datos originales.`, "Restaurar", true))) { await db.deleteProducto(p.id); d.close(); toast("Producto restaurado"); route(); }
    if (a === "del" && (await confirmar(`¿Eliminar «${p.nombre}» del catálogo?`, "Eliminar", true))) { await db.deleteProducto(p.id); d.close(); toast("Producto eliminado"); route(); }
  });
  $("form", d).addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(e.target), btn = $("button[type=submit]", d);
    const nombre = f.get("nombre").trim();
    if (!nombre) return;
    const id = p.id || `${slug(nombre)}-${Math.random().toString(36).slice(2, 6)}`;
    btn.disabled = true; btn.textContent = "Guardando…";
    try {
      if (foto) img = await db.subirFoto(foto, id);
      const datos = {
        nombre,
        categoria: f.get("categoria"),
        resumen: f.get("resumen").trim(),
        precio: f.get("precio") === "" ? null : +f.get("precio"),
        cobertura: f.get("cobertura").trim(),
        etiqueta: f.get("etiqueta").trim(),
        img,
        specs: f.get("specs").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const i = l.indexOf(":"); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : [l, ""]; }),
        ideal: f.get("ideal").split(",").map((x) => x.trim()).filter(Boolean),
      };
      await db.saveProducto(id, datos, f.has("visible"));
      d.close(); toast("Producto guardado"); route();
    } catch (err) { toast(err.message, true); btn.disabled = false; btn.textContent = "Guardar"; }
  });
  d.showModal();
}

start();
