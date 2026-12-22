// Karma (#/...) yönlendirici. Yollar:
//   #/                      ana panel
//   #/konular               bütün konular
//   #/konu/<konuId>          konu sayfası
//   #/program/<id>/<adim>    program zinciri (adim: anlat|tahmin|izle|yaz|test)
//   #/sinav/<konuId|genel>   sınav
//   #/akis   #/serbest       ayrı araçlar
import { hataBildiriminiBaslat } from "./hata-bildir.js";

const rotalar = [];
let gecerli = null;

export function rota(desen, ekran) { rotalar.push({ desen, ekran }); }
export const git = (yol) => { location.hash = "#/" + yol.replace(/^#?\/?/, ""); };
export const suankiYol = () => location.hash.replace(/^#\/?/, "");

function coz(yol) {
  let parcalar;
  try { parcalar = yol.split("/").filter(Boolean).map(decodeURIComponent); }
  catch { return null; }
  for (const r of rotalar) {
    const d = r.desen.split("/").filter(Boolean);
    if (d.length !== parcalar.length) continue;
    const p = {};
    const uydu = d.every((x, i) => (x.startsWith(":") ? ((p[x.slice(1)] = parcalar[i]), true) : x === parcalar[i]));
    if (uydu) return { r, p };
  }
  return null;
}

// ekran: { ciz(kok, parametreler) → void, birak?() → void, menu: "panel"|"konular"|"akis"|"serbest" }
export function baslat(kok, bulunamadi) {
  hataBildiriminiBaslat();
  const calis = () => {
    const yol = suankiYol();
    const b = coz(yol) || { r: { ekran: bulunamadi }, p: {} };
    if (gecerli?.birak) { try { gecerli.birak(); } catch (e) { console.error(e); } }
    gecerli = b.r.ekran;
    kok.innerHTML = "";
    b.r.ekran.ciz(kok, b.p);
    document.querySelectorAll(".men[data-menu]").forEach((m) => {
      if (m.dataset.menu === b.r.ekran.menu) m.setAttribute("aria-current", "page"); else m.removeAttribute("aria-current");
    });
    const h1 = kok.querySelector("h1");
    document.title = (h1 ? h1.textContent + " · " : "") + "Algoritma Atölyesi";
    if (!history.state?.kaydirma) scrollTo(0, 0);
  };
  addEventListener("hashchange", calis);
  calis();
}
