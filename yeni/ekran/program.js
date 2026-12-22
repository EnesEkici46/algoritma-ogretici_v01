// Program zinciri ekranı: Anlat → Yaz (üstte adım şeridi). Testler Yaz sayfasında "Kontrol et" ile çalışır. Tahmin ve izleme ayrı bölümde: ekran/tahmin.js
// Kilit yok (yarı kilit): her adım açık; program ancak testler geçince "bitti" sayılır.
import { html, metin, ham, esc, $, bildir } from "../cekirdek/ciz.js";
import { ikon } from "../ikon/ikonlar.js";
import { ADIMLAR, programBul, konuBul, konuProgramlari, konuKodSorulari } from "../icerik/index.js";
import { program, programGuncelle, sonYerYaz, baskaSekme } from "../cekirdek/durum.js";
import { editorKur } from "../bilesen/editor.js";
import { telefonKur, sonucKaydir } from "../bilesen/telefon.js";
import { testlerHtml, derlemeHtml } from "../bilesen/testler.js";
import { terminalKur } from "../bilesen/terminal.js";
import { testleriCalistir, calistirmaBaslat, calistirmaGecerli } from "../motor/calistir.js";
import { GercekC } from "../motor/gercekc.js";

const SIRA = { yarim: 1, bitti: 2 };
let acik = null; // ekrandaki {id, adim}: şerit yenilemek için
// Adım şeridi: durum her değiştiğinde yeniden çizilir
const seritHtml = (id, adim) => {
  const d = program(id);
  return metin(html`${ADIMLAR.map((a, i) => {
    const dr = a.id === "yaz" && d.testGecti ? "bitti" : d.adim[a.id];
    return html`<a href="#/program/${id}/${a.id}" class="adim-sec ${dr || ""}" ${a.id === adim ? ham('aria-current="step"') : ""}><span class="no">${dr === "bitti" ? "✓" : i + 1}</span><span class="ad">${a.ad}</span></a>`;
  })}`);
};
function seritYenile() {
  const n = document.querySelector("nav.adim-secim");
  if (n && acik) n.innerHTML = seritHtml(acik.id, acik.adim);
}
// Adım durumunu yalnız yükseltir (bitti → yarım'a düşmez)
function adimIsaretle(id, adim, durum) {
  const p = program(id);
  if ((SIRA[p.adim[adim]] || 0) >= SIRA[durum]) return;
  programGuncelle(id, (x) => { x.adim[adim] = durum; });
  seritYenile();
}
const SABLON = "#include <stdio.h>\n\nint main()\n{\n  \n  return 0;\n}\n";
const kardesler = (p) => (p.tur === "ders" ? konuProgramlari(p.konu) : konuKodSorulari(p.konu));

let temizle = [];
const birakTumu = () => { temizle.forEach((f) => { try { f(); } catch {} }); temizle = []; };

// ---------- Anlat ----------
function anlat(kap, p) {
  const g = p.g, d = g.detay || {};
  kap.innerHTML = metin(html`<div class="iki-esit">
    <div class="kart anlat">${ham(g.not || "")}</div>
    <div class="kart">
      <div class="kb"><h2>Nasıl çalışır?</h2></div>
      ${d.ozet ? html`<p>${d.ozet}</p>` : ""}
      ${d.adimlar?.length ? html`<ol class="adim-liste">${d.adimlar.map((a) => html`<li>${a}</li>`)}</ol>` : ""}
      ${d.girdi ? html`<p class="kucuk-not"><b>Girdi:</b> ${d.girdi}</p>` : ""}
      ${d.cikti ? html`<p class="kucuk-not"><b>Çıktı:</b> ${d.cikti}</p>` : ""}
      ${d.dikkat ? html`<div class="ipucu">${ham(ikon("ampul", "turuncu"))}<div><b>Dikkat</b>${d.dikkat}</div></div>` : ""}
    </div></div>
    <div class="tuslar telefon-ana-eylem"><a class="hap ana" href="#/program/${p.id}/yaz">Kodu yaz ${ham(ikon("ok"))}</a></div>`);
  adimIsaretle(p.id, "anlat", "bitti");
}

// ---------- Yaz ----------
function yaz(kap, p) {
  const g = p.g, d = program(p.id);
  const ipuclari = [g.ipucu?.[0], (g.plan || []).map((x) => "• " + x.s + " " + x.c).join("\n")].filter(Boolean);
  kap.innerHTML = metin(html`<div class="ders">
    <div class="cikmis-sol">
      <div class="kart">
        <p class="cikmis-soru">${g.gorev || g.ne}</p>
        ${g.plan?.length ? html`<details class="plan"><summary>Önce düşün (${g.plan.length} soru)</summary>${g.plan.map((x) => html`<details class="plan-soru"><summary>${x.s}</summary><p>${x.c}</p></details>`)}</details>` : ""}
        <div class="ipucu" id="ipucu" hidden></div>
        <div class="tuslar">
          <button class="hap" id="ipucuIste" type="button">${ham(ikon("ampul"))}<span>${ipuclari.length ? "Sıradaki ipucu" : "Çözümü göster"}</span></button>
        </div>
      </div>
    </div>
    <div class="sinav-sag">
      <div class="kart editor-kart">
        <div class="ed-ust"><span class="ed-sekme">${ham(ikon("kalem", "ed-kalem"))}${p.id}.c</span><span class="ed-arac"><span class="ed-bilgi"><span id="kayitDurum">Hazır</span> · <span id="imlecYer">Satır 1, Sütun 1</span></span></span></div>
        <div id="edKap"></div>
      </div>
      <div class="tuslar telefon-kod-eylemler">
        <button class="hap ana" id="calistirBtn" type="button">${ham(ikon("oynat"))}Çalıştır</button>
        <button class="hap" id="kontrolBtn" type="button">${ham(ikon("tik"))}Kontrol et</button>
        <button class="hap" id="soruAc" type="button" aria-expanded="false">${ham(ikon("ampul"))}<span>İpucu</span></button>
      </div>
      <div class="kart editor-kart yaz-terminal">
        <div class="ed-ust"><span id="termBaslik">TERMİNAL</span><button class="konsol-temizle" id="konsolTemizle" type="button" aria-label="Terminali temizle" title="Terminali temizle">Temizle</button></div>
        <div class="terminal"><div class="istem"><span class="istem-yol">atolye</span> <span class="istem-isaret">$</span> ./${p.id}</div><div class="cikti" id="yazCikti" aria-live="polite"></div>
          <div class="term-bos" id="termBos"><span class="term-simge" aria-hidden="true">&gt;_</span><b>Canlı terminal</b><small>Çalıştır'a bas. Program sayı isterse buraya yazıp Enter'a basarsın.</small></div></div>
      </div>
    </div>
  </div>`);
  let zaman = 0, degisti = false, sonKod = d.kod;
  function kaydet() {
    clearTimeout(zaman);
    const kod = ed.deger();
    if (!degisti) return kod === program(p.id).kod;
    if (program(p.id).kod !== sonKod) {
      bildir("Bu program başka bir sekmede değişti. Son hâli için sayfayı yenile.");
      $("#kayitDurum", kap).textContent = "Kaydedilemedi";
      return false;
    }
    const ok = programGuncelle(p.id, x => {
      if (x.kod !== kod) x.kodSurumu++;
      x.kod = kod;
      if (!x.adim.yaz) x.adim.yaz = "yarim";
    });
    sonKod = kod;
    degisti = !ok;
    $("#kayitDurum", kap).textContent = ok ? "Kaydedildi" : "Kaydedilemedi";
    seritYenile();
    return ok;
  }
  const ed = editorKur($("#edKap", kap), {
    kod: d.kod ?? SABLON,
    onImlec: (sat, sut) => { $("#imlecYer", kap).textContent = `Satır ${sat}, Sütun ${sut}`; },
    odakla: d.kod == null && matchMedia("(pointer:fine)").matches, // ilk kez: imleç hazır yanıp sönsün (telefonda klavye açılmasın diye yok)
    onDegis: () => {
      degisti = true;
      $("#kayitDurum", kap).textContent = "…";
      clearTimeout(zaman);
      zaman = setTimeout(kaydet, 400);
    },
  });
  const hemen = () => { if (degisti) kaydet(); };
  const gizlendi = () => { if (document.hidden) hemen(); };
  document.addEventListener("visibilitychange", gizlendi);
  addEventListener("pagehide", hemen);
  temizle.push(() => {
    document.removeEventListener("visibilitychange", gizlendi);
    removeEventListener("pagehide", hemen);
    // İlk açılışta boş şablon da saklanır. Başka sekmenin kaydını ezme.
    if (!degisti && sonKod == null && program(p.id).kod == null) {
      programGuncelle(p.id, x => { x.kod = ed.deger(); x.kodSurumu++; });
    }
    hemen();
  });

  const ekran = kap.closest(".program-ekran"), telefon = telefonKur(ekran);
  const soruSayfasi = telefon.sayfa("Soru", $(".cikmis-sol", kap));
  const terminal = $(".yaz-terminal", kap), ciktiSayfasi = telefon.sayfa("Çıktı", terminal);
  telefon.dugme(g.gorev || g.ne, soruSayfasi.ac, { sinif: "telefon-soru", simge: "ok", sonra: $(".adim-secim", ekran) }).setAttribute("aria-haspopup", "dialog");
  telefon.dugme("Çıktı", ciktiSayfasi.ac, { sonra: $("#kontrolBtn", kap) }).setAttribute("aria-haspopup", "dialog");
  telefon.kodCubugu(ed, $(".telefon-kod-eylemler", kap));
  temizle.push(telefon.birak);

  // Geniş ekranda varsayılan yalnız derleyici ve terminal; soru ve ipuçları İpucu ile açılır (2026-12-16)
  const soruAc = $("#soruAc", kap);
  soruAc.onclick = () => {
    const acik = $(".ders", kap).classList.toggle("soru-acik");
    soruAc.setAttribute("aria-expanded", String(acik));
    soruAc.lastChild.textContent = acik ? "İpucunu kapat" : "İpucu";
  };
  let kademe = 0;
  const ipucuIste = $("#ipucuIste", ekran), kutu = $("#ipucu", ekran);
  ipucuIste.onclick = () => {
    if (kademe < ipuclari.length) {
      kademe++;
      kutu.hidden = false;
      kutu.innerHTML = `${ikon("ampul", "turuncu")}<div><b>İpucu ${kademe} / ${ipuclari.length + 1}</b><span class="ipucu-metin">${esc(ipuclari[kademe - 1])}</span><div class="adim3">${Array.from({ length: ipuclari.length + 1 }, (_, j) => `<i class="${j < kademe ? "on" : ""}"></i>`).join("")}</div></div>`;
      if (kademe === ipuclari.length) ipucuIste.lastChild.textContent = "Çözümü göster";
    } else if (ed.cozumKoy(g.kod)) {
      kutu.hidden = true;
      soruSayfasi.kapat();
      $("#soruAc[aria-expanded='true']", kap)?.click();
    }
  };
  // Canlı terminal (bilesen/terminal.js); testler de aynı alanda gösterilir
  const out = $("#yazCikti", ekran);
  const testModu = (acik) => { out.classList.toggle("testli", acik); $("#termBaslik", ekran).textContent = acik ? "TESTLER" : "TERMİNAL"; };
  const term = terminalKur(out, { ed, onYaz: () => { testModu(false); $("#termBos", ekran).hidden = true; } });
  let kosu = 0; // test koşusu
  temizle.push(() => { kosu++; term.durdur(); });
  $("#konsolTemizle", ekran).onclick = () => { kosu++; term.durdur(); testModu(false); out.textContent = ""; $("#termBos", ekran).hidden = false; };
  const ciktiyiGoster = () => {
    soruSayfasi.kapat();
    ciktiSayfasi.ac();
    sonucKaydir(terminal, { block: "nearest", behavior: "smooth" });
  };

  // Kontrol et: testler aynı sayfada, terminalin yerinde
  const testGoster = (icerik) => { testModu(true); $("#termBos", ekran).hidden = true; out.innerHTML = icerik; };
  const kontrol = async () => {
    const benim = ++kosu, kod = ed.deger();
    term.durdur();
    ciktiSayfasi.ac();
    if (!kod.trim() || kod === SABLON) { testGoster(`<p class="sonuc-satir kotu">Önce kodunu yaz.</p>`); return; }
    const kaydedildi = kaydet();
    const kimlik = calistirmaBaslat(p.id, program(p.id).kodSurumu);
    ed.hataSatiri(0);
    testGoster(`<p class="sonuc-satir">Testler çalışıyor…</p>`);
    sonucKaydir(terminal, { block: "nearest", behavior: "smooth" });
    try {
      GercekC.onIlerle = (m) => { if (benim === kosu) testGoster(`<p class="sonuc-satir">${esc(m)}…</p>`); };
      const r = await testleriCalistir(kod, g.testler || [], { GercekC });
      if (benim !== kosu || !kap.isConnected) return;
      if (ed.deger() !== kod || !calistirmaGecerli(kimlik, program(p.id).kodSurumu) || program(p.id).kod !== kod) { testGoster(`<p class="sonuc-satir">Kodu değiştirdin. Tekrar Kontrol et'e bas.</p>`); return; }
      const hepsi = r.gecen === r.sonuclar.length && r.sonuclar.length > 0;
      if (hepsi && kaydedildi) {
        const ok = programGuncelle(p.id, (x) => { x.testGecti = { kodSurumu: kimlik.kodSurumu, zaman: Date.now() }; x.adim.yaz = "bitti"; });
        if (!ok) $("#kayitDurum", kap).textContent = "Kaydedilemedi";
        seritYenile();
      } else if (kaydedildi) adimIsaretle(p.id, "yaz", "yarim");
      if (r.derleme?.satir) ed.hataSatiri(r.derleme.satir);
      const L = kardesler(p), sonraki = L[L.findIndex((x) => x.id === p.id) + 1];
      testGoster((r.derleme ? `<div class="kb"><h2>Derleme hatası</h2></div>${derlemeHtml(r.derleme)}` : testlerHtml(r)) +
        (hepsi ? `<p class="sonuc-satir iyi">Bütün testler geçti. Program bitti!</p><div class="tuslar">${sonraki ? `<a class="hap ana" href="#/program/${sonraki.id}/anlat">Sonraki: ${esc(sonraki.g.ad)}</a>` : `<a class="hap ana" href="#/sinav/${p.konu}">Konu sınavına geç</a>`}<a class="hap" href="#/konu/${p.konu}">Konuya dön</a></div>` : ""));
    } catch (e) {
      if (e.message === "DURDURULDU" || benim !== kosu) return;
      testGoster(`<p class="sonuc-satir kotu">Testler çalıştırılamadı: ${esc(e.message)}</p>`);
    }
  };
  $("#kontrolBtn", kap).onclick = kontrol;
  $("#calistirBtn", kap).onclick = () => { kosu++; ciktiSayfasi.ac(); term.calistir(ed.deger()); };
}

const ADIM_EKRAN = { anlat, yaz };

export const programEkrani = {
  menu: "konular",
  birak: birakTumu,
  ciz(kok, { id, adim }) {
    birakTumu();
    const p = programBul(id);
    if (p && (adim === "tahmin" || adim === "izle")) return location.replace("#/program/" + id + "/anlat"); // eski kayıtlı adresler
    if (p && adim === "test") return location.replace("#/program/" + id + "/yaz"); // Test artık Yaz sayfasında
    if (!p || !Object.hasOwn(ADIM_EKRAN, adim)) { kok.innerHTML = `<section class="ekran"><h1>Program bulunamadı</h1><a class="hap ana" href="#/konular">Konulara dön</a></section>`; return; }
    sonYerYaz(`program/${id}/${adim}`);
    acik = { id, adim };
    const k = konuBul(p.konu), d = program(id), L = kardesler(p), sira = L.findIndex((x) => x.id === id);
    const kodDegisti = d.testGecti && d.testGecti.kodSurumu !== d.kodSurumu;
    const ai = ADIMLAR.findIndex((a) => a.id === adim);
    kok.innerHTML = metin(html`<section class="ekran program-ekran ${adim === "yaz" ? "telefon-kod" : ""}" style="--r:var(--${k.renk})" aria-label="${p.g.ad} · ${ADIMLAR[ai].ad}">
      <nav class="kirinti" aria-label="Sayfa yolu"><a href="#/konu/${k.id}">${ham(ikon("geri"))}${k.ad}</a></nav>
      <header class="sinav-bas"><h1>${p.g.ad}</h1><p>${p.tur === "ders" ? `Program ${sira + 1} / ${L.length}` : p.tur === "zor" ? "Zor soru" : "Çıkmış soru"}${d.testGecti ? " · ✓ bitti" : ""}</p></header>
      <nav class="adim-secim" aria-label="Adımlar">${ham(seritHtml(id, adim))}</nav>
      ${kodDegisti ? html`<p class="not-serit">Bu programı bitirmiştin; kodun o zamandan beri değişti. Testleri yeniden çalıştırabilirsin.</p>` : ""}
      <div id="adimGovde"></div>
    </section>`);
    document.title = `${p.g.ad} · ${ADIMLAR[ai].ad} · Algoritma Atölyesi`;
    ADIM_EKRAN[adim]($("#adimGovde", kok), p);
    temizle.push(baskaSekme((k2) => { if (k2 === "p:" + id) bildir("Bu program başka bir sekmede değişti. Son hâli için sayfayı yenile."); }));
  },
};
