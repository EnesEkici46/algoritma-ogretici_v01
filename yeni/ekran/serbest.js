// Serbest deneme: kendi kodunu yaz, çalıştır, adım adım izle, şemasını gör. Kayıt: aa2:serbest = {kod, girdi}
import { html, metin, ham, esc, $ } from "../cekirdek/ciz.js";
import { ikon } from "../ikon/ikonlar.js";
import { oku, yaz } from "../cekirdek/durum.js";
import { editorKur } from "../bilesen/editor.js";
import { telefonKur } from "../bilesen/telefon.js";
import { terminalKur } from "../bilesen/terminal.js";
import { izleyiciKur, kontrolHtml, panelHtml } from "../bilesen/izleyici.js";

const ORNEK = `#include <stdio.h>
#include <conio.h>

int main()
{
  int i, n, T = 0;
  printf("n=? ");
  scanf("%d", &n);
  for (i = 1; i <= n; i++)
    T = T + i;
  printf("%d", T);
  getch();
}
`;

let temizle = [];
const birakTumu = () => { temizle.forEach((f) => { try { f(); } catch {} }); temizle = []; };

export const serbestEkrani = {
  menu: "serbest",
  birak: birakTumu,
  ciz(kok) {
    birakTumu();
    let k = oku("serbest") || {};
    kok.innerHTML = metin(html`<section class="ekran serbest telefon-kod">
      <nav class="kirinti" id="srGeri" aria-label="Sayfa yolu" hidden><a href="#/">${ham(ikon("geri"))}Ana sayfa</a></nav>
      <header class="bas"><div class="yazilar"><h1>Serbest deneme</h1><p class="alt-baslik">Kendi C kodunu yaz, çalıştır, satır satır izle.</p></div></header>
      <div class="kart editor-kart">
        <div class="ed-ust"><span class="ed-sekme">${ham(ikon("kalem", "ed-kalem"))}deneme.c</span></div>
        <div id="srEd"></div>
      </div>
      <div class="tuslar sr-tuslar telefon-kod-eylemler">
        <button type="button" class="hap ana" id="srCalistir">${ham(ikon("oynat"))}Çalıştır</button>
        <button type="button" class="hap" id="srIzle">${ham(ikon("dongu"))}Adım adım izle</button>
        <button type="button" class="hap" id="srOrnek">Örnek kod</button>
        <button type="button" class="hap" id="srTemizle">Temizle</button>
      </div>
      <div class="sr-sag" data-sek="cikti">
      <nav class="adim-secim sr-sekmeler" aria-label="Sonuç görünümü">
        <button type="button" class="adim-sec" data-sek="cikti" aria-current="step">Çıktı</button>
        <button type="button" class="adim-sec" data-sek="iz">Adım adım</button>
      </nav>
      <label class="sr-girdi">İzlerken kullanılacak sayılar <small>(program sayı okuyorsa, boşlukla ayır)</small>
        <input type="text" id="srGirdi" inputmode="text" autocomplete="off" spellcheck="false" placeholder="örnek: 5" value="${k.girdi || ""}"></label>
      <div class="kart editor-kart konsol-kart" id="srTermKart"><div class="konsol-ust"><span class="konsol-sekme" aria-current="true">TERMİNAL</span></div><div class="terminal"><div class="cikti" id="srCikti" aria-live="polite" data-bos="Çalıştır'a bas. Program sayı isterse buraya yazıp Enter'a basarsın."></div></div></div>
      <div class="sr-iz" id="srIzKap" hidden>
        <div class="izle-govde">
          <div class="kart editor-kart izleniyor"><div class="ed-ust"><span class="ed-sekme"><span class="ed-rozet" aria-hidden="true">C</span>deneme.c</span></div><div id="srIzKod"></div>${ham(kontrolHtml())}</div>
          <div class="sag">${ham(panelHtml())}</div>
        </div>
      </div>
      </div>
    </section>`);

    const girdiEl = $("#srGirdi", kok), izKap = $("#srIzKap", kok);
    const sakla = (degisen) => { k = { ...k, ...degisen }; yaz("serbest", k); };
    // Geniş ekranda sağdaki sekmeler; telefonda aynı sonuçlar alt sayfada açılır
    const sag = $(".sr-sag", kok), dar = matchMedia("(max-width:899px)");
    const sekmeSec = (ad) => {
      sag.dataset.sek = ad;
      sag.querySelectorAll(".adim-sec").forEach((b) => (b.dataset.sek === ad ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
    };
    const izleyici = izleyiciKur(izKap, $("#srIzKod", kok));
    const izKapat = () => { izleyici.kapat(); izKap.hidden = true; };
    const ed = editorKur($("#srEd", kok), { kod: k.kod ?? ORNEK, onDegis: (v) => { sakla({ kod: v }); izKapat(); sekmeSec("cikti"); } });
    const term = terminalKur($("#srCikti", kok), { ed, onGirdi: (l) => { girdiEl.value = l.join(" "); sakla({ girdi: girdiEl.value }); } });
    const terminal = $("#srTermKart", kok), eylemler = $(".sr-tuslar", kok);
    const telefon = telefonKur($(".serbest", kok));
    const geri = $("#srGeri", kok);
    telefon.uyarla((mobil) => { geri.hidden = !mobil; });
    const cikti = telefon.sayfa("Çıktı", terminal);
    const iz = telefon.sayfa("Adım adım izle", izKap);
    const araclar = telefon.sayfa("Kod araçları", $(".sr-girdi", kok), ...["srIzle", "srOrnek", "srTemizle"].map((id) => $("#" + id, kok)));
    telefon.dugme("Çıktı", cikti.ac, { sonra: $("#srCalistir", kok) }).setAttribute("aria-haspopup", "dialog");
    telefon.kodCubugu(ed, eylemler);
    temizle.push(() => term.durdur(), () => izleyici.birak(), telefon.birak);
    girdiEl.oninput = () => { sakla({ girdi: girdiEl.value }); izleyici.kapat(); izKap.hidden = true; };

    $("#srCalistir", kok).onclick = () => { sekmeSec("cikti"); cikti.ac(); term.calistir(ed.deger()); };
    $("#srIzle", kok).onclick = () => {
      izKap.hidden = false;
      const hata = izleyici.ac(ed.deger(), girdiEl.value);
      araclar.kapat();
      if (hata) { izleyici.kapat(); izKap.hidden = true; term.durdur(); $("#srCikti", kok).textContent = hata; sekmeSec("cikti"); cikti.ac(); return; }
      sekmeSec("iz");
      iz.ac();
    };
    sag.querySelectorAll(".adim-sec").forEach((b) => {
      b.onclick = () => (b.dataset.sek === "cikti" ? sekmeSec("cikti") : $("#srIzle", kok).click());
    });
    girdiEl.onchange = () => { if (!dar.matches && sag.dataset.sek === "iz") $("#srIzle", kok).click(); };
    const koy = (kod, soru) => {
      const simdiki = ed.deger();
      if (simdiki.trim() && simdiki !== ORNEK && !confirm(soru)) return;
      ed.koy(kod);
      girdiEl.value = ""; sakla({ girdi: "" });
      araclar.kapat();
    };
    $("#srOrnek", kok).onclick = () => koy(ORNEK, "Yazdığın kodun yerine örnek konsun mu?");
    $("#srTemizle", kok).onclick = () => { koy("#include <stdio.h>\n\nint main()\n{\n  \n  return 0;\n}\n", "Yazdığın kod silinsin mi?"); term.durdur(); $("#srCikti", kok).textContent = ""; };
  },
};
