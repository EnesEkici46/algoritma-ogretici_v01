// Canlı terminal: program girdi isterse imleç terminalde açılır; yazılan her satır Enter'la verilir ve
// program baştan, o ana kadarki girdilerle yeniden çalıştırılır (çıktı gerçek terminal dökümüdür).
// Yaz ve Serbest deneme sayfaları ortak kullanır. Gerçek C yoksa yorumlayıcıya (CMini) düşer.
import { derlemeHtml } from "./testler.js";
import GCHATA from "../motor/gc-hata.js";
import { cminiCalistir } from "../motor/calistir.js";
import { GercekC } from "../motor/gercekc.js";

const BOS = "(Program çalıştı ama ekrana bir şey yazmadı. printf ekledin mi?)";

// out: çıktı alanı · ed: editör (hata satırı için) · onYaz: ekrana her yazıştan önce · onGirdi: girilen satırlar
export function terminalKur(out, { ed, onYaz = () => {}, onGirdi = () => {} } = {}) {
  let kosu = 0;
  const yazTerm = (metin, son = "") => {
    onYaz();
    out.textContent = metin;
    if (son) { const x = document.createElement("span"); x.className = "term-not"; x.textContent = son; out.append(x); }
  };
  const girdiSor = (devam) => {
    const g = document.createElement("input");
    g.className = "term-gir"; g.setAttribute("aria-label", "Programa girdi"); g.autocomplete = "off"; g.spellcheck = false; g.enterKeyHint = "send";
    g.addEventListener("keydown", (e) => { if (!e.isComposing && e.keyCode !== 229 && e.key === "Enter") { e.preventDefault(); g.disabled = true; devam(g.value); } });
    out.append(g);
    g.focus({ preventScroll: true });
    out.scrollTop = out.scrollHeight;
  };
  out.addEventListener("click", () => out.querySelector(".term-gir:not(:disabled)")?.focus());

  async function calistir(kod) {
    const benim = ++kosu, girdiler = [];
    yazTerm("Çalışıyor…");
    ed?.hataSatiri(0);
    try {
      if (GercekC.desteklenir) {
        GercekC.onIlerle = (m) => { if (benim === kosu) yazTerm(m + "…"); };
        const d = await GercekC.derle(kod);
        if (benim !== kosu) return;
        if (!d.ok) { onYaz(); out.innerHTML = derlemeHtml(GCHATA(d.cikti, kod)); const s = d.cikti.match(/main\.c:(\d+):/); ed?.hataSatiri(s ? +s[1] : 0); return; }
        const tur = async () => {
          const x = await GercekC.calistir(girdiler);
          if (benim !== kosu) return;
          if (x.durum === "girdi") {
            yazTerm(x.cikti);
            girdiSor((v) => {
              if (benim !== kosu) return;
              girdiler.push(v);
              onGirdi(girdiler);
              tur().catch((e) => {
                if (benim === kosu && e.message !== "DURDURULDU")
                  yazTerm("", e.message === "SURE" ? "Program çok uzun sürdü. Döngünün bitiş koşulunu kontrol et." : e.message);
              });
            });
            return;
          }
          const bos = !x.cikti && !girdiler.length;
          yazTerm(bos ? "" : x.cikti, x.durum === "bitti" ? (bos ? BOS : "\n[Program bitti]") : "\nÇalışma hatası: " + (x.hata || ""));
        };
        await tur();
        return;
      }
    } catch (e) {
      if (benim !== kosu) return;
      if (e.message === "SURE") { yazTerm("", "Program çok uzun sürdü. Döngünün bitiş koşulunu kontrol et."); return; }
      if (e.message === "DURDURULDU" || benim !== kosu) return;
    }
    // yedek motor: girdiyi terminalden tek satırda ister
    const cmini = (gir) => {
      const r = cminiCalistir(kod, gir);
      if (r.hata && /girdi/i.test(r.hata) && !gir) { yazTerm(r.out || ""); girdiSor((v) => { onGirdi([v]); cmini(v); }); return; }
      yazTerm(r.out || "", r.hata ? "\n" + r.hata : r.out ? "\n[Program bitti]" : BOS);
      if (r.satir) ed?.hataSatiri(r.satir);
    };
    cmini("");
  }
  return { calistir, durdur: () => { kosu++; } };
}
