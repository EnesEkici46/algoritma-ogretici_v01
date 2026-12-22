// Giriş noktası: tema, ikonlar, kenar menü ve yönlendirici.
import { ikonlariKur, ikon } from "./ikon/ikonlar.js";
import { temaUygula, temaSec, tema, TEMALAR } from "./cekirdek/tema.js";
import { rota, baslat } from "./cekirdek/yol.js";
import { $ } from "./cekirdek/ciz.js";
import { panel, konular } from "./ekran/panel.js";
import { konuEkrani } from "./ekran/konu.js";
import { bulunamadi } from "./ekran/yer-tutucu.js";
import { serbestEkrani } from "./ekran/serbest.js";
import { sinavEkrani } from "./ekran/sinav.js";
import { cikmisEkrani } from "./ekran/cikmis.js";
import { tahminEkrani } from "./ekran/tahmin.js";
import { gununCTuruEkrani, gununCTuruOnizlemesi } from "./ekran/gunun-c-turu.js";
import { hareketKur } from "./cekirdek/hareket.js";
import { telefonKlavyeKur } from "./bilesen/telefon.js";
import { bekciBaslat, cikisYap, numaraSonu } from "./cekirdek/oturum.js";
import { gocEt } from "./cekirdek/goc.js";
import { programEkrani } from "./ekran/program.js";
import { onYukle } from "./motor/gercekc.js";

// Eski siteden kayıt göçü: ekranlar çizilmeden önce (tekrarlanabilir, eski anahtarları silmez).
try { const r = gocEt(); if (r.atlanan.length) console.info("Göç: atlanan kayıtlar", r.atlanan); } catch (e) { console.error("göç", e); }
temaUygula();
ikonlariKur();
telefonKlavyeKur();

const MENU = [
  { id: "panel", yol: "#/", ad: "Ana sayfa", ikon: "ev", renk: "mavi" },
  { id: "konular", yol: "#/konular", ad: "Konular", ikon: "kod", renk: "mor" },
  { id: "tahmin", yol: "#/tahmin", ad: "Tahmin et", kisa: "Tahmin", ikon: "oynat", renk: "turuncu" },
  { id: "serbest", yol: "#/serbest", ad: "Serbest deneme", kisa: "Dene", ikon: "kalem", renk: "turuncu" },
];

function menuKur() {
  const yan = $(".yan");
  yan.innerHTML =
    `<a class="marka" href="#/"><svg class="simge" viewBox="0 0 1024 1024" width="30" height="30" aria-hidden="true"><defs><linearGradient id="simge-zemin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a8cff"/><stop offset="1" stop-color="#0062d6"/></linearGradient></defs><rect width="1024" height="1024" rx="230" fill="url(#simge-zemin)"/><path class="simge-ok" pathLength="1" d="M275 312L475 512L275 712" fill="none" stroke="#fff" stroke-width="112" stroke-linecap="round" stroke-linejoin="round"/><path class="simge-imlec" pathLength="1" d="M581 712H749" stroke="#ff9f0a" stroke-width="112" stroke-linecap="round"/></svg><b>Algoritma Atölyesi</b></a>` +
    MENU.map((m) => `<a class="men" data-menu="${m.id}" href="${m.yol}"><span class="kare" style="--r:var(--${m.renk})">${ikon(m.ikon)}</span><span class="uzun">${m.ad}</span><span class="kisa" aria-hidden="true">${m.kisa || m.ad}</span></a>`).join("") +
    `<div class="alt"><div class="tema-sec" role="group" aria-label="Tema">${TEMALAR.map((t) => `<button type="button" data-tema="${t.id}" aria-pressed="${tema() === t.id}" title="${t.ad} tema" aria-label="${t.ad} tema">${ikon(t.ikon)}</button>`).join("")}</div><a href="kvkk.html">KVKK</a><button type="button" class="baglanti cikis" data-cikis>${numaraSonu() ? "Çıkış (" + numaraSonu() + ")" : "Çıkış"}</button></div>`;
  yan.addEventListener("click", (e) => {
    if (e.target.closest("[data-cikis]")) { cikisYap(); return; }
    const b = e.target.closest("[data-tema]");
    if (!b) return;
    temaSec(b.dataset.tema);
    yan.querySelectorAll("[data-tema]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  });
}

menuKur();
rota("", panel);
rota("konular", konular);
rota("konu/:konu", konuEkrani);
rota("program/:id/:adim", programEkrani);
rota("sinav/:konu", sinavEkrani);
rota("cikmis/:id", cikmisEkrani);
rota("tahmin", tahminEkrani);
rota("tahmin/:id", tahminEkrani);
rota("gunun-c-turu", gununCTuruEkrani);
rota("gunun-c-turu/onizleme", gununCTuruOnizlemesi);
rota("serbest", serbestEkrani);
hareketKur($("#ana")); // yönlendiriciden önce: geçiş için eski ekranın kopyasını alır
baslat($("#ana"), bulunamadi);
bekciBaslat();
onYukle();
