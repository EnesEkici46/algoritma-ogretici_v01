// Tahmin et: ayrı bölüm. Ders programlarının DEĞİŞTİRİLMİŞ halleri (icerik/tahmin.js).
// Tahmin ve adım adım izleme tek sayfada: önce çıktıyı yaz, sonra aynı kodun üstünde satır satır izle.
//   #/tahmin       → konu konu liste
//   #/tahmin/<id>  → tek soru
// Kayıt: aa2:tahmin:<id> = {dogru}. Doğru cevap saklanmaz; her seferinde gerçek C çalıştırılır.
import { html, metin, ham, esc, $ } from "../cekirdek/ciz.js";
import { ikon } from "../ikon/ikonlar.js";
import { KONULAR, konuProgramlari } from "../icerik/index.js";
import { avatarRengi } from "./panel.js";
import { TAHMIN } from "../icerik/tahmin.js";
import { oku, yaz } from "../cekirdek/durum.js";
import { kodHtml } from "../bilesen/kod.js";
import { telefonKur, telefondaGoster } from "../bilesen/telefon.js";
import { izleyiciKur, kontrolHtml, panelHtml } from "../bilesen/izleyici.js";
import { cminiCalistir } from "../motor/calistir.js";
import { tahminKarsilastir } from "../motor/esnek.js";
import { GercekC } from "../motor/gercekc.js";

const GRUPLAR = KONULAR.map((k) => ({ k, L: konuProgramlari(k.id).filter((p) => TAHMIN[p.id]) })).filter((x) => x.L.length);
const SIRA = GRUPLAR.flatMap((x) => x.L);
const kayit = (id) => oku("tahmin:" + id);
let kosu = 0, temizle = [];
const birakTumu = () => { kosu++; temizle.forEach((f) => f()); temizle = []; };

async function gercekCikti(kod) {
  if (GercekC.desteklenir) {
    try {
      const d = await GercekC.derle(kod);
      if (d.ok) { const x = await GercekC.calistir([], false); if (x.durum === "bitti") return x.cikti; }
    } catch (e) { if (e.message === "DURDURULDU") throw e; }
  }
  const sonuc = cminiCalistir(kod, "");
  if (sonuc.hata) throw new Error(sonuc.hata);
  return sonuc.out;
}

function liste(kok) {
  const dogru = SIRA.filter((p) => kayit(p.id)?.dogru).length;
  kok.innerHTML = metin(html`<section class="ekran">
    <div class="bas"><div class="yazilar"><h1>Tahmin et</h1><p class="alt-baslik">Derste gördüğün programların değiştirilmiş halleri. Kodu oku, ekranda ne yazacağını söyle, sonra satır satır izle. ${dogru} / ${SIRA.length} doğru.</p></div></div>
    ${GRUPLAR.map(({ k, L }) => html`<h2 class="tahmin-konu">${k.ad}</h2><div class="liste" style="--r:var(--${k.renk})">${L.map((p) => html`<a class="satir" href="#/tahmin/${p.id}">
      <span class="kare" style="--a:${avatarRengi(k.id)}">${ham(ikon(k.ikon))}</span>
      <span class="orta"><b>${p.g.ad}</b><small>${kayit(p.id) ? (kayit(p.id).dogru ? "doğru ✓" : "tekrar dene") : "denenmedi"}</small></span>
      ${ham(ikon("ok", "ok"))}
    </a>`)}</div>`)}
  </section>`);
}

function soru(kok, p) {
  const q = TAHMIN[p.id], i = SIRA.indexOf(p), sonra = SIRA[i + 1];
  kok.innerHTML = metin(html`<section class="ekran tahmin-ekran">
    <nav class="kirinti" aria-label="Sayfa yolu"><a href="#/tahmin">${ham(ikon("geri"))}Tahmin et</a></nav>
    <header class="sinav-bas"><h1>${p.g.ad}</h1><p>Değiştirilmiş hali · ${i + 1} / ${SIRA.length}</p></header>
    <div class="izle-govde">
      <div class="kart editor-kart izleniyor">
        <div class="ed-ust"><span class="ed-sekme"><span class="ed-rozet" aria-hidden="true">C</span>${p.id}.c</span></div>
        <div id="thKod">${ham(kodHtml(q.kod))}</div>
        ${ham(kontrolHtml())}
      </div>
      <div class="sag">
        <div class="kart">
          <div class="kb"><h2>Ekranda ne yazar?</h2></div>
          <p class="tahmin-yonerge">Kodu oku ve programın ekrana yazacağı çıktıyı tahmin et.</p>
          <label class="gizli" for="tahminYaz">Programın çıktısı</label>
          <textarea id="tahminYaz" class="tahmin-yaz" rows="2" placeholder="Ekranda görünecek sonucu buraya yaz"></textarea>
          <div class="tuslar telefon-ana-eylem"><button class="hap ana" id="tahminGoster" type="button">${ham(ikon("oynat"))}Kontrol et</button>${sonra ? html`<a class="hap" href="#/tahmin/${sonra.id}">Sonraki soru</a>` : ""}</div>
          <div id="tahminSonuc" aria-live="polite"></div>
        </div>
        ${ham(panelHtml())}
      </div>
    </div>
  </section>`);

  // izleme tahmin verildikten sonra açılır (bilesen/izleyici.js)
  const izleyici = izleyiciKur(kok.querySelector(".tahmin-ekran"), $("#thKod", kok));
  const telefon = telefonKur($(".tahmin-ekran", kok));
  temizle.push(() => izleyici.birak(), telefon.birak);
  let acildi = false;
  const izAc = () => { if (!acildi) acildi = izleyici.ac(q.kod, "") === null; };

  const dugme = $("#tahminGoster", kok), kap = $("#tahminSonuc", kok);
  // Enter gönderir, Shift+Enter alt satır. Dokunmatik klavyede Shift+Enter olmadığından orada Enter alt satır kalır.
  $("#tahminYaz", kok).onkeydown = (e) => {
    if (e.key !== "Enter" || e.shiftKey || e.isComposing || matchMedia("(pointer:coarse)").matches) return;
    e.preventDefault();
    dugme.click();
  };
  dugme.onclick = async () => {
    const t = $("#tahminYaz", kok).value;
    if (!t.trim()) { kap.innerHTML = `<p class="sonuc-satir kotu">Önce tahminini yaz.</p>`; telefondaGoster(kap); return; }
    const benim = ++kosu;
    dugme.disabled = true;
    kap.innerHTML = `<p class="sonuc-satir">Program çalışıyor…</p>`;
    telefondaGoster(kap);
    try {
      GercekC.onIlerle = (m) => { if (benim === kosu) kap.innerHTML = `<p class="sonuc-satir">${esc(m)}…</p>`; };
      const gercek = await gercekCikti(q.kod);
      if (benim !== kosu || !kap.isConnected) return;
      const s = tahminKarsilastir(t, gercek);
      // ilk cevap sayılır: çıktıyı gördükten sonra yazılan "doğru" kaydedilmez
      if (!kayit(p.id) || !kap.dataset.gordu) yaz("tahmin:" + p.id, { dogru: s !== "yanlis" });
      kap.dataset.gordu = "1";
      const yazi = s === "tam" ? "Tuttu!" : s === "sayi" ? "Tuttu! Sayılar doğru; yazılar birebir aynı değil, yandan karşılaştır." : "Tutmadı. Kodun altındaki oklarla satır satır izleyip nerede ayrıldığını bul.";
      kap.innerHTML = `<div class="karsilastir"><div><small>Senin tahminin</small><pre>${esc(t)}</pre></div><div><small>Gerçek çıktı</small><pre>${esc(gercek)}</pre></div></div>
        <p class="sonuc-satir ${s === "yanlis" ? "kotu" : "iyi"}">${yazi}</p><p class="tahmin-fark"><b>Aslından farkı:</b> ${esc(q.degisen)}</p>`;
      izAc();
    } catch (e) {
      if (e.message !== "DURDURULDU" && benim === kosu) kap.innerHTML = `<p class="sonuc-satir kotu">Program çalıştırılamadı: ${esc(e.message)}</p>`;
    } finally { dugme.disabled = false; if (benim === kosu) { kap.scrollIntoView({ block: "nearest" }); telefondaGoster(kap); } }
  };
}

export const tahminEkrani = {
  menu: "tahmin",
  birak: birakTumu,
  ciz(kok, { id }) {
    birakTumu();
    if (!id) return liste(kok);
    const p = SIRA.find((x) => x.id === id);
    if (p) return soru(kok, p);
    kok.innerHTML = metin(html`<section class="ekran"><h1>Soru bulunamadı</h1><a class="hap ana" href="#/tahmin">Tahmin et'e dön</a></section>`);
  },
};
