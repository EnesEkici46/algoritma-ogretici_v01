import { CIKMIS_IDLER, cikmisListesi } from "./cikmis.js";
import { html, metin, ham } from "../cekirdek/ciz.js";
import { ikon } from "../ikon/ikonlar.js";
import { KONULAR, konuProgramlari, dersProgramlari, programBul, konuBul, ADIMLAR } from "../icerik/index.js";
import { bittiMi, sonYer, oku, program } from "../cekirdek/durum.js";
import { TEMALAR, tema, temaSec } from "../cekirdek/tema.js";
import { cikisYap, numaraSonu } from "../cekirdek/oturum.js";

// ikon() düz metin döndürür; html`` içinde kaçışlanmasın diye ham() ile sarılır.

const AVATAR = ["#3273c4", "#52a254", "#b83f53", "#4aa3ad", "#6e74e8", "#d98c2f", "#b4409a"];
export const avatarRengi = (id) => AVATAR[Math.max(0, KONULAR.findIndex((k) => k.id === id)) % AVATAR.length];

export function konuOzeti(k) {
  const L = konuProgramlari(k.id);
  const biten = L.filter((p) => bittiMi(p.id)).length;
  return { toplam: L.length, biten, yuzde: L.length ? Math.round((biten * 100) / L.length) : 0 };
}
const durumMetni = (o) => (o.biten === 0 ? `${o.toplam} program · başlanmadı` : o.biten === o.toplam ? `${o.toplam} program · hepsi bitti` : `${o.toplam} program · ${o.biten} bitti`);

export const konuSatiri = (k, ek = "") => {
  const o = konuOzeti(k);
  return html`<a class="satir" href="#/konu/${k.id}">
    <span class="kare" style="--a:${avatarRengi(k.id)}">${ham(ikon(k.ikon))}</span>
    <span class="orta"><b>${k.ad}</b><small>${durumMetni(o)}${ek}</small></span>
    <span class="halka ${o.biten === o.toplam && o.toplam ? "tam" : ""}" style="--p:${o.yuzde}" role="img" aria-label="${o.yuzde}% bitti"></span>
    ${ham(ikon("ok", "ok"))}
  </a>`;
};

// Ana panel: iPad Puantaj'ın iPhone paneli gibi (2026-12-13):
// büyük selamlama → iki düğme → renkli noktalı sayı kutuları → kaldığın yer ve konular → hızlı işlemler → son işlemler.
function selam() {
  const s = new Date().getHours();
  return s < 5 ? "İyi geceler" : s < 12 ? "Günaydın" : s < 18 ? "İyi günler" : "İyi akşamlar";
}

const sayiKutusu = (ad, renk, sayi, alt, yol) => html`<a class="kart p-sayi" href="${yol}" style="--a:${renk}">
    <span class="ad">${ad}<i aria-hidden="true"></i></span><b>${sayi}</b><small>${alt}</small></a>`;

const islem = (ad, alt, yol, renk) => html`<a class="p-islem" href="${yol}" style="--a:${renk}"><i aria-hidden="true"></i><span><b>${ad}</b><small>${alt}</small></span></a>`;

function kaldiginYer() {
  const m = sonYer()?.yol?.match(/^program\/([^/]+)\/([^/]+)/);
  const p = m && programBul(m[1]);
  const prg = p || konuProgramlari(KONULAR[0].id)[0];
  const k = konuBul(prg.konu), adim = p && ADIMLAR.find((a) => a.id === m[2]);
  return html`<a class="p-satir" href="#/program/${prg.id}/${adim ? adim.id : "anlat"}">
    <span class="avatar" style="--a:${avatarRengi(k.id)}">${ham(ikon("oynat"))}</span>
    <span class="orta"><b>${prg.g.ad}</b><small>${p ? "Kaldığın yer" : "Buradan başla"} · ${k.ad}${adim ? " · " + adim.ad : ""}</small></span>
    ${ham(ikon("ok", "ok"))}</a>`;
}

const kisayol = (ad, simge, renk, yol, sekme = "") => html`<a class="t-kisa" href="${yol}" data-sekme="${sekme}" style="--a:${renk}"><span class="avatar" style="--a:${renk}">${ham(ikon(simge))}</span><b>${ad}</b></a>`;

// Telefonda Konular sayfası iki sekme: konular | çıkmış sorular (ana ekrandaki kısayol doğrudan ikincisini açar)
let konuSekme = "konular";

// Ayarlar sayfası: telefonda yan menü gizli olduğu için tema, KVKK ve çıkış buradan
function ayarSayfasi() {
  const d = document.createElement("dialog");
  d.className = "t-sayfa";
  d.setAttribute("aria-label", "Ayarlar");
  d.innerHTML = metin(html`<div class="t-sayfa-bas"><h2>Ayarlar</h2><button type="button" class="t-kapat">Bitti</button></div>
    <p class="t-etiket">Görünüm</p>
    <div class="t-secim" role="group" aria-label="Tema">${TEMALAR.map((t) => html`<button type="button" data-tema="${t.id}" aria-pressed="${tema() === t.id ? "true" : "false"}">${t.ad}</button>`)}</div>
    <div class="liste"><a class="satir" href="kvkk.html">Kişisel veriler (KVKK)</a><button type="button" class="satir t-cikis">Çıkış yap${numaraSonu() ? html` <small>numara …${numaraSonu()}</small>` : ""}</button></div>`);
  document.body.append(d);
  d.addEventListener("close", () => d.remove());
  d.addEventListener("click", (e) => {
    if (e.target === d || e.target.closest(".t-kapat")) return d.close();
    if (e.target.closest(".t-cikis")) return cikisYap();
    const b = e.target.closest("[data-tema]");
    if (!b) return;
    temaSec(b.dataset.tema);
    d.querySelectorAll("[data-tema]").forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
    document.querySelectorAll(".yan [data-tema]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.tema === b.dataset.tema));
  });
  d.showModal();
}

const konuKutusu = (k) => {
  const o = konuOzeti(k);
  return html`<a class="p-satir" href="#/konu/${k.id}">
    <span class="avatar" style="--a:${avatarRengi(k.id)}">${ham(ikon(k.ikon))}</span>
    <span class="orta"><b>${k.ad}</b><small>${durumMetni(o)}</small></span>
    <span class="halka ${o.biten === o.toplam && o.toplam ? "tam" : ""}" style="--p:${o.yuzde}" role="img" aria-label="${o.yuzde}% bitti"></span></a>`;
};

export const panel = {
  menu: "panel",
  ciz(kok) {
    const dersler = dersProgramlari();
    const biten = dersler.filter((p) => bittiMi(p.id));
    const tahmin = dersler.map((p) => oku("tahmin:" + p.id)).filter(Boolean);
    const dogru = tahmin.filter((t) => t.dogru).length;
    const cikmis = CIKMIS_IDLER;
    const cozulen = cikmis.filter((id) => oku("cikmis:" + id)?.gecti).length;
    const genel = oku("sinav:genel");
    const gun = new Date().toLocaleDateString("tr-TR");
    const haftaGunu = new Date().toLocaleDateString("tr-TR", { weekday: "long" });
    const son = dersler.map((p) => ({ p, z: program(p.id).testGecti?.zaman })).filter((x) => x.z).sort((a, b) => b.z - a.z).slice(0, 5);

    kok.innerHTML = metin(html`<section class="ekran ana">
      <header class="p-bas">
        <div class="t-ust"><h1>${selam()}</h1><button type="button" class="t-ayar" aria-haspopup="dialog" aria-label="Ayarlar">${ham(ikon("oto"))}</button></div>
        <p>${gun} ${haftaGunu} · ${KONULAR.length} konuda ${dersler.length} program</p>
        <div class="tuslar"><a class="hap" href="#/tahmin">${ham(ikon("oynat"))}Tahmin et</a><a class="hap ana" href="#/sinav/genel">${ham(ikon("sinav"))}Genel deneme</a></div>
      </header>

      <a class="gunluk-davet" href="#/gunun-c-turu">
        <span class="gunluk-davet-simge" aria-hidden="true">C</span>
        <span class="gunluk-davet-yazi"><b>Günün C Turu</b><small>5 kısa çıktı sorusu</small></span>
        ${ham(ikon("ok", "ok"))}
      </a>

      <div class="t-devam">${kaldiginYer()}</div>
      <nav class="t-kisayol" aria-label="Kısayollar">
        ${kisayol("Tahmin et", "oynat", "#3fa45b", "#/tahmin")}
        ${kisayol("Çıkmış sorular", "sinav", "#3273c4", "#/konular", "cikmis")}
        ${kisayol("Genel deneme", "tik", "#d98c2f", "#/sinav/genel")}
        ${kisayol("Serbest deneme", "kalem", "#b4409a", "#/serbest")}
      </nav>

      <div class="p-sayilar">
        ${sayiKutusu("Toplam program", "#6e74e8", dersler.length, "derslerdeki", "#/konular")}
        ${sayiKutusu("Biten", "var(--dugme)", biten.length, "testleri geçti", "#/konular")}
        ${sayiKutusu("Tahmin doğru", "var(--yesil)", dogru, "ilk cevapta", "#/tahmin")}
        ${sayiKutusu("Tahmin yanlış", "var(--kirmizi)", tahmin.length - dogru, "tekrar bak", "#/tahmin")}
        ${sayiKutusu("Çıkmış çözülen", "var(--turuncu)", cozulen, cikmis.length + " sorudan", "#/konular")}
        ${sayiKutusu("Genel deneme", "#c04be0", genel ? "%" + genel.enIyi : "–", genel ? "en iyi sonuç" : "henüz çözülmedi", "#/sinav/genel")}
      </div>

      <section class="kart p-kart" aria-labelledby="h-konular">
        <div class="p-kart-bas"><div><h2 id="h-konular">Konular</h2><p>Sıra derslerdeki gibi</p></div><a href="#/konular">Tümü</a></div>
        <div class="p-satirlar">${kaldiginYer()}${KONULAR.map((k) => konuKutusu(k))}</div>
      </section>

      <section class="kart p-kart" aria-labelledby="h-hizli">
        <div class="p-kart-bas"><h2 id="h-hizli">Hızlı işlemler</h2></div>
        <div class="p-hizli">
          ${islem("Tahmin et", "Kodu oku, çıktıyı söyle", "#/tahmin", "var(--yesil)")}
          ${islem("Çıkmış sorular", "Aslı ve değiştirilmiş hali", "#/konular", "var(--dugme)")}
          ${islem("Genel deneme", "Test ve kod soruları", "#/sinav/genel", "var(--turuncu)")}
          ${islem("Serbest deneme", "Kendi kodunu yaz", "#/serbest", "#c04be0")}
        </div>
      </section>

      ${son.length ? html`<section class="kart p-kart" aria-labelledby="h-son">
        <div class="p-kart-bas"><h2 id="h-son">Son işlemler</h2></div>
        ${son.map(({ p, z }) => html`<a class="p-son" href="#/program/${p.id}/anlat"><span class="kutu" aria-hidden="true">✓</span><span class="orta">${p.g.ad} · bitti</span><time>${new Date(z).toLocaleDateString("tr-TR")}</time></a>`)}
      </section>` : ""}

      <p class="p-alt"><a href="kvkk.html">KVKK</a></p>
    </section>`);
    kok.querySelector(".t-ayar").onclick = ayarSayfasi;
    kok.querySelectorAll(".t-kisa").forEach((a) => a.addEventListener("click", () => { konuSekme = a.dataset.sekme || "konular"; }));
  },
};

export const konular = {
  menu: "konular",
  ciz(kok) {
    kok.innerHTML = metin(html`<section class="ekran">
      <div class="bas"><div class="yazilar"><h1>Konular</h1><p class="alt-baslik">Sıra derslerdeki gibi. Her konunun sonunda bir sınav var.</p></div></div>
      <div class="t-secim t-sekme" role="group" aria-label="Bölüm"><button type="button" data-s="konular">Konular</button><button type="button" data-s="cikmis">Çıkmış sorular</button></div>
      <div class="t-bolum" data-b="konular"><div class="liste">${KONULAR.map((k) => konuSatiri(k))}</div></div>
      <div class="t-bolum" data-b="cikmis">${cikmisListesi()}</div>
    </section>`);
    const sec = (ad) => {
      konuSekme = ad;
      kok.querySelectorAll(".t-sekme button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.s === ad ? "true" : "false"));
      kok.querySelectorAll(".t-bolum").forEach((x) => x.classList.toggle("t-acik", x.dataset.b === ad));
    };
    kok.querySelectorAll(".t-sekme button").forEach((b) => (b.onclick = () => sec(b.dataset.s)));
    sec(konuSekme);
  },
};
