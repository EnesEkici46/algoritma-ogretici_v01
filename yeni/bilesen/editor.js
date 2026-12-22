// Düzenlenebilir kod alanı: renkli katman + üstünde saydam textarea (yazı imleci textarea'da).
// Xcode gibi: imlecin olduğu satır vurgulanır, alan içerikle birlikte uzar (iç kaydırma çubuğu yok),
// odaklanınca kartın kenarı renklenir. Tab iki boşluk ekler, Enter girintiyi korur.
import { renklendir } from "./kod.js";

const darEkran = matchMedia("(max-width:899px)");

export function editorKur(kap, { kod = "", onDegis = () => {}, onImlec = () => {}, etiket = "C kodu", odakla = false } = {}) {
  kap.classList.add("editor-alan");
  kap.innerHTML = `<pre class="kod ed-renk" aria-hidden="true"></pre><textarea class="ed-yaz" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${etiket}"></textarea>`;
  const pre = kap.querySelector("pre"), ta = kap.querySelector("textarea");
  ta.value = kod;
  let imlecSatir = 0, satirEl;
  const kaydir = () => {
    pre.style.setProperty("--ed-kay-x", `${-ta.scrollLeft}px`);
    pre.style.setProperty("--ed-kay-y", `${-ta.scrollTop}px`);
  };
  const imleciGoster = () => {
    if (!darEkran.matches || document.activeElement !== ta || !satirEl || !ta.clientHeight) return;
    const ust = satirEl.offsetTop - 8;
    const alt = satirEl.offsetTop + satirEl.offsetHeight + 8;
    if (ust < ta.scrollTop) ta.scrollTop = Math.max(0, ust);
    else if (alt > ta.scrollTop + ta.clientHeight) ta.scrollTop = alt - ta.clientHeight;
    kaydir();
  };
  const imlec = () => {
    const once = ta.value.slice(0, ta.selectionStart).split("\n");
    const n = once.length;
    onImlec(n, once[n - 1].length + 1);
    if (n !== imlecSatir) {
      satirEl?.classList.remove("imlec");
      satirEl = pre.querySelector(`[data-s="${n}"]`);
      satirEl?.classList.add("imlec");
      imlecSatir = n;
    }
    imleciGoster();
  };
  const boyutla = () => {
    if (darEkran.matches) { imleciGoster(); return; }
    ta.style.height = "0px";
    pre.style.minHeight = "";
    // Kaydırmalı (sabit boylu) kutuda 260 px tabanı yok: yoksa boş kod bile kaydırma çıkarır
    const taban = getComputedStyle(kap).overflowY === "auto" ? 0 : 260;
    ta.style.height = Math.max(pre.scrollHeight, kap.clientHeight || 0, taban) + "px";
    pre.style.minHeight = ta.style.height;
  };
  const ciz = () => {
    pre.innerHTML = ta.value.split("\n").map((s, i) => `<span class="s" data-s="${i + 1}">${renklendir(s) || " "}</span>`).join("");
    imlecSatir = 0;
    imlec();
    boyutla();
    kaydir();
  };
  ta.addEventListener("scroll", kaydir, { passive: true });
  ta.addEventListener("input", () => { ciz(); onDegis(ta.value); });
  ["keyup", "click", "focus", "select"].forEach((o) => ta.addEventListener(o, imlec));
  ta.addEventListener("keydown", (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      document.execCommand("insertText", false, "  ");
    } else if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey) {
      const bas = ta.value.lastIndexOf("\n", ta.selectionStart - 1) + 1;
      const girinti = ta.value.slice(bas).match(/^ */)[0];
      const once = ta.value.slice(bas, ta.selectionStart).trimEnd();
      e.preventDefault();
      document.execCommand("insertText", false, "\n" + girinti + (once.endsWith("{") ? "  " : ""));
    }
  });
  ciz();
  const ekle = (metin) => {
    if (ta !== document.activeElement) ta.focus({ preventScroll: true });
    if (!document.execCommand("insertText", false, metin)) {
      ta.setRangeText(metin, ta.selectionStart, ta.selectionEnd, "end");
      ta.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };
  // Boş şablonda imleci main'in içine (ilk boş girintili satıra) koy
  const imleceGit = () => {
    const i = ta.value.search(/\{\n {2}\n/);
    const yer = i >= 0 ? i + 4 : ta.value.length;
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(yer, yer);
    imlecSatir = 0;
    imlec();
  };
  if (odakla) imleceGit();
  // Odaklanmadan önce de imleç kodun içinde yanıp sönsün: boş satır, yoksa ilk döngü/koşul gövdesinin sonu
  if (!odakla && matchMedia("(pointer:fine)").matches) {
    const bos = ta.value.search(/\{\r?\n {2}\r?\n/), govde = ta.value.match(/(for|while|if) ?\(.*\)[^;\n]*\n[^\n]*;/);
    const yer = bos >= 0 ? ta.value.indexOf("  ", bos) + 2 : govde ? govde.index + govde[0].length : 0;
    ta.setSelectionRange(yer, yer);
    imlecSatir = 0;
    imlec();
  }
  // Sayıya dokununca tamamı seçilir: yenisini yazmak yeter (ikinci dokunuş imleci içine koyar)
  let secilen = "";
  ta.addEventListener("click", () => {
    const i = ta.selectionStart;
    if (i !== ta.selectionEnd) return;
    const v = ta.value;
    let a = i, b = i;
    while (a > 0 && /[0-9.]/.test(v[a - 1])) a--;
    while (b < v.length && /[0-9.]/.test(v[b])) b++;
    if (a === b || /[A-Za-z_]/.test(v[a - 1] || "") || secilen === a + ":" + b) { secilen = ""; return; }
    secilen = a + ":" + b;
    ta.setSelectionRange(a, b);
  });
  // Kod tuşları (masaüstü; telefonda telefon.js'in sembol çubuğu var): [etiket, metin, imleç kaç karakter geri]
  const tuslar = document.createElement("div");
  tuslar.className = "ed-tuslar";
  tuslar.setAttribute("role", "group");
  tuslar.setAttribute("aria-label", "Kod ekle");
  for (const [ad, metin, geri] of [["{ }", "{}", 1], ["( )", "()", 1], [";", ";", 0], ["for", "for (i = 0; i < n; i++)", 0], ["if", "if ()", 1], ["printf", 'printf("");', 3], ["scanf", 'scanf("%d", &);', 2], ["&", "&", 0]]) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = ad;
    b.addEventListener("pointerdown", (e) => e.preventDefault());
    b.addEventListener("click", () => {
      if (ta !== document.activeElement) ta.focus({ preventScroll: true });
      ekle(metin);
      if (geri) { const y = ta.selectionStart - geri; ta.setSelectionRange(y, y); imlec(); }
    });
    tuslar.append(b);
  }
  kap.after(tuslar);
  // kutu boyu değişince (tuşlar eklendi, panel açıldı, pencere daraldı) yeniden ölç
  new ResizeObserver(() => boyutla()).observe(kap);
  const koy = (k) => { ta.value = k; ciz(); onDegis(k); };
  return {
    deger: () => ta.value,
    boyutla,
    ekle,
    koy,
    cozumKoy(kod) {
      if (!confirm("Tam çözüm editördeki kodunun yerine yazılsın mı?")) return false;
      koy(kod);
      ta.setSelectionRange(0, 0);
      ta.scrollTo(0, 0);
      kap.scrollTo(0, 0);
      imlec();
      kaydir();
      return true;
    },
    hataSatiri: (n) => { pre.querySelectorAll(".hata").forEach((x) => x.classList.remove("hata")); if (n) pre.querySelector(`[data-s="${n}"]`)?.classList.add("hata"); },
    odak: imleceGit,
  };
}
