// Ekranların motora tek kapısı: test çalıştırma, adım adım iz, çalıştırma kimliği. DOM'a dokunmaz.
// Test mantığı eski sitedeki "Kontrol et" ile aynıdır (index.html 7501-7517, 7601, 7661-7692):
//   - Gerçek C (GercekC) varsa onunla, açılamazsa CMini yorumlayıcısıyla çalışır.
//   - Test çıktısı terminal yankısı içermez. İstemlerden sonraki sonuç karşılaştırılır.
import CMini from "./cmini.js";
import GCHATA from "./gc-hata.js";

export const yNorm = (t) => String(t).toLowerCase().replace(/\s+/g, "");
// Boşluk miktarını yok say ama ayrı sayıları birleştirme, işaret veya kesri koparma.
const parcalar = t => String(t ?? "").toLowerCase().match(/[-+]?\d+(?:\.\d+)?|[\p{L}_]+|[^\s]/gu) || [];
function sonucUyuyor(cikti, beklenen, sonParca) {
  const a = parcalar(cikti), b = parcalar(beklenen), fark = a.length - b.length;
  if (!b.length || fark < 0) return false;
  // Bazı sorular aynı girdide tam çıktıya ek olarak son birkaç değeri de sınar.
  if (fark && !sonParca && !/^[\p{L}_]+$|^[=:?]$/u.test(a[fark - 1])) return false;
  return b.every((v, i) => v === a[fark + i]);
}
export function yEkoSil(o, g) {
  o = String(o || "");
  const tk = String(g || "").trim().split(/\s+/).filter(Boolean);
  if (!tk.length) return o;
  const re = new RegExp("^\\s*" + tk.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s+") + "\\s*");
  return o.replace(re, "");
}
const GIRDI_FAZLA = "Programın girdi isteyen satırı, verilen girdilerden fazlasını okumaya çalıştı. scanf sayını kontrol et.";
const UZUN = "Program çok uzun sürdü. Döngünün bitiş koşulunu kontrol et.";

// CMini ile tek çalıştırma: {out} ya da {hata, out, satir}
export function cminiCalistir(kod, gir) {
  let ast;
  try { ast = CMini.derle(kod); } catch (e) { return { hata: (e.satir ? e.satir + ". satır: " : "") + (e.mesaj || e.message), satir: e.satir || 0 }; }
  let out = "", giris = String(gir || "").split(/\s+/).filter(Boolean).join(" "), n = 0;
  try {
    const it = CMini.calistir(ast, { adimSiniri: 300000 });
    let r = it.next();
    while (!r.done) {
      const e = r.value;
      if (e.tur === "yaz") out += e.metin;
      else if (e.tur === "oku") { if (!giris) return { hata: GIRDI_FAZLA, out }; const v = giris; giris = ""; r = it.next(v); continue; }
      if (++n > 2e6) return { hata: UZUN, out };
      r = it.next();
    }
  } catch (e) { return { hata: (e.satir ? e.satir + ". satır: " : "") + (e.mesaj || e.message), out, satir: e.satir || 0 }; }
  return { out };
}

// ---- Çalıştırma kimliği: geç gelen sonuç yanlış koda/programa yazılmasın ----
const sonSayac = new Map();
export function calistirmaBaslat(programId, kodSurumu) {
  const sayac = (sonSayac.get(programId) || 0) + 1;
  sonSayac.set(programId, sayac);
  return { programId, kodSurumu, sayac };
}
// Sonuç ancak bu program için başlatılan son çalıştırmaya aitse ve kod o sırada değişmediyse geçerlidir.
export const calistirmaGecerli = (k, simdikiKodSurumu) => sonSayac.get(k.programId) === k.sayac && k.kodSurumu === simdikiKodSurumu;

// ---- Testler ----
// testler: [{gir, sonuc}] → {motor, not, derleme:{satir,parcalar}|null, sonuclar:[{ok, gir, beklenen, cikti, hata}], gecen}
// secenek.motor: "otomatik" (varsayılan) | "cmini"; secenek.GercekC: tarayıcıda gercekc.js'ten gelen nesne.
export async function testleriCalistir(kod, testler, secenek = {}) {
  const GC = secenek.GercekC;
  let gc = secenek.motor !== "cmini" && !!(GC && GC.desteklenir);
  let derle = null, derleme = null, not = "";
  if (gc) {
    try {
      derle = await GC.derle(kod);
      if (!derle.ok) derleme = GCHATA(derle.cikti, kod);
    } catch (e) {
      if (e.message === "DURDURULDU") throw e;
      gc = false; derle = null; not = "Gerçek C açılamadı; yorumlayıcı ile kontrol edildi.";
    }
  }
  const sonuclar = [];
  for (const t of testler) {
    let r;
    if (derleme) r = { hata: "Derleme hatası" };
    else if (gc) {
      try {
        if (!derle) derle = await GC.derle(kod);
        const x = await GC.calistir([t.gir || ""], false);
        if (x.durum === "bitti") r = { out: x.cikti };
        else if (x.durum === "girdi") r = { hata: GIRDI_FAZLA, out: x.cikti };
        else r = { hata: "Çalışma hatası: " + (x.hata || ""), out: x.cikti };
      } catch (e) {
        if (e.message === "DURDURULDU") throw e;
        if (e.message === "SURE") { r = { hata: UZUN }; derle = null; }
        else { gc = false; not = "Gerçek C açılamadı; yorumlayıcı ile kontrol edildi."; r = cminiCalistir(kod, t.gir); }
      }
    } else r = cminiCalistir(kod, t.gir);
    const ok = !r.hata && sonucUyuyor(r.out, t.sonuc, t.sonParca);
    sonuclar.push({ ok, gir: t.gir || "", beklenen: t.sonuc, cikti: r.out ?? "", hata: r.hata || null });
  }
  if (!gc && !derleme) {
    // CMini derleme hatası: ilk testteki satır bilgisi derleme sonucu olarak da verilir
    const ilk = cminiCalistir(kod, testler[0]?.gir);
    if (ilk.hata && ilk.satir && !("out" in ilk)) derleme = { satir: ilk.satir, parcalar: [[ilk.hata + "\n", "k-hata"]] };
  }
  return { motor: gc ? "gercekc" : "cmini", not, derleme, sonuclar, gecen: sonuclar.filter((x) => x.ok).length };
}

// ---- Adım adım iz (yalnız CMini; GercekC adım bilgisi vermez) ----
// → {motor:"cmini", adimlar:[{satir, degiskenler, degisen:[ad], cikti, adresler:{ad:"0x…"}, yigin:["main()", "kare(n=3)"]}], hata, tamamlandi}
export function izle(kod, gir, { enCok = 5000 } = {}) {
  let ast;
  try { ast = CMini.derle(kod); } catch (e) { return { motor: "cmini", adimlar: [], hata: { satir: e.satir || 0, mesaj: e.mesaj || e.message }, tamamlandi: false }; }
  const adimlar = [];
  let out = "", giris = String(gir || "").split(/\s+/).filter(Boolean).join(" "), onceki = {};
  const kaydet = (e) => {
    const d = e.degiskenler || {};
    const degisen = Object.keys(d).filter((k) => JSON.stringify(d[k]) !== JSON.stringify(onceki[k]));
    onceki = d;
    adimlar.push({ satir: e.satir, degiskenler: d, degisen, cikti: out, adresler: e.adresler || {}, yigin: e.yigin || [] });
  };
  try {
    const it = CMini.calistir(ast, { adimSiniri: 300000, ayrinti: true });
    let r = it.next();
    while (!r.done) {
      const e = r.value;
      if (e.tur === "satir") { kaydet(e); if (adimlar.length >= enCok) return { motor: "cmini", adimlar, hata: { satir: e.satir, mesaj: `İlk ${enCok} adım gösteriliyor; program daha uzun sürüyor.` }, tamamlandi: false }; }
      else if (e.tur === "yaz") { out += e.metin; if (adimlar.length) adimlar[adimlar.length - 1].cikti = out; }
      else if (e.tur === "oku") { if (!giris) return { motor: "cmini", adimlar, hata: { satir: 0, mesaj: GIRDI_FAZLA }, tamamlandi: false }; const v = giris; giris = ""; r = it.next(v); continue; }
      r = it.next();
    }
  } catch (e) { return { motor: "cmini", adimlar, hata: { satir: e.satir || 0, mesaj: e.mesaj || e.message }, tamamlandi: false }; }
  return { motor: "cmini", adimlar, hata: null, tamamlandi: true, cikti: out };
}
