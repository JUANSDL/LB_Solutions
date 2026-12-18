/* ==========================================================
   Capa de datos del centro de control.
   Usa Supabase si admin/config.js tiene URL y clave;
   si no, un modo demostración que guarda en localStorage.
   ========================================================== */
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

export const DEMO = !SUPABASE_URL || !SUPABASE_ANON_KEY;

let sb = null;
if (!DEMO) {
  const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
  sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

/* ---------- Valores por defecto ---------- */
export const AJUSTES_BASE = {
  empresa: "LB Solutions",
  giro: "Iluminación solar · Pasto sintético · Jardinería",
  ciudad: "Monterrey, Nuevo León",
  telefono: "446 477 6166",
  email: "",
  instagram: "@lbsolutions2",
  responsable: "",
  cargo: "Ing. a cargo",
  banco: "",
  titular: "",
  cuenta: "",
  clabe: "",
  iva: 0.16,
  vigencia: 14,
  notas_cotizacion: "Una vez recibido el anticipo se comienza con la instalación.",
  terminos_cotizacion:
    "Los trabajos a realizar serán supervisados y elaborados por personal comprometido y profesional.\nPrecios en pesos mexicanos (MXN).\nSe requiere anticipo para programar la instalación.",
  notas_pedido: "",
  terminos_pedido: "Garantía según especificaciones del fabricante.\nNo se aceptan devoluciones en equipo instalado.",
};

export const ESTADOS = {
  cotizacion: [
    ["borrador", "Borrador"],
    ["enviada", "Enviada"],
    ["aceptada", "Aceptada"],
    ["rechazada", "Rechazada"],
  ],
  pedido: [
    ["pendiente", "Pendiente de anticipo"],
    ["en_proceso", "En proceso"],
    ["entregado", "Entregado / instalado"],
    ["pagado", "Pagado"],
    ["cancelado", "Cancelado"],
  ],
};

/* ---------- Cálculos ---------- */
export function totales(doc) {
  let subtotal = 0, descuento = 0;
  for (const p of doc.partidas || []) {
    const bruto = (+p.cantidad || 0) * (+p.precio || 0);
    subtotal += bruto;
    descuento += bruto * ((+p.descuento || 0) / 100);
  }
  const base = subtotal - descuento;
  const iva = base * (+doc.iva_tasa || 0);
  const r = (n) => Math.round(n * 100) / 100;
  return { subtotal: r(subtotal), descuento: r(descuento), iva: r(iva), total: r(base + iva) };
}

export const mxn = (n) =>
  (+n || 0).toLocaleString("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 2 });

export const fechaLarga = (iso) => {
  if (!iso) return "";
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
};

export const hoyISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

/* ---------- Modo demostración (localStorage) ---------- */
const KEY = "lb-demo-db";
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));

function seed() {
  const c1 = { id: uid(), nombre: "Cliente de ejemplo", empresa: "Residencial Las Lomas", telefono: "8100000000", email: "", ciudad: "Monterrey, N.L.", direccion: "", notas: "", created_at: new Date().toISOString() };
  const partidas = [
    { descripcion: "TITAN 400 · Reflector solar 400W", detalle: "Panel independiente, IP66, incluye tubo y taquetes", cantidad: 4, unidad: "pza", precio: 2160, descuento: 0 },
    { descripcion: "Instalación", detalle: "Montaje a 7 m y pruebas de funcionamiento", cantidad: 1, unidad: "servicio", precio: 1800, descuento: 0 },
  ];
  const d1 = { id: uid(), tipo: "cotizacion", folio: 1000, estado: "enviada", fecha: hoyISO(), vigencia_dias: 14, cliente_id: c1.id, cliente: c1, partidas, iva_tasa: 0.16, anticipo: 0, pagado: 0, notas: AJUSTES_BASE.notas_cotizacion, terminos: AJUSTES_BASE.terminos_cotizacion, created_at: new Date().toISOString() };
  Object.assign(d1, totales(d1));
  return { clientes: [c1], documentos: [d1], ajustes: { ...AJUSTES_BASE }, seq: { cotizacion: 1001, pedido: 1000 } };
}
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.documentos) return s; } catch {}
  const s = seed(); save(s); return s;
}
function save(s) { localStorage.setItem(KEY, JSON.stringify(s)); }
export function resetDemo() { localStorage.removeItem(KEY); }

/* ---------- Sesión ---------- */
export async function getUser() {
  if (DEMO) { const u = sessionStorage.getItem("lb-demo-user"); return u ? JSON.parse(u) : null; }
  const { data } = await sb.auth.getSession();
  return data.session?.user || null;
}
export async function signIn(email, password) {
  if (DEMO) { const u = { id: "demo", email: email || "demo@lbsolutions" }; sessionStorage.setItem("lb-demo-user", JSON.stringify(u)); return u; }
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw traducir(error);
  return data.user;
}
export async function signOut() {
  if (DEMO) { sessionStorage.removeItem("lb-demo-user"); return; }
  await sb.auth.signOut();
}
export async function resetPassword(email) {
  if (DEMO) return;
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.href.split("#")[0] });
  if (error) throw traducir(error);
}
export async function updatePassword(password) {
  const { error } = await sb.auth.updateUser({ password });
  if (error) throw traducir(error);
}
export function onAuthChange(cb) {
  if (DEMO) return;
  sb.auth.onAuthStateChange((event, session) => cb(event, session?.user || null));
}
export async function esAdmin() {
  if (DEMO) return true;
  const { data, error } = await sb.from("administradores").select("user_id").limit(1);
  return !error && data.length > 0;
}

function traducir(e) {
  const m = (e && e.message) || String(e);
  if (/Invalid login credentials/i.test(m)) return new Error("Correo o contraseña incorrectos.");
  if (/Email not confirmed/i.test(m)) return new Error("Confirma tu correo antes de entrar.");
  if (/rate limit/i.test(m)) return new Error("Demasiados intentos. Espera unos minutos.");
  if (/row-level security|permission denied/i.test(m)) return new Error("Tu usuario no tiene permiso para esta acción.");
  return new Error(m);
}
async function q(promise) {
  const { data, error } = await promise;
  if (error) throw traducir(error);
  return data;
}

/* ---------- Documentos ---------- */
export async function listDocs(tipo) {
  if (DEMO) return load().documentos.filter((d) => !tipo || d.tipo === tipo).sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
  let qy = sb.from("documentos").select("id,tipo,folio,estado,fecha,vigencia_dias,cliente,total,anticipo,pagado,created_at,fecha_entrega").order("created_at", { ascending: false });
  if (tipo) qy = qy.eq("tipo", tipo);
  return q(qy);
}
export async function getDoc(id) {
  if (DEMO) return load().documentos.find((d) => d.id === id) || null;
  return q(sb.from("documentos").select("*").eq("id", id).maybeSingle());
}
export async function saveDoc(doc) {
  const row = { ...doc, ...totales(doc) };
  if (DEMO) {
    const s = load();
    if (row.id) {
      const i = s.documentos.findIndex((d) => d.id === row.id);
      s.documentos[i] = { ...s.documentos[i], ...row, updated_at: new Date().toISOString() };
      save(s); return s.documentos[i];
    }
    row.id = uid(); row.folio = s.seq[row.tipo]++; row.created_at = new Date().toISOString();
    s.documentos.push(row); save(s); return row;
  }
  const { id, folio, created_at, updated_at, created_by, ...campos } = row;
  if (id) return q(sb.from("documentos").update(campos).eq("id", id).select().single());
  return q(sb.from("documentos").insert(campos).select().single());
}
export async function deleteDoc(id) {
  if (DEMO) { const s = load(); s.documentos = s.documentos.filter((d) => d.id !== id); save(s); return; }
  await q(sb.from("documentos").delete().eq("id", id));
}

/* ---------- Clientes ---------- */
export async function listClientes() {
  if (DEMO) return load().clientes.slice().sort((a, b) => a.nombre.localeCompare(b.nombre));
  return q(sb.from("clientes").select("*").order("nombre"));
}
export async function saveCliente(c) {
  if (DEMO) {
    const s = load();
    if (c.id) { const i = s.clientes.findIndex((x) => x.id === c.id); s.clientes[i] = { ...s.clientes[i], ...c }; save(s); return s.clientes[i]; }
    const n = { ...c, id: uid(), created_at: new Date().toISOString() }; s.clientes.push(n); save(s); return n;
  }
  const { id, created_at, updated_at, ...campos } = c;
  if (id) return q(sb.from("clientes").update(campos).eq("id", id).select().single());
  return q(sb.from("clientes").insert(campos).select().single());
}
export async function deleteCliente(id) {
  if (DEMO) { const s = load(); s.clientes = s.clientes.filter((c) => c.id !== id); save(s); return; }
  await q(sb.from("clientes").delete().eq("id", id));
}

/* ---------- Catálogo ----------
   Filas {id, datos, visible}: reemplazan al producto de js/data.js con el mismo id
   o agregan uno nuevo. Ver LB.aplicarCatalogo en js/data.js. */
export async function listProductos() {
  if (DEMO) return load().productos || [];
  return q(sb.from("productos").select("id,datos,visible,created_at").order("created_at"));
}
export async function saveProducto(id, datos, visible = true) {
  if (DEMO) {
    const s = load();
    s.productos = s.productos || [];
    const i = s.productos.findIndex((p) => p.id === id);
    const fila = { id, datos, visible, created_at: i >= 0 ? s.productos[i].created_at : new Date().toISOString() };
    if (i >= 0) s.productos[i] = fila; else s.productos.push(fila);
    save(s); return fila;
  }
  return q(sb.from("productos").upsert({ id, datos, visible }).select().single());
}
export async function deleteProducto(id) {
  if (DEMO) { const s = load(); s.productos = (s.productos || []).filter((p) => p.id !== id); save(s); return; }
  await q(sb.from("productos").delete().eq("id", id));
}
// Sube una foto ya reducida (Blob webp). Devuelve la URL pública.
export async function subirFoto(blob, id) {
  if (DEMO) return new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });
  const ruta = `${id}-${Date.now()}.${blob.type === "image/webp" ? "webp" : "jpg"}`;
  await q(sb.storage.from("catalogo").upload(ruta, blob, { contentType: blob.type, upsert: true }));
  return sb.storage.from("catalogo").getPublicUrl(ruta).data.publicUrl;
}

/* ---------- Ajustes ---------- */
export async function getAjustes() {
  if (DEMO) return { ...AJUSTES_BASE, ...load().ajustes };
  const row = await q(sb.from("ajustes").select("datos").eq("id", 1).maybeSingle());
  return { ...AJUSTES_BASE, ...(row?.datos || {}) };
}
export async function saveAjustes(datos) {
  if (DEMO) { const s = load(); s.ajustes = datos; save(s); return; }
  await q(sb.from("ajustes").upsert({ id: 1, datos, updated_at: new Date().toISOString() }));
}
