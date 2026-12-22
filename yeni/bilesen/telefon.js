import { YUKSEL } from "../cekirdek/hareket.js";
import { ikon } from "../ikon/ikonlar.js";

const dar = matchMedia("(max-width:899px)");
const azHareket = matchMedia("(prefers-reduced-motion:reduce)");
const SEMBOLLER = [
  ["{", "Açılan süslü parantez"], ["}", "Kapanan süslü parantez"], ["(", "Açılan parantez"],
  [")", "Kapanan parantez"], [";", "Noktalı virgül"], ["=", "Eşittir"], ['"', "Çift tırnak"],
  ["'", "Tek tırnak"], ["%", "Yüzde"], ["&", "Ve işareti"], ["<", "Küçüktür"], [">", "Büyüktür"],
  ["+", "Artı"], ["-", "Eksi"], ["*", "Yıldız"], ["/", "Eğik çizgi"], ["  ", "Sekme"],
];

const KLAVYE_ALANI = 'textarea:not([readonly]),input:not([readonly]):is(:not([type]),[type="text"],[type="search"],[type="email"],[type="password"],[type="number"],[type="tel"],[type="url"]),[contenteditable="true"]';

export function telefonKlavyeKur() {
  let dokunus;
  document.addEventListener("pointerdown", (olay) => {
    if (!olay.isPrimary) return;
    dokunus = null;
    if (!dar.matches || !(olay.target instanceof Element)) return;
    const alan = document.activeElement;
    if (!alan?.matches(KLAVYE_ALANI) || olay.target.closest(`${KLAVYE_ALANI},label,.telefon-semboller,.ed-tuslar`)) return;
    dokunus = { alan, id: olay.pointerId, x: olay.clientX, y: olay.clientY };
  }, { capture: true, passive: true });
  document.addEventListener("pointerup", (olay) => {
    if (dokunus?.id !== olay.pointerId) return;
    const { alan, x, y } = dokunus;
    dokunus = null;
    if (Math.hypot(olay.clientX - x, olay.clientY - y) > 12) return;
    setTimeout(() => { if (document.activeElement === alan) alan.blur(); }, 0);
  }, { capture: true, passive: true });
  document.addEventListener("pointercancel", (olay) => {
    if (dokunus?.id === olay.pointerId) dokunus = null;
  }, { capture: true, passive: true });
}

// Aynı kontrolleri dar ekranda dialog'a taşı, geniş ekranda yerlerine geri koy.
export function telefonKur(kok) {
  const dinleyici = new AbortController(), { signal } = dinleyici;
  const gorunum = window.visualViewport;
  const uyarlamalar = [];
  const uyarla = (is) => { uyarlamalar.push(is); is(dar.matches); };
  const olc = () => {
    if (!dar.matches || !gorunum || gorunum.scale !== 1) return;
    const kisalma = document.documentElement.clientHeight - gorunum.height;
    const alt = Math.max(0, kisalma - gorunum.offsetTop);
    kok.style.setProperty("--telefon-klavye", `${alt}px`);
    kok.style.setProperty("--telefon-gorunen", `${gorunum.height}px`);
    kok.classList.toggle("telefon-klavye-acik", kisalma > 80);
  };
  const gorunumuDegistir = () => {
    uyarlamalar.forEach((is) => is(dar.matches));
    olc();
  };
  dar.addEventListener("change", gorunumuDegistir, { signal });
  gorunum?.addEventListener("resize", olc, { signal });
  gorunum?.addEventListener("scroll", olc, { signal });
  olc();

  function dugme(metin, ac, { sinif = "hap", simge, sonra } = {}) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = sinif;
    b.append(document.createElement("span"));
    b.firstChild.textContent = metin;
    if (simge) b.insertAdjacentHTML("beforeend", ikon(simge));
    b.addEventListener("click", ac, { signal });
    uyarla((mobil) => { if (mobil) sonra.after(b); else b.remove(); });
    return b;
  }

  function sayfa(baslik, ...icerikler) {
    const dialog = document.createElement("dialog");
    dialog.className = "telefon-sayfa";
    dialog.setAttribute("aria-label", baslik);
    dialog.innerHTML = '<header><h2></h2><button class="hap" type="button" autofocus>Kapat</button></header><div class="telefon-sayfa-ic"></div>';
    dialog.querySelector("h2").textContent = baslik;
    const govde = dialog.lastElementChild;
    const yerler = icerikler.map((el) => {
      const yer = document.createComment("");
      el.before(yer);
      return yer;
    });
    const kapat = () => { if (dialog.open) dialog.close(); };
    dialog.querySelector("button").addEventListener("click", kapat, { signal });
    dialog.addEventListener("click", (olay) => {
      if (olay.target !== dialog) return;
      const { top, left, right, bottom } = dialog.getBoundingClientRect();
      if (olay.clientY < top || olay.clientY > bottom || olay.clientX < left || olay.clientX > right) kapat();
    }, { signal });
    uyarla((mobil) => {
      if (mobil) { govde.append(...icerikler); kok.append(dialog); }
      else { kapat(); icerikler.forEach((el, i) => yerler[i].after(el)); dialog.remove(); }
    });
    return {
      kapat,
      ac() {
        if (!dar.matches || dialog.open) return;
        dialog.showModal();
        if (!azHareket.matches) dialog.animate([{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 450, easing: YUKSEL });
      },
    };
  }

  function kodCubugu(ed, eylemler) {
    const satir = document.createElement("div");
    satir.className = "telefon-semboller";
    satir.setAttribute("role", "group");
    satir.setAttribute("aria-label", "C sembolleri");
    for (const [karakter, ad] of SEMBOLLER) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = karakter === "  " ? ad : karakter;
      b.setAttribute("aria-label", ad);
      b.addEventListener("pointerdown", (olay) => olay.preventDefault(), { signal });
      b.addEventListener("click", () => ed.ekle(karakter), { signal });
      satir.append(b);
    }
    uyarla((mobil) => {
      if (mobil) eylemler.before(satir);
      else satir.remove();
      ed.boyutla();
    });
  }

  return { dugme, sayfa, kodCubugu, uyarla, birak: () => { dinleyici.abort(); uyarlamalar.forEach((is) => is(false)); } };
}

// Masaüstündeki mevcut kaydırmayı koru. Telefonda görünür bir alt sayfa zaten işaret eder.
export function sonucKaydir(el, secenekler) {
  if (!dar.matches) el.scrollIntoView(secenekler);
}

export function telefondaGoster(el) {
  if (dar.matches) el.scrollIntoView({ block: "nearest" });
}
