// Tahmin cevabını esnek karşılaştırma (2026-12-13: "doğru girdim ama yanlış dedi").
// Sayılan: aynı sayılar aynı sırada. 12 = 12.000000, 2,5 = 2.5, 2.67 ≈ 2.666667.
// Sayılmayan: boşluk, satır, büyük/küçük harf, Türkçe harf farkı, noktalama ve "a=?" gibi soru yazıları.
// Döner: "tam" (tuttu) | "sayi" (sayılar tuttu, yazılar birebir değil: yine doğru) | "yanlis"

const sade = (t) => String(t ?? "").toLocaleLowerCase("tr-TR")
  .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c")
  .replace(/[\w\[\]]*\s*=\s*\?/g, " "); // "a=?", "a[0]=?", "h = ?"

const SAYI = /-?(?:\d+(?:[.,]\d+)?|[.,]\d+)/g;
const sayilar = (t) => (t.match(SAYI) || []).map((s) => s.replace(",", "."));
const sozler = (t) => (t.replace(SAYI, " ").match(/[a-z]{2,}/g) || []);
const bitisik = (t) => t.replace(/\s+/g, "");

function sayiEsit(tahmin, gercek) {
  if (Number(tahmin) === Number(gercek)) return true;
  const h = (tahmin.split(".")[1] || "").length;
  if (!h || !(gercek.split(".")[1] || "").length) return false;
  const k = 10 ** h, g = Number(gercek);
  return Math.abs(Number(tahmin) - Math.round(g * k) / k) < 1e-9 || (h >= 2 && Math.abs(Number(tahmin) - Math.trunc(g * k) / k) < 1e-9); // kesip yazma yalnız 2+ basamakta
}

export function tahminKarsilastir(tahmin, gercek) {
  const t = sade(tahmin), g = sade(gercek);
  if (!t.trim()) return "yanlis";
  const ts = sayilar(t), gs = sayilar(g);
  if (ts.length === gs.length && bitisik(t) === bitisik(g) && ts.every((x,i) => x === gs[i])) return "tam";
  if (!gs.length) { // yalnız yazı ya da şekil: noktalama dışında aynı olmalı
    const s = (x) => bitisik(x).replace(/[.,:;!?'"()]/g, "");
    return s(g) && s(t) === s(g) ? "tam" : "yanlis";
  }
  if (ts.length !== gs.length || !ts.every((x, i) => sayiEsit(x, gs[i]))) return "yanlis";
  const tk = sozler(t), gk = sozler(g);
  if (gk.length && tk.some((x) => !gk.includes(x))) return "yanlis"; // ör. sayı doğru ama "tek" yerine "cift"
  return tk.join(" ") === gk.join(" ") ? "tam" : "sayi";
}
