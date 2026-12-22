// goc.js testleri: sahte depo ile normal, boş, bozuk, kısmi, dolu kota ve tekrar çalıştırma.
// Kullanım (proje kökünden): node yeni/cekirdek/test/goc.test.mjs
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const { gocEt } = await import(pathToFileURL(resolve("yeni/cekirdek/goc.js")).href);

const sahte = (ilk = {}, { kota = Infinity } = {}) => {
  const m = new Map(Object.entries(ilk));
  return { m, getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { if (m.size >= kota) throw new Error("QuotaExceeded"); m.set(k, String(v)); } };
};
let gecen = 0, kalan = 0;
const t = (ad, k) => { if (k) gecen++; else { kalan++; console.log("KALDI:", ad); } };
const J = (d, k) => JSON.parse(d.m.get(k));

// normal
let d = sahte({ "yaz-Faktöriyel hesaplama": "int main(){}", "akis-tuval2": '{"dug":[{"id":1}],"ok":[]}', "yaz-Serbest deneme · kendi kodun": "x", a3d: "0", "ayar-yazi": "2", "okul-no": "900000003" });
let r = gocEt(d);
t("kod taşındı", J(d, "aa2:p:faktoriyel-hesaplama").kod === "int main(){}");
t("test geçti sayılmadı", J(d, "aa2:p:faktoriyel-hesaplama").testGecti === null);
t("şema taşındı", J(d, "aa2:sema").dug.length === 1);
t("serbest taşındı", J(d, "aa2:serbest").kod === "x");
t("ayar taşındı", J(d, "aa2:ayar").a3d === false && J(d, "aa2:ayar").yazi === 2);
t("eski anahtar silinmedi", d.m.get("yaz-Faktöriyel hesaplama") === "int main(){}" && d.m.has("okul-no"));
t("tamam işaretlendi", J(d, "aa2:goc").tamam === true && r.tasinan === 4);
// tekrar çalıştırma: hiçbir şey değişmez
const once = JSON.stringify([...d.m]);
r = gocEt(d);
t("tekrar çalışınca değişmez", r.zatenTamam && JSON.stringify([...d.m]) === once);
// yeni kayıt varsa üzerine yazmaz
d = sahte({ "yaz-Faktöriyel hesaplama": "eski", "aa2:p:faktoriyel-hesaplama": JSON.stringify({ kod: "yeni", testGecti: { kodSurumu: 3 } }) });
gocEt(d);
t("yeni kayıt korunur", J(d, "aa2:p:faktoriyel-hesaplama").kod === "yeni");
// boş ve bozuk
d = sahte({ "yaz-Faktöriyel hesaplama": "   ", "akis-tuval2": "{bozuk" });
r = gocEt(d);
t("boş ve bozuk atlandı", r.atlanan.length === 2 && !d.m.has("aa2:sema") && !d.m.has("aa2:p:faktoriyel-hesaplama") && J(d, "aa2:goc").tamam);
// kısmi şema (ok yok)
d = sahte({ "akis-tuval2": '{"dug":[]}' });
r = gocEt(d);
t("kısmi şema atlandı", r.atlanan.length === 1 && !d.m.has("aa2:sema"));
// dolu kota: tamam sayılmaz, sonra yer açılınca tamamlanır
d = sahte({ "yaz-Faktöriyel hesaplama": "k", "yaz-Asal sayı kontrolü": "a" }, { kota: 2 });
r = gocEt(d);
t("kota dolu: tamam değil", r.hata && !d.m.has("aa2:goc"));
d.setItem = (k, v) => d.m.set(k, String(v));
r = gocEt(d);
t("yer açılınca tamamlanır", !r.hata && J(d, "aa2:goc").tamam && J(d, "aa2:p:asal-sayi-kontrolu").kod === "a");
// hiç eski kayıt yok
d = sahte();
r = gocEt(d);
t("boş tarayıcı", r.tasinan === 0 && J(d, "aa2:goc").tamam);
d = sahte();
d.getItem = () => { throw new Error("SecurityError"); };
t("okuma engelliyse tamam işareti yok", gocEt(d).hata && !d.m.has("aa2:goc"));

console.log(`GECEN ${gecen} / KALAN ${kalan}`);
process.exit(kalan ? 1 : 0);
