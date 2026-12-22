// Çıkmış sorular: Konular sayfasının altında, her çıkmışın hemen ardından değiştirilmiş hali.
//   #/cikmis/<id>          → çıkmış soru (icerik/dersler.js SINAV_Y)
//   #/cikmis/<id>-degisik  → değiştirilmiş hali (icerik/degisik.js)
// Sayfa: yaz, testle kontrol et; ipucu, neyin değiştiği ve çözüm istenince açılır. Kayıt: aa2:cikmis:<id> = {kod, gecti}
import { html, metin, ham, esc, $ } from "../cekirdek/ciz.js";
import { ikon } from "../ikon/ikonlar.js";
import { kodSorulari } from "../icerik/index.js";
import { DEGISIK } from "../icerik/degisik.js";
import { VIZE } from "../icerik/cikmis-foto.js";
import { oku, yaz } from "../cekirdek/durum.js";
import { editorKur } from "../bilesen/editor.js";
import { telefonKur, telefondaGoster } from "../bilesen/telefon.js";
import { kutuKur } from "../bilesen/kutu.js";
import { testlerHtml, derlemeHtml } from "../bilesen/testler.js";
import { testleriCalistir } from "../motor/calistir.js";
import { GercekC } from "../motor/gercekc.js";

const SABLON = "#include <stdio.h>\n#include <conio.h>\n\nint main()\n{\n  \n  getch();\n}\n";
const CIZIMLI = "cikmis-kargo-bandi-a-ve-b-kutulari";

// Sıra kolaydan zora (2026-12-13): her çıkmışın hemen ardından değiştirilmiş halleri. Kimlikler değişmez, yalnız sıra ve numara.
// "ders-x" derste tahtaya yazılan soru (icerik/cikmis-foto.js), diğerleri eski çıkmışlar (icerik/dersler.js SINAV_Y).
const SEVIYELER = [
  ["Kolay", "Tek hesap ya da tek döngü", [
    "int-float-toplama", "char-ile-harf-yazdirma", "zincir-atama-e-kac-olur",
    "ders-dikdortgen-alani", "ders-topla-fonksiyonu", "ders-mutlak-deger",
    "3-sayi-oku-ve-yazdir", "diziyi-tersten-yazdir", "diziyi-k-ile-carp-b-dizisi", "kasiyer-bandi",
    "ders-faktoriyel", "ders-us-alma", "ders-toplayarak-carpma",
  ]],
  ["Orta", "Döngü içinde karar, basamaklar, tek boyutlu dizi", [
    "ders-basamak-sayisi", "ders-basamak-toplami", "ders-sifir-sayisi", "ders-paralel-direnc",
    "tek-ve-cift-sayilari-ayir-b-c-dizileri", "en-kucuk-ve-en-buyuk-deger-sirasi", "ortalamadan-buyuk-notlar",
    "ders-fonksiyon-dizisi", "ders-pointer-dizi", "sayi-kadar-yazdir", "20x20-iki-boyutlu-dizi", "ders-birim-matris",
    "kapi-sensoru-eve-kac-kisi-girdi", "kargo-bandi-a-ve-b-kutulari", "ders-pointer-cikti",
  ]],
  ["Zor", "Sıralama, iç içe döngü, matris", [
    "dizi-siralama", "ders-siralama", "ders-tekrar-deseni", "yildizdan-baklava",
    "ders-matris-min-max", "ders-kosegen-ustu-yazdir", "ders-kosegen-alt-ust", "ders-en-buyuk-satir-toplami",
    "ders-tek-cift-ayirma", "ders-matris-toplama-devrik", "ders-ders-ortalamasi", "ders-dizi-dondurme", "ders-bant-kutular",
  ]],
];

const HAM = new Map(); // kimlik → { asil, degisikler }
for (const p of kodSorulari().filter((x) => x.tur === "cikmis")) {
  const ad = p.g.ad.replace(/^Çıkmış\s*·\s*/, ""), d = DEGISIK[p.id];
  HAM.set(p.id, { asil: { id: p.id, ad, soru: p.g.gorev || p.g.ne, girdi: "", ipucu: p.g.ipucu?.[0] || "", cozum: p.g.kod, testler: p.g.testler }, degisikler: d ? [d] : [] });
}
for (const v of VIZE) HAM.set("cikmis-ders-" + v.id, { asil: { ...v.ders, id: "cikmis-ders-" + v.id, ad: v.baslik, ipucu: v.kalip }, degisikler: v.sinav });

const SORULAR = [];
let no = 0;
const ekle = (id, seviye) => {
  const x = HAM.get(id);
  if (!x) return;
  HAM.delete(id);
  no++;
  SORULAR.push({ ...x.asil, no, seviye, degisik: false });
  x.degisikler.forEach((d, j) => SORULAR.push({ ...d, id: id + "-degisik" + (j ? j + 1 : ""), no, seviye, ad: x.asil.ad, degisik: true, asil: id }));
};
SEVIYELER.forEach(([seviye, , idler]) => idler.forEach((k) => ekle("cikmis-" + k, seviye)));
[...HAM.keys()].forEach((id) => ekle(id, "Zor")); // sıraya yazılmamış soru kaybolmasın
export const CIKMIS_IDLER = SORULAR.map((q) => q.id);

const kayit = (id) => oku("cikmis:" + id, {});
let kosu = 0; // geç gelen test sonucu çizilmesin
let cizim = null; // kargo bandı sorusunun 2B çizimi
const birakHepsi = () => { kosu++; cizim?.birak(); cizim = null; };

const satir = (q) => html`<a class="satir ${q.degisik ? "cikmis-degisik" : ""}" href="#/cikmis/${q.id}">
  <span class="cikmis-no" aria-hidden="true">${q.degisik ? ham('<svg class="bag" viewBox="0 0 24 24"><path d="M8 2v8a5 5 0 005 5h7"/></svg>') : q.no}</span>
  <span class="orta"><b>${q.degisik ? "Değiştirilmiş hali" : q.ad}</b><small>${q.degisik ? q.ad + " sorusundan" : "Çıkmış soru"}${kayit(q.id).gecti ? " · çözüldü ✓" : ""}</small></span>
  ${ham(ikon("ok", "ok"))}
</a>`;

// Konular sayfasının alt bölümü
export function cikmisListesi() {
  return html`<section class="cikmis-bolum" aria-labelledby="h-cikmis">
    <h2 id="h-cikmis">Çıkmış sorular</h2>
    <p class="cikmis-alt">Kolaydan zora sıralı, sırayla çöz. Her çıkmış sorunun altında değiştirilmiş hali var; değiştirilmiş haller tahmindir.</p>
    ${SEVIYELER.map(([seviye, anlam]) => html`<h3 class="cikmis-seviye">${seviye} <small>${anlam}</small></h3>
    <div class="liste">${SORULAR.filter((q) => q.seviye === seviye).map(satir)}</div>`)}
  </section>`;
}

export const cikmisEkrani = {
  menu: "konular",
  birak() { this.telefon?.birak(); this.telefon = null; birakHepsi(); },
  ciz(kok, { id }) {
    this.birak();
    const i = SORULAR.findIndex((x) => x.id === id);
    if (i < 0) { kok.innerHTML = metin(html`<section class="ekran"><h1>Soru bulunamadı</h1><a class="hap ana" href="#/konular">Konulara dön</a></section>`); return; }
    const q = SORULAR[i], once = SORULAR[i - 1], sonra = SORULAR[i + 1];
    let k = kayit(q.id);

    kok.innerHTML = metin(html`<section class="ekran cikmis">
      <nav class="kirinti" aria-label="Sayfa yolu"><a href="#/konular">${ham(ikon("geri"))}Konular</a></nav>
      <header class="sinav-bas"><h1>Çıkmış ${q.no} · ${q.degisik ? "değiştirilmiş hali" : q.ad}</h1><p>${q.degisik ? "Tahmin" : "Sınavda soruldu"}</p></header>
      <div class="ders">
        <div class="cikmis-sol">
          <div class="kart"><p class="cikmis-soru ${q.id.includes("baklava") ? "sekil" : ""}">${q.soru}</p>${q.girdi ? html`<p class="cikmis-girdi">${q.girdi}</p>` : ""}</div>
          ${q.id === CIZIMLI ? html`<div class="kart" id="cizimKap"></div>` : ""}
          ${q.ipucu ? html`<details class="kart cikmis-ac"><summary>İpucu</summary><p>${q.ipucu}</p></details>` : ""}
          ${q.degisik ? html`<details class="kart cikmis-ac"><summary>Aslından farkı ne?</summary><p>${q.degisen}</p><p><a href="#/cikmis/${q.asil}">Asıl çıkmış soru</a></p></details>` : ""}
          <button class="hap" type="button" id="cikmisCozum">Çözümü göster</button>
        </div>
        <div class="sinav-sag">
          <div class="kart editor-kart"><div class="ed-ust"><span class="ed-sekme"><span class="ed-rozet" aria-hidden="true">C</span>${q.id}.c</span></div><div id="cikmisEd"></div></div>
          <div class="tuslar telefon-ana-eylem">
            <button type="button" class="hap ana" id="kontrol">${ham(ikon("tik"))}Kontrol et</button>
            ${once ? html`<a class="hap" href="#/cikmis/${once.id}">Önceki</a>` : ""}
            ${sonra ? html`<a class="hap" href="#/cikmis/${sonra.id}">Sonraki</a>` : ""}
          </div>
          <div id="cikmisSonuc" aria-live="polite"></div>
        </div>
      </div>
    </section>`);

    const cizimKap = $("#cizimKap", kok);
    if (cizimKap) cizim = kutuKur(cizimKap, kodSorulari().find((p) => p.id === q.id));
    const ed = editorKur($("#cikmisEd", kok), { kod: k.kod ?? SABLON, onDegis: (v) => { k = { ...k, kod: v }; yaz("cikmis:" + q.id, k); } });
    const telefon = this.telefon = telefonKur($(".cikmis", kok));
    telefon.uyarla(ed.boyutla);
    const soruSayfasi = telefon.sayfa("Soru", $(".cikmis-sol", kok));
    $("#cikmisCozum", kok).onclick = () => { if (ed.cozumKoy(q.cozum)) soruSayfasi.kapat(); };
    telefon.dugme(q.soru, soruSayfasi.ac, { sinif: "telefon-soru", simge: "ok", sonra: $(".sinav-bas", kok) }).setAttribute("aria-haspopup", "dialog");
    const kap = $("#cikmisSonuc", kok), dugme = $("#kontrol", kok);
    dugme.onclick = async () => {
      const benim = ++kosu;
      dugme.disabled = true;
      kap.innerHTML = `<p class="sonuc-satir">Testler çalışıyor…</p>`;
      telefondaGoster(kap);
      ed.hataSatiri(0);
      try {
        GercekC.onIlerle = (m) => { if (benim === kosu) kap.innerHTML = `<p class="sonuc-satir">${esc(m)}…</p>`; };
        const kod = ed.deger();
        const r = await testleriCalistir(kod, q.testler, { GercekC });
        if (benim !== kosu || !kap.isConnected) return;
        if (ed.deger() !== kod || kayit(q.id).kod !== kod) { kap.replaceChildren(); return; }
        const hepsi = r.gecen === r.sonuclar.length && r.sonuclar.length > 0;
        if (hepsi) { k = { ...k, gecti: true }; yaz("cikmis:" + q.id, k); }
        if (r.derleme?.satir) ed.hataSatiri(r.derleme.satir);
        kap.innerHTML = (r.derleme ? `<div class="kb"><h2>Derleme hatası</h2></div>${derlemeHtml(r.derleme)}` : testlerHtml(r)) + (hepsi ? `<p class="sonuc-satir iyi">Bütün testler geçti.</p>` : "");
      } catch (e) {
        if (e.message === "DURDURULDU" || benim !== kosu) return;
        kap.innerHTML = `<p class="sonuc-satir kotu">Testler çalıştırılamadı: ${esc(e.message)}</p>`;
      } finally { dugme.disabled = false; if (benim === kosu) telefondaGoster(kap); }
    };
  },
};
