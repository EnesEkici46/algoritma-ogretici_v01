// Küçük DOM yardımcıları. Çerçeve yok: ekranlar HTML metni üretir, olaylar data-* ile bağlanır.

// HTML kaçışı: kullanıcıdan ya da içerikten gelen düz metin için.
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Etiketli şablon: ${} içindeki değerler kaçışlanır; ham(...) ile sarılanlar ve diziler (iç içe html``) olduğu gibi girer.
const HAM = Symbol("ham");
export const ham = (s) => ({ [HAM]: String(s ?? "") });
const parca = (v) => (v == null || v === false ? "" : Array.isArray(v) ? v.map(parca).join("") : v[HAM] !== undefined ? v[HAM] : esc(v));
export function html(dizgiler, ...degerler) {
  let s = dizgiler[0];
  degerler.forEach((v, i) => { s += parca(v) + dizgiler[i + 1]; });
  return ham(s);
}
export const metin = (h) => h[HAM];

export const $ = (s, kok = document) => kok.querySelector(s);
export const $$ = (s, kok = document) => [...kok.querySelectorAll(s)];

// Kısa süreli bilgi şeridi (ör. "Kaydedilemedi").
let seritZaman;
export function bildir(yazi) {
  let el = $(".uyari-serit[data-bildirim]");
  if (!el) { el = document.createElement("div"); el.className = "uyari-serit"; el.dataset.bildirim = ""; el.setAttribute("role", "status"); document.body.append(el); }
  el.textContent = yazi;
  el.hidden = false;
  clearTimeout(seritZaman);
  seritZaman = setTimeout(() => { el.hidden = true; }, 4000);
}
