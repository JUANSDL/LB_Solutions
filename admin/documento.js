/* ==========================================================
   Render de la plantilla de cotización / nota de venta
   documento.html?id=<uuid>
   ========================================================== */
import * as db from "./db.js";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const root = document.getElementById("doc");
const num = (n, d = 2) => (+n || 0).toLocaleString("es-MX", { minimumFractionDigits: d, maximumFractionDigits: d });
const cant = (n) => (+n || 0).toLocaleString("es-MX", { maximumFractionDigits: 3 });

/* Importe con letra: "CINCUENTA MIL SEISCIENTOS NOVENTA Y DOS PESOS 00/100 M.N." */
function letras(n) {
  const U = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
  const D = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
  const C = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
  const menosDeMil = (x) => {
    if (x === 100) return "cien";
    const c = Math.floor(x / 100), r = x % 100;
    const dec = r < 30 ? U[r] : D[Math.floor(r / 10)] + (r % 10 ? " y " + U[r % 10] : "");
    return [C[c], dec].filter(Boolean).join(" ");
  };
  const apocope = (s) => s.replace(/veintiuno$/, "veintiún").replace(/uno$/, "un");
  const entero = Math.floor(n), cent = Math.round((n - entero) * 100);
  const millones = Math.floor(entero / 1e6), miles = Math.floor((entero % 1e6) / 1000), resto = entero % 1000;
  const partes = [];
  if (millones) partes.push(millones === 1 ? "un millón" : apocope(menosDeMil(millones)) + " millones");
  if (miles) partes.push(miles === 1 ? "mil" : apocope(menosDeMil(miles)) + " mil");
  if (resto) partes.push(menosDeMil(resto));
  let txt = partes.join(" ") || "cero";
  txt = apocope(txt);
  const de = !miles && !resto && millones ? " de" : "";
  return `${txt}${de} ${entero === 1 ? "peso" : "pesos"} ${String(cent).padStart(2, "0")}/100 M.N.`.toUpperCase();
}

function addDays(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d + (+n || 0));
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

async function main() {
  const user = await db.getUser();
  if (!user) { location.replace("./"); return; }
  const id = new URLSearchParams(location.search).get("id");
  const [doc, a] = await Promise.all([db.getDoc(id), db.getAjustes()]);
  if (!doc) { root.innerHTML = `<p class="msg">No se encontró el documento.</p>`; return; }
  document.getElementById("backLink").href = `./#/doc/${doc.id}`;

  const esPedido = doc.tipo === "pedido";
  const titulo = esPedido ? "Nota de venta" : "Cotización";
  const t = db.totales(doc);
  const c = doc.cliente || {};
  const ivaPct = Math.round((+doc.iva_tasa || 0) * 10000) / 100;
  const saldo = Math.max(0, t.total - (+doc.pagado || 0));
  document.title = `${titulo} ${doc.folio} - ${c.nombre || "Cliente"} - LB Solutions`;

  const meta = [
    ["Fecha", db.fechaLarga(doc.fecha)],
    esPedido ? ["Entrega", doc.fecha_entrega ? db.fechaLarga(doc.fecha_entrega) : "Por confirmar"] : ["Válida hasta", db.fechaLarga(addDays(doc.fecha, doc.vigencia_dias))],
    ["Teléfono", a.telefono],
    [a.email ? "Correo" : "Instagram", a.email || a.instagram],
  ].filter(([, v]) => v);

  const banco = [["Banco", a.banco], ["Titular", a.titular], ["Cuenta", a.cuenta], ["CLABE", a.clabe]].filter(([, v]) => v);

  root.innerHTML = `
  <article class="sheet">
    <header class="head">
      <div class="head-brand">
        <img src="../assets/brand/logo-horizontal.png" alt="LB Solutions" />
        <p>${esc(a.giro)}</p>
      </div>
      <div class="head-title">
        <h1>${titulo}</h1>
        <div class="folio">No. ${esc(doc.folio)}</div>
      </div>
    </header>

    <section class="meta">
      ${meta.map(([k, v]) => `<div><span class="cap">${k}</span><strong>${esc(v)}</strong></div>`).join("")}
    </section>

    <section class="parties">
      <div class="party to">
        <span class="cap">${esPedido ? "Cliente" : "Cotización para"}</span>
        <strong class="name">${esc(c.nombre)}</strong>
        ${c.empresa ? `<span>${esc(c.empresa)}</span>` : ""}
        ${c.direccion ? `<span>${esc(c.direccion)}</span>` : ""}
        ${c.ciudad ? `<span>${esc(c.ciudad)}</span>` : ""}
        ${[c.telefono, c.email].filter(Boolean).length ? `<span>${esc([c.telefono, c.email].filter(Boolean).join(" · "))}</span>` : ""}
      </div>
      <div class="party">
        <span class="cap">De</span>
        <strong class="name">${esc(a.empresa)}</strong>
        ${a.ciudad ? `<span>${esc(a.ciudad)}</span>` : ""}
        ${a.telefono ? `<span>Tel. ${esc(a.telefono)}</span>` : ""}
        ${a.email ? `<span>${esc(a.email)}</span>` : ""}
        ${a.instagram ? `<span>Instagram ${esc(a.instagram)}</span>` : ""}
      </div>
    </section>

    <table class="items">
      <thead><tr><th>Descripción</th><th>Cant.</th><th>Unidad</th><th>P. unitario</th>${(doc.partidas || []).some((p) => +p.descuento) ? "<th>Desc.</th>" : ""}<th>Importe</th></tr></thead>
      <tbody>
        ${(doc.partidas || []).map((p, i) => {
          const conDesc = (doc.partidas || []).some((x) => +x.descuento);
          const imp = (+p.cantidad || 0) * (+p.precio || 0) * (1 - (+p.descuento || 0) / 100);
          return `<tr>
            <td><span class="n">${String(i + 1).padStart(2, "0")}</span><span class="d">${esc(p.descripcion)}</span>${p.detalle ? `<span class="det">${esc(p.detalle)}</span>` : ""}</td>
            <td>${cant(p.cantidad)}</td>
            <td>${esc(p.unidad)}</td>
            <td>$${num(p.precio)}</td>
            ${conDesc ? `<td>${+p.descuento ? cant(p.descuento) + "%" : "—"}</td>` : ""}
            <td>$${num(imp)}</td>
          </tr>`;
        }).join("")}
      </tbody>
    </table>

    <section class="bottom">
      <div>
        ${doc.notas ? `<span class="cap">Notas</span><p class="note">${esc(doc.notas)}</p>` : ""}
      </div>
      <div>
        <div class="totals">
          <div><span>Subtotal</span><span>$${num(t.subtotal)}</span></div>
          ${t.descuento ? `<div><span>Descuento</span><span>−$${num(t.descuento)}</span></div>` : ""}
          ${t.iva ? `<div><span>IVA ${ivaPct}%</span><span>$${num(t.iva)}</span></div>` : ""}
          <div class="grand"><span>Total</span><span>$${num(t.total)}<small>MXN</small></span></div>
          ${esPedido ? `
            ${+doc.anticipo ? `<div><span>Anticipo</span><span>$${num(doc.anticipo)}</span></div>` : ""}
            <div><span>Pagado</span><span>$${num(doc.pagado)}</span></div>
            <div class="saldo"><span>Saldo</span><span>$${num(saldo)}</span></div>` : ""}
        </div>
        <p class="letra">(${letras(t.total)})</p>
      </div>
    </section>

    ${doc.terminos || banco.length ? `
    <section class="extra" ${!banco.length || !doc.terminos ? 'style="grid-template-columns:1fr"' : ""}>
      ${doc.terminos ? `<div class="box"><span class="cap">Términos y condiciones</span><p>${esc(doc.terminos)}</p></div>` : ""}
      ${banco.length ? `<div class="box bank"><span class="cap">Datos bancarios</span><dl>${banco.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl></div>` : ""}
    </section>` : ""}

    <section class="signs">
      <div class="sign"><strong>${esc(a.responsable || a.empresa)}</strong>${esc(a.cargo || "")}</div>
      ${esPedido ? `<div class="sign"><strong>${esc(c.nombre)}</strong>Recibí conforme</div>` : ""}
    </section>

    <footer>
      <div class="foot-stripe"></div>
      <div class="foot">
        <img src="../assets/brand/simbolo.png" alt="" />
        <span class="tag">Iluminación solar · Pasto sintético · Jardinería</span>
        <span>${esc([a.telefono, a.instagram].filter(Boolean).join("  ·  "))}</span>
      </div>
    </footer>
  </article>`;

  const fit = () => document.documentElement.style.setProperty("--z", Math.min(1, (Math.min(innerWidth, screen.width || innerWidth) - 16) / 794).toFixed(3));
  fit();
  addEventListener("resize", fit);
}

document.getElementById("printBtn").addEventListener("click", () => window.print());
main().catch((e) => { root.innerHTML = `<p class="msg">No se pudo cargar: ${esc(e.message)}</p>`; });
