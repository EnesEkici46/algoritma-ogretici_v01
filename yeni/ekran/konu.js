import { html, metin, ham } from "../cekirdek/ciz.js";
import { oku, program } from "../cekirdek/durum.js";
import { ADIMLAR, konuBul, konuKodSorulari, konuProgramlari, konuQz } from "../icerik/index.js";
import { ikon } from "../ikon/ikonlar.js";

const DURUM_METNI = { bos: "Başlanmadı", yarim: "Başlandı", bitti: "Tamamlandı" };

function adimNoktalari(durum) {
  const adimlar = ADIMLAR.map(({ id, ad }) => {
    const kayit = id === "yaz" && durum.testGecti ? "bitti" : durum.adim?.[id];
    const isaret = kayit === "bitti" || kayit === "yarim" ? kayit : "bos";
    return { isaret, aciklama: ad + " " + DURUM_METNI[isaret].toLocaleLowerCase("tr") };
  });
  return html`<span class="konu-adimlari" role="img" aria-label="${adimlar.map((a) => a.aciklama).join(", ")}">
    ${adimlar.map(({ isaret, aciklama }) => html`<span class="konu-nokta" data-durum="${isaret}" title="${aciklama}" aria-hidden="true">
      ${isaret === "bitti" ? ham(ikon("tik")) : ""}
    </span>`)}
  </span>`;
}

function programKarti({ p, durum }) {
  return html`<li><a class="konu-program" href="#/program/${p.id}/anlat">
    <span class="konu-program-metin"><strong>${p.g.ad}</strong><span>${p.g.detay?.ozet}</span></span>
    ${adimNoktalari(durum)}
    ${ham(ikon("ok", "ok"))}
  </a></li>`;
}

function sinavKarti(konuId) {
  const soruSayisi = konuQz(konuId).length + konuKodSorulari(konuId).length;
  const enIyi = oku("sinav:" + konuId)?.enIyi;
  return html`<section class="konu-sinav kart" aria-labelledby="konu-sinav-baslik">
    <span class="konu-simge">${ham(ikon("sinav"))}</span>
    <div>
      <h2 id="konu-sinav-baslik">Konu sınavı</h2>
      <p>${soruSayisi} soru${Number.isFinite(enIyi) ? " · En iyi sonuç %" + enIyi : ""}</p>
    </div>
    ${soruSayisi ? html`<a class="konu-sinav-durum" href="#/sinav/${konuId}">${Number.isFinite(enIyi) ? "Tekrar gir" : "Sınava gir"}</a>` : ""}
  </section>`;
}

export const konuEkrani = {
  menu: "konular",
  ciz(kok, { konu }) {
    const k = konuBul(konu);
    if (!k) {
      kok.innerHTML = metin(html`<section class="ekran">
        <div class="bas"><h1>Konu bulunamadı</h1></div>
        <a class="hap ana" href="#/konular">Konulara dön</a>
      </section>`);
      return;
    }

    const programlar = konuProgramlari(k.id).map((p) => ({ p, durum: program(p.id) }));
    const toplam = programlar.length;
    const biten = programlar.filter(({ durum }) => durum.testGecti).length;
    const yuzde = toplam ? Math.round(biten * 100 / toplam) : 0;

    kok.innerHTML = metin(html`<section class="ekran konu-detay">
      <nav class="kirinti" aria-label="Sayfa yolu">
        <a href="#/konular">${ham(ikon("geri"))}Konular</a>
      </nav>
      <header class="konu-baslik">
        <span class="konu-simge">${ham(ikon(k.ikon))}</span>
        <div class="konu-baslik-metin"><h1>${k.ad}</h1><p>${biten} / ${toplam} program bitti</p></div>
        <span class="halka ${toplam && biten === toplam ? "tam" : ""}" style="--p:${yuzde}" aria-hidden="true"></span>
      </header>
      <section class="konu-dersler" aria-labelledby="konu-programlar-baslik">
        <header class="konu-dersler-baslik">
          <h2 id="konu-programlar-baslik">Programlar</h2>
          ${toplam ? html`<p aria-hidden="true">Anlat · Yaz</p>` : ""}
        </header>
        ${toplam ? html`<ol class="konu-programlar" role="list">${programlar.map(programKarti)}</ol>`
          : html`<p class="kart bos">Bu konuda henüz program yok.</p>`}
      </section>
      ${sinavKarti(k.id)}
    </section>`);
  },
};
