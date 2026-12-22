// Bellek paneli: değişkenler kutu kutu; bu adımda değişen kutu vurgulu. Diziler hücre hücre.
// CMini'de değeri olmayan değişken "?" gelmez, gösterim için undefined/null "?" yazılır.
import { esc } from "../cekirdek/ciz.js";

const deger = (v) => (v === undefined || v === null ? "?" : typeof v === "number" && !Number.isInteger(v) ? String(Math.round(v * 1e6) / 1e6) : String(v));

export function bellekHtml(degiskenler, degisen = [], adresler = null) {
  const adres = (ad) => (adresler?.[ad] ? `<em class="adres">${esc(adresler[ad])}</em>` : "");
  const adlar = Object.keys(degiskenler || {});
  if (!adlar.length) return `<p class="bellek-bos">Henüz değişken yok.</p>`;
  return adlar.map((ad) => {
    const v = degiskenler[ad], yeni = degisen.includes(ad);
    if (Array.isArray(v)) {
      const satirlar = Array.isArray(v[0]) ? v : [v];
      return `<div class="deg dizi${yeni ? " yeni" : ""}"><small>${esc(ad)}</small>${adres(ad)}<div class="hucreler">${satirlar.map((s) => `<div class="hsatir">${s.slice(0, 40).map((x, i) => `<span class="hucre" title="${esc(ad)}[${i}]"><i>${i}</i>${esc(deger(x))}</span>`).join("")}${s.length > 40 ? "<span class='hucre'>…</span>" : ""}</div>`).join("")}</div></div>`;
    }
    return `<div class="deg${yeni ? " yeni" : ""}"><small>${esc(ad)}</small><b>${esc(deger(v))}</b>${adres(ad)}</div>`;
  }).join("");
}
