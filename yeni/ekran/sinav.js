// Konu sınavı ve genel deneme: çoktan seçmeli sorular (anında açıklama) + kod soruları (yaz, testle kontrol et).
// Sınav durumu yalnız bellekte durur (sayfa yenilenirse baştan başlar); öğrencinin program kodlarına dokunmaz.
// Saklanan tek şey sonuç: aa2:sinav:<konu> → {enIyi, son} (yüzde).
import { html, metin, ham, esc, $, $$ } from "../cekirdek/ciz.js";
import { ikon } from "../ikon/ikonlar.js";
import { KONULAR, QZ, konuBul, konuQz, konuKodSorulari, kodSorulari } from "../icerik/index.js";
import { oku, yaz } from "../cekirdek/durum.js";
import { editorKur } from "../bilesen/editor.js";
import { telefonKur, telefondaGoster } from "../bilesen/telefon.js";
import { kutuKur } from "../bilesen/kutu.js";
import { testlerHtml, derlemeHtml } from "../bilesen/testler.js";
import { testleriCalistir } from "../motor/calistir.js";
import { GercekC } from "../motor/gercekc.js";

const SABLON = "#include <stdio.h>\n\nint main()\n{\n  \n  return 0;\n}\n";
const GENEL_MC = 10, GENEL_KOD = 2; // genel deneme: karışık 12 soru
const oturumlar = new Map(); // konu → {sorular, i, bitti}
let kosu = 0; // test çalıştırma sayacı: geç gelen sonuç çizilmesin
let cizim = null; // kutu sorusunun 2B çizimi (yalnız o soruda)
let telefon;
const CIZIMLI = "cikmis-kargo-bandi-a-ve-b-kutulari";

const karistir = (L) => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mcSoru = ({ i, q }) => ({ tur: "mc", i, q, sira: karistir(q[1].map((_, k) => k)), secim: null });
const kodSoru = (p) => ({ tur: "kod", p, kod: SABLON, gecti: false, denendi: false });

function sorulariKur(konu) {
  if (konu !== "genel") return [...karistir(konuQz(konu)).map(mcSoru), ...konuKodSorulari(konu).map(kodSoru)];
  const mc = karistir(QZ.map((q, i) => ({ i, q }))).slice(0, GENEL_MC);
  return [...mc.map(mcSoru), ...karistir(kodSorulari()).slice(0, GENEL_KOD).map(kodSoru)];
}

const dogruMu = (s) => (s.tur === "mc" ? s.secim === s.q[2] : s.gecti);
const birakTestler = () => { kosu++; cizim?.birak(); cizim = null; telefon?.birak(); telefon = null; };

export const sinavEkrani = {
  menu: "konular",
  birak: birakTestler,
  ciz(kok, { konu }) {
    birakTestler();
    const k = konu === "genel" ? null : konuBul(konu);
    sinavEkrani.menu = k ? "konular" : "panel";
    const ad = k ? k.ad + " sınavı" : "Genel deneme sınavı";
    if (konu !== "genel" && !k) { kok.innerHTML = metin(html`<section class="ekran"><h1>Sınav bulunamadı</h1><a class="hap ana" href="#/konular">Konulara dön</a></section>`); return; }
    let o = oturumlar.get(konu);
    if (!o) { o = { sorular: sorulariKur(konu), i: 0 }; oturumlar.set(konu, o); }

    kok.innerHTML = metin(html`<section class="ekran sinav">
      <nav class="kirinti" aria-label="Sayfa yolu"><a href="${k ? "#/konu/" + k.id : "#/"}">${ham(ikon("geri"))}${k ? k.ad : "Ana sayfa"}</a></nav>
      <header class="sinav-bas"><h1>${ad}</h1><p id="sinavSayac"></p></header>
      <div class="sinav-cubuk" aria-hidden="true"><i id="sinavCubuk"></i></div>
      <div id="sinavGovde"></div>
    </section>`);
    const govde = $("#sinavGovde", kok);
    const basaAl = () => { oturumlar.delete(konu); sinavEkrani.ciz(kok, { konu }); };

    const goster = () => {
      birakTestler();
      if (o.i >= o.sorular.length) return sonuc();
      const s = o.sorular[o.i];
      $("#sinavSayac", kok).textContent = `Soru ${o.i + 1} / ${o.sorular.length}`;
      $("#sinavCubuk", kok).style.width = (o.i * 100 / o.sorular.length) + "%";
      (s.tur === "mc" ? mcCiz : kodCiz)(s);
    };
    const ileri = () => { o.i++; goster(); scrollTo(0, 0); };
    const sonEtiket = () => (o.i === o.sorular.length - 1 ? "Sonucu gör" : "Sonraki soru");

    // ---------- çoktan seçmeli ----------
    function mcCiz(s) {
      const [soru, sec, dogru, neden] = s.q;
      govde.innerHTML = metin(html`<div class="kart sinav-mc">
        <div class="sinav-soru">${ham(soru)}</div>
        <div class="sinav-siklar" role="group" aria-label="Seçenekler">${s.sira.map((n, j) => html`<button type="button" class="sinav-sik" data-k="${n}"><b aria-hidden="true">${"ABCD"[j]}</b><span>${ham(sec[n])}</span></button>`)}</div>
        <div id="mcSonuc" aria-live="polite"></div>
      </div>`);
      const isaretle = () => {
        $$(".sinav-sik", govde).forEach((b) => {
          const n = +b.dataset.k;
          b.disabled = true;
          if (n === dogru) b.classList.add("dogru");
          else if (n === s.secim) b.classList.add("yanlis");
        });
        const iyi = s.secim === dogru;
        $("#mcSonuc", govde).innerHTML = `<p class="sonuc-satir ${iyi ? "iyi" : "kotu"}">${iyi ? "✓ Doğru." : "✗ Yanlış. Doğru cevap: " + sec[dogru]}</p><p class="sinav-neden"><b>Neden:</b> ${neden}</p><div class="tuslar telefon-ana-eylem"><button type="button" class="hap ana" id="ileri">${sonEtiket()}</button></div>`;
        $("#ileri", govde).onclick = ileri;
      };
      $$(".sinav-sik", govde).forEach((b) => { b.onclick = () => { s.secim = +b.dataset.k; isaretle(); $("#ileri", govde).focus(); telefondaGoster($("#mcSonuc", govde)); }; });
      if (s.secim !== null) isaretle(); // ekrana geri dönüldü
    }

    // ---------- kod sorusu ----------
    function kodCiz(s) {
      const g = s.p.g;
      govde.innerHTML = metin(html`<div class="ders">
        <div class="kart sinav-kod-soru"><h2>${g.ad.replace(/^(Çıkmış|Zor)\s*·\s*/, "")}</h2><p class="sinav-etiket">${s.p.tur === "zor" ? "Zor soru" : "Çıkmış soru"} · kod yaz</p><div class="gorev-metin">${g.gorev || g.ne}</div></div>
        <div class="sinav-sag">
          ${s.p.id === CIZIMLI ? html`<div class="kart" id="cizimKap"></div>` : ""}
          <div class="kart editor-kart"><div class="ed-ust"><span class="ed-sekme"><span class="ed-rozet" aria-hidden="true">C</span>${s.p.id}.c</span></div><div id="sinavEd"></div></div>
          <div class="tuslar telefon-ana-eylem">
            <button type="button" class="hap ana" id="kontrol">${ham(ikon("tik"))}Kontrol et</button>
            <button type="button" class="hap" id="ileri">Boş geç</button>
          </div>
          <div id="kodSonuc" aria-live="polite"></div>
        </div>
      </div>`);
      const cizimKap = $("#cizimKap", govde);
      if (cizimKap) cizim = kutuKur(cizimKap, s.p);
      const ed = editorKur($("#sinavEd", govde), { kod: s.kod, onDegis: (v) => { s.kod = v; } });
      telefon = telefonKur($(".sinav", kok));
      telefon.uyarla(ed.boyutla);
      const soruSayfasi = telefon.sayfa("Soru", ...[$(".sinav-kod-soru", govde), cizimKap].filter(Boolean));
      telefon.dugme(g.gorev || g.ne, soruSayfasi.ac, { sinif: "telefon-soru", simge: "ok", sonra: $("#sinavCubuk", kok).parentElement }).setAttribute("aria-haspopup", "dialog");
      const ileriDugme = $("#ileri", govde), kap = $("#kodSonuc", govde);
      const denendiGoster = () => { ileriDugme.textContent = sonEtiket(); ileriDugme.classList.toggle("ana", s.gecti); };
      if (s.denendi) { denendiGoster(); kap.innerHTML = s.sonucHtml || ""; }
      ileriDugme.onclick = ileri;

      $("#kontrol", govde).onclick = async () => {
        const benim = ++kosu, kod = ed.deger(), dugme = $("#kontrol", govde);
        dugme.disabled = true;
        kap.innerHTML = `<p class="sonuc-satir">Testler çalışıyor…</p>`;
        telefondaGoster(kap);
        ed.hataSatiri(0);
        try {
          GercekC.onIlerle = (m) => { if (benim === kosu) kap.innerHTML = `<p class="sonuc-satir">${esc(m)}…</p>`; };
          const r = await testleriCalistir(kod, g.testler || [], { GercekC });
          if (benim !== kosu || !kap.isConnected) return; // geç gelen sonuç
          if (ed.deger() !== kod) { kap.replaceChildren(); return; }
          const hepsi = r.gecen === r.sonuclar.length && r.sonuclar.length > 0;
          s.gecti = s.gecti || hepsi; // bir kez geçen soru sonradan bozulsa da geçmiş sayılır
          s.denendi = true;
          if (r.derleme?.satir) ed.hataSatiri(r.derleme.satir);
          s.sonucHtml = (r.derleme ? `<div class="kb"><h2>Derleme hatası</h2></div>${derlemeHtml(r.derleme)}` : testlerHtml(r)) + (hepsi ? `<p class="sonuc-satir iyi">Bütün testler geçti.</p>` : "");
          kap.innerHTML = s.sonucHtml;
          denendiGoster();
        } catch (e) {
          if (e.message === "DURDURULDU" || benim !== kosu) return;
          kap.innerHTML = `<p class="sonuc-satir kotu">Testler çalıştırılamadı: ${esc(e.message)}</p>`;
        } finally { dugme.disabled = false; if (benim === kosu) telefondaGoster(kap); }
      };
    }

    // ---------- sonuç ----------
    function sonuc() {
      const toplam = o.sorular.length, dogru = o.sorular.filter(dogruMu).length;
      const yuzde = toplam ? Math.round(dogru * 100 / toplam) : 0;
      if (!o.kaydedildi) {
        const eski = oku("sinav:" + konu)?.enIyi;
        yaz("sinav:" + konu, { enIyi: Math.max(yuzde, Number.isFinite(eski) ? eski : 0), son: yuzde });
        o.kaydedildi = true;
      }
      $("#sinavSayac", kok).textContent = "Bitti";
      $("#sinavCubuk", kok).style.width = "100%";
      const kisaSoru = (s) => (s.tur === "mc" ? s.q[0].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">") : s.p.g.ad);
      govde.innerHTML = metin(html`<div class="kart sinav-sonuc">
        <p class="sinav-puan">%${yuzde}</p>
        <p>${toplam} sorudan ${dogru} doğru · en iyi sonuç %${oku("sinav:" + konu)?.enIyi ?? yuzde}</p>
        <ol class="sinav-dokum">${o.sorular.map((s) => html`<li class="${dogruMu(s) ? "iyi" : "kotu"}"><span aria-label="${dogruMu(s) ? "doğru" : "yanlış"}">${dogruMu(s) ? "✓" : "✗"}</span>${kisaSoru(s)}</li>`)}</ol>
        <div class="tuslar telefon-ana-eylem"><button type="button" class="hap ana" id="tekrar">Tekrar çöz</button><a class="hap" href="${k ? "#/konu/" + k.id : "#/"}">${k ? "Konuya dön" : "Panele dön"}</a></div>
      </div>`);
      $("#tekrar", govde).onclick = basaAl;
    }

    if (o.kaydedildi) return basaAl(); // bitmiş sınava yeniden girildi: yeni set
    goster();
  },
};
