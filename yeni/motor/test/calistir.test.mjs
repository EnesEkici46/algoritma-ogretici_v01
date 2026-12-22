// calistir.js testleri (node; CMini yolu). GercekC yolu tarayıcıda denenir.
// Kullanım (proje kökünden): node yeni/motor/test/calistir.test.mjs
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const yukle = (p) => import(pathToFileURL(resolve(p)).href);
const M = await yukle("yeni/motor/calistir.js");
const { programBul } = await yukle("yeni/icerik/index.js");

let gecen = 0, kalan = 0;
const t = (ad, kosul) => { if (kosul) gecen++; else { kalan++; console.log("KALDI:", ad); } };

const f = programBul("faktoriyel-hesaplama").g;
// 1) örnek çözüm bütün testleri geçer
let r = await M.testleriCalistir(f.kod, f.testler, { motor: "cmini" });
t("örnek çözüm geçer", r.gecen === f.testler.length && r.motor === "cmini" && !r.derleme);
// 2) yanlış kod (çarpım 0 ile başlar) kalır ve çıktıyı gösterir
r = await M.testleriCalistir(f.kod.replace("faktoriyel = 1", "faktoriyel = 0"), f.testler, { motor: "cmini" });
t("yanlış kod kalır", r.gecen < f.testler.length && r.sonuclar.some((s) => !s.ok && s.cikti.length));
// 3) sözdizimi hatası: derleme bilgisi satırlı gelir
r = await M.testleriCalistir("int main(){ int a\n a=5; }", [{ gir: "", sonuc: "x" }], { motor: "cmini" });
t("derleme hatası satırlı", r.derleme && r.derleme.satir >= 1 && r.gecen === 0);
// 4) fazla scanf: açık mesaj
r = await M.testleriCalistir('#include <stdio.h>\nint main(){int a,b;scanf("%d %d",&a,&b);printf("%d",a+b);}', [{ gir: "3", sonuc: "3" }], { motor: "cmini" });
t("girdi fazla mesajı", /scanf/.test(r.sonuclar[0].hata || ""));
// 5) sonsuz döngü takılmaz
r = await M.testleriCalistir("int main(){while(1){}}", [{ gir: "", sonuc: "x" }], { motor: "cmini" });
t("sonsuz döngü durur", !!r.sonuclar[0].hata);
// 6) yankı silme ve normalleştirme
t("yEkoSil", M.yEkoSil("3 4\nSonuç: 7", "3 4") === "Sonuç: 7");
t("yNorm", M.yNorm("Sonuc :  7") === "sonuc:7");
// 7) çalıştırma kimliği: yeni çalıştırma eskisini, kod değişikliği sonucu geçersiz kılar
const k1 = M.calistirmaBaslat("p", 1), k2 = M.calistirmaBaslat("p", 1);
t("eski çalıştırma geçersiz", !M.calistirmaGecerli(k1, 1) && M.calistirmaGecerli(k2, 1));
t("kod değişince geçersiz", !M.calistirmaGecerli(k2, 2));
t("başka program etkilenmez", M.calistirmaGecerli(M.calistirmaBaslat("q", 5), 5) && M.calistirmaGecerli(k2, 1));
// 8) iz: satırlar, değişken değişimi, çıktı birikir
const iz = M.izle(f.kod, "5");
const son = iz.adimlar.at(-1);
t("iz tamamlandı", iz.tamamlandi && iz.adimlar.length > 5);
t("iz değişken ve çıktı", /120/.test(iz.cikti) && iz.adimlar.some((a) => a.degisen.length));
t("iz adres ve çağrı listesi taşır", Object.keys(son.adresler).length > 0 && /^main\(/.test(son.yigin[0]));
const izF = M.izle("#include <stdio.h>\nint kare(int n){\n return n*n;\n}\nint main(){\n int x;\n x=kare(3);\n printf(\"%d\",x);\n return 0;}", "");
t("iz fonksiyona girince çağrı listesi uzar", izF.adimlar.some((a) => a.yigin.length === 2 && a.yigin[1] === "kare(n=3)") && izF.cikti === "9");
t("iz ilk değeri olmayanı boş gösterir", izF.adimlar.some((a) => "x" in a.degiskenler && a.degiskenler.x === undefined));
const izSonsuz = M.izle("int main(){int i=0;while(1){i++;}}", "", { enCok: 300 });
t("iz sınırı", !izSonsuz.tamamlandi && izSonsuz.adimlar.length === 300);

console.log(`GECEN ${gecen} / KALAN ${kalan}`);
process.exit(kalan ? 1 : 0);
