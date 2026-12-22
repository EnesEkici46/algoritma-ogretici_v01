// Bulunamayan adresler için sayfa.
import { html, metin } from "../cekirdek/ciz.js";

export const bulunamadi = {
  menu: null,
  ciz(kok) {
    kok.innerHTML = metin(html`<section class="ekran">
      <div class="bas"><div class="yazilar"><h1>Sayfa bulunamadı</h1><p class="alt-baslik">Bağlantı eski ya da yanlış olabilir.</p></div></div>
      <a class="hap ana" href="#/">Panele dön</a>
    </section>`);
  },
};
