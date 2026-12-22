// iOS hareketleri. Süreler ve eğriler iPad Puantaj ekran kayıtlarından kare kare ölçüldü (2026-12-13):
//   sekme değişimi  → içerik anında değişir; alt menüdeki baloncuk büyüyen bir mercek gibi kayar (≈0,38 sn)
//   alt sayfa açma  → aşağıdan yükselen sayfa (≈0,45 sn), arkadaki kararır; geri dönüşte aşağı iner
//   sayfa ve ders adımı → içerik yerinde belirir, gezinme alanı sabit kalır
//   sayılar         → değişen rakam aşağı kayıp bulanıklaşır, yenisi yukarıdan iner (≈0,3 sn)
//   kaydırma        → üst kenarda bulanık perde (ayrı küçük başlık YOK)
// Yönlendiriciden önce kurulur, yeni ekran çizildikten sonra hareket başlar.
import { oku, yaz } from "./durum.js";

export const YUKSEL = "linear(0,.11 4%,.33 11%,.53 18%,.68 26%,.8 33%,.9 44%,.954 56%,.98 67%,.997 89%,1)";

const az = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const dar = () => matchMedia("(max-width:899px)").matches;
const parcalar = (h) => h.replace(/^#\/?/, "").split("/").filter(Boolean);

const oynat = (el, kareler, sure, egri) => el.animate(kareler, { duration: sure, easing: egri, fill: "both" });

// değişen rakam: eskisi aşağı inip bulanıklaşır, yenisi yukarıdan gelir
function sayilariCevir(ana) {
  const kutular = [...ana.querySelectorAll(".p-sayi b")];
  if (!kutular.length) return;
  const eski = oku("sayac") || [];
  const yeni = kutular.map((b) => b.textContent);
  yaz("sayac", yeni);
  if (az()) return;
  kutular.forEach((b, i) => {
    const e = eski[i], y = yeni[i];
    if (e == null || e === y) return;
    b.setAttribute("aria-label", y);
    const n = Math.max(e.length, y.length), dolgu = (s) => s.padStart(n, " ");
    b.replaceChildren(...[...dolgu(y)].map((h, k) => {
      const once = dolgu(e)[k];
      const hane = document.createElement("span");
      hane.className = "hane";
      hane.setAttribute("aria-hidden", "true");
      hane.textContent = h;
      if (once !== h) {
        const gelen = document.createElement("span");
        gelen.textContent = h;
        const giden = document.createElement("span");
        giden.textContent = once;
        hane.replaceChildren(gelen, giden);
        oynat(gelen, [{ transform: "translateY(-70%)", opacity: 0, filter: "blur(5px)" }, { transform: "none", opacity: 1, filter: "blur(0)" }], 300, YUKSEL);
        oynat(giden, [{ transform: "none", opacity: 1, filter: "blur(0)" }, { transform: "translateY(70%)", opacity: 0, filter: "blur(5px)" }], 300, YUKSEL);
      }
      return hane;
    }));
  });
}

export function hareketKur(ana) {
  const yan = document.querySelector(".yan");
  const iz = document.createElement("span");
  iz.className = "men-iz";
  iz.setAttribute("aria-hidden", "true");
  yan.prepend(iz);
  let yer = null;
  const izTasi = (canli) => {
    const m = yan.querySelector('.men[aria-current="page"]');
    iz.hidden = !m;
    if (!m) { yer = null; return; }
    const yeni = { x: m.offsetLeft, y: m.offsetTop, w: m.offsetWidth, h: m.offsetHeight };
    Object.assign(iz.style, { width: yeni.w + "px", height: yeni.h + "px", transform: `translate(${yeni.x}px,${yeni.y}px)` });
    if (canli && yer && (yer.x !== yeni.x || yer.y !== yeni.y) && !az()) {
      const t = (k, s) => `translate(${k.x}px,${k.y}px) scale(${s})`;
      const orta = { x: (yer.x + yeni.x) / 2, y: (yer.y + yeni.y) / 2 };
      // mercek: kalkarken büyür ve parlar, yerine otururken küçülür
      iz.getAnimations().forEach((a) => a.cancel());
      iz.animate([
        { transform: t(yer, "1,1"), width: yer.w + "px" },
        { transform: t(orta, dar() ? "1.22,1.34" : "1,1"), background: "rgba(255,255,255,.16)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.45)", offset: 0.4 },
        { transform: t(yeni, dar() ? "1.1,1.16" : "1,1"), offset: 0.72 },
        { transform: t(yeni, "1,1"), width: yeni.w + "px" },
      ], { duration: 380, easing: "cubic-bezier(.3,.1,.2,1)" });
    }
    yer = yeni;
  };

  const ustPerde = document.createElement("div");
  ustPerde.className = "ust-perde";
  ustPerde.setAttribute("aria-hidden", "true");
  document.body.append(ustPerde);
  const ide = () => document.body.classList.contains("ide-modu");
  const perdeGuncelle = () => ustPerde.classList.toggle("acik", scrollY > 6 && !ide());

  addEventListener("touchstart", () => {}, { passive: true }); // iOS'ta :active çalışsın

  let onceki = location.hash || "#/";
  let rotaKaresi = 0, belirme;
  addEventListener("hashchange", () => {
    const simdi = location.hash || "#/";
    const [eskiBolum, eskiId] = parcalar(onceki);
    const [yeniBolum, yeniId] = parcalar(simdi);
    const ayniProgram = eskiBolum === "program" && yeniBolum === eskiBolum && yeniId === eskiId;
    onceki = simdi;
    cancelAnimationFrame(rotaKaresi);
    belirme?.cancel();
    rotaKaresi = requestAnimationFrame(() => {
      izTasi(true);
      perdeGuncelle();
      sayilariCevir(ana);
      if (az() || ide()) return;
      const hedef = ayniProgram ? ana.querySelector("#adimGovde") : ana;
      belirme = hedef?.animate([{ opacity: .58 }, { opacity: 1 }], { duration: 210, easing: "ease-out" });
    });
  });
  addEventListener("resize", () => izTasi(false));
  addEventListener("scroll", perdeGuncelle, { passive: true });
  requestAnimationFrame(() => { izTasi(false); sayilariCevir(ana); });
  document.fonts?.ready.then(() => izTasi(false));
}
