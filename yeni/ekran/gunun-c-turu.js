import { html, metin, ham } from "../cekirdek/ciz.js";
import { oku, yaz } from "../cekirdek/durum.js";
import { kodHtml } from "../bilesen/kod.js";
import { ciktiEslesir, gununTuru } from "../icerik/gunun-c-turu.js";

const KAYIT = "gunun-c-turu";
const ETIKET = { dogru: "Doğru", yanlis: "Yanlış", pas: "Pas" };
const ISARET = { dogru: "✓", yanlis: "×", pas: "↷" };
const TARIH = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeZone: "Europe/Istanbul" });
let gecici = null;

function durumOku(tur) {
  const kayit = gecici?.gun === tur.gun ? gecici : oku(KAYIT);
  const gecerli = kayit?.gun === tur.gun ? kayit : null;
  const sonuclar = Object.fromEntries(tur.sorular
    .map(({ id }) => [id, gecerli?.sonuclar?.[id]])
    .filter(([, sonuc]) => Object.hasOwn(ETIKET, sonuc)));
  const kalan = tur.sorular.map(({ id }) => id).filter(id => !sonuclar[id]);
  const sira = Array.isArray(gecerli?.sira) ? gecerli.sira.filter(id => kalan.includes(id)) : [];
  return { gun: tur.gun, sonuclar, sira: [...new Set([...sira, ...kalan])] };
}

function kaydet(durum) {
  gecici = yaz(KAYIT, durum) ? null : durum;
}

function ust(tur, durum, secili) {
  return html`<header class="gunluk-bas">
    <a class="gunluk-geri" href="#/">← Atölye</a>
    <div class="gunluk-bas-satir">
      <h1>Günün C Turu</h1>
      <time datetime="${tur.gun}">${TARIH.format(new Date(tur.gun + "T12:00:00Z"))}</time>
    </div>
    <ol class="gunluk-ilerleme" aria-label="Tur ilerlemesi">${tur.sorular.map(({ id }, i) => {
      const sonuc = durum.sonuclar[id];
      const sira = id === secili;
      const etiket = sonuc ? ETIKET[sonuc] : sira ? "Şu anki soru" : "Bekliyor";
      return html`<li data-durum="${sonuc || (sira ? "sira" : "bekliyor")}" aria-current="${sira ? "step" : "false"}">
        <span aria-hidden="true">${ISARET[sonuc] || String(i + 1).padStart(2, "0")}</span>
        <span class="gizli">${i + 1}. soru · ${etiket}</span>
      </li>`;
    })}</ol>
  </header>`;
}

function sonucEkrani(tur, durum) {
  const toplam = { dogru: 0, yanlis: 0, pas: 0 };
  for (const sonuc of Object.values(durum.sonuclar)) toplam[sonuc]++;
  return html`<section class="kart gunluk-sonuc">
    <h2 tabindex="-1" data-gunluk-odak>Tur tamamlandı</h2>
    <dl class="gunluk-skor">${Object.entries(ETIKET).map(([id, ad]) => html`<div data-durum="${id}"><dt>${ad}</dt><dd>${toplam[id]}</dd></div>`)}</dl>
    <div class="gunluk-cozumler">${tur.sorular.map(soru => html`<details>
      <summary><span>${soru.konu}</span><span data-durum="${durum.sonuclar[soru.id]}">${ETIKET[durum.sonuclar[soru.id]]}</span></summary>
      ${ham(kodHtml(soru.kod))}
      <p><b>Çıktı</b></p><pre class="gunluk-cikti">${soru.cikti}</pre><p>${soru.aciklama}</p>
    </details>`)}</div>
    <a class="hap" href="#/tahmin">Diğer tahmin soruları</a>
  </section>`;
}

function soruEkrani(soru) {
  return html`<div class="gunluk-govde">
    <section class="kart gunluk-kod">
      <h2 tabindex="-1" data-gunluk-odak>${soru.konu}</h2>
      ${ham(kodHtml(soru.kod))}
    </section>
    <section class="kart gunluk-cevap">
      <form>
        <label for="gunluk-tahmin">Ekranda ne yazar?</label>
        <textarea id="gunluk-tahmin" rows="4" spellcheck="false" autocapitalize="off" required maxlength="240" placeholder="Programın çıktısını yaz"></textarea>
        <div class="tuslar">
          <button class="hap ana" type="submit">Kontrol et</button>
          <button class="hap" type="button" data-pas>Pas</button>
        </div>
        <p class="gunluk-aciklama">Pas geçtiğin soru sıranın sonuna gider.</p>
      </form>
      <div class="gunluk-geri-bildirim" aria-live="polite"></div>
      <button class="gunluk-bitir" type="button" data-bitir>Turu bitir</button>
    </section>
  </div>`;
}

function odağaAl(kok) {
  kok.querySelector("[data-gunluk-odak]")?.focus({ preventScroll: true });
}

function ciz(kok, odak = false) {
  const tur = gununTuru();
  const durum = durumOku(tur);
  const soru = tur.sorular.find(({ id }) => id === durum.sira[0]);
  kok.innerHTML = metin(html`<section class="ekran gunluk-tur">${ust(tur, durum, soru?.id)}${soru ? soruEkrani(soru) : sonucEkrani(tur, durum)}</section>`);
  if (odak) odağaAl(kok);
  if (!soru) return;

  const form = kok.querySelector(".gunluk-cevap form");
  const alan = form.querySelector("textarea");
  const bitir = kok.querySelector("[data-bitir]");
  const guncelDurum = () => {
    if (gununTuru().gun !== tur.gun) {
      ciz(kok, true);
      return null;
    }
    const guncel = durumOku(tur);
    if (guncel.sonuclar[soru.id]) {
      ciz(kok, true);
      return null;
    }
    return guncel;
  };

  form.onsubmit = e => {
    e.preventDefault();
    const yanit = alan.value;
    if (!yanit.trim()) {
      alan.focus();
      return;
    }
    const guncel = guncelDurum();
    if (!guncel) return;
    const dogru = ciktiEslesir(yanit, soru.cikti);
    guncel.sonuclar[soru.id] = dogru ? "dogru" : "yanlis";
    guncel.sira = guncel.sira.filter(id => id !== soru.id);
    kaydet(guncel);
    kok.querySelector(".gunluk-bas").outerHTML = metin(ust(tur, guncel, soru.id));
    form.hidden = true;
    bitir.hidden = true;
    const bildirim = kok.querySelector(".gunluk-geri-bildirim");
    bildirim.innerHTML = metin(html`<p class="gunluk-isaret" data-durum="${dogru ? "dogru" : "yanlis"}">${dogru ? "Doğru cevap." : "Çıktı farklı."}</p>
      <p><b>Çıktı</b></p><pre class="gunluk-cikti">${soru.cikti}</pre>
      <p>${soru.aciklama}</p><button class="hap ana" type="button">${guncel.sira.length ? "Sonraki soru" : "Sonucu gör"}</button>`);
    const devam = bildirim.querySelector("button");
    devam.onclick = () => ciz(kok, true);
    devam.focus();
  };

  kok.querySelector("[data-pas]").onclick = () => {
    const guncel = guncelDurum();
    if (!guncel) return;
    guncel.sira = guncel.sira.filter(id => id !== soru.id);
    if (guncel.sira.length) guncel.sira.push(soru.id);
    else guncel.sonuclar[soru.id] = "pas";
    kaydet(guncel);
    ciz(kok, true);
  };

  bitir.onclick = () => {
    const guncel = guncelDurum();
    if (!guncel) return;
    for (const id of guncel.sira) guncel.sonuclar[id] = "pas";
    guncel.sira = [];
    kaydet(guncel);
    ciz(kok, true);
  };
}

export const gununCTuruEkrani = { menu: "panel", ciz: kok => ciz(kok) };

export const gununCTuruOnizlemesi = {
  menu: "panel",
  ciz(kok) {
    const tur = gununTuru();
    kok.innerHTML = metin(html`<section class="ekran gunluk-tur">
      <header class="gunluk-bas">
        <a class="gunluk-geri" href="./yonetim">← Yönetim paneli</a>
        <div class="gunluk-bas-satir"><h1>Günün C Turu önizlemesi</h1>
          <time datetime="${tur.gun}">${TARIH.format(new Date(tur.gun + "T12:00:00Z"))}</time></div>
      </header>
      <div class="kart gunluk-sonuc gunluk-cozumler">
        ${tur.sorular.map(soru => html`<details><summary>${soru.konu}</summary>${ham(kodHtml(soru.kod))}</details>`)}
      </div>
    </section>`);
  },
};
