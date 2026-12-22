import test from "node:test";
import assert from "node:assert/strict";
import { dersProgramlari, kodSorulari, QZ } from "../../icerik/index.js";
import { DEGISIK } from "../../icerik/degisik.js";
import { VIZE } from "../../icerik/cikmis-foto.js";
import { TAHMIN } from "../../icerik/tahmin.js";
import { cminiCalistir, testleriCalistir, izle, yNorm } from "../calistir.js";
import { semaya, koda } from "../sema.js";

const ornekler = [...dersProgramlari(), ...kodSorulari()].map(p => [p.id, p.g.kod, p.g.testler]);
for (const [id,d] of Object.entries(DEGISIK)) ornekler.push([id+"-degisik", d.cozum, d.testler]);
for (const v of VIZE) [v.ders, ...v.sinav].forEach((d,i) =>
  ornekler.push(["cikmis-ders-"+v.id+(i ? "-degisik"+(i===1 ? "" : i) : ""), d.cozum, d.testler]));
for (const [id,d] of Object.entries(TAHMIN)) ornekler.push(["tahmin:"+id, d.kod, [{gir:""}]]);

test("kimlikler, çoktan seçmeli cevaplar, örnekler ve izler", async () => {
  assert.equal(new Set(ornekler.map(x=>x[0])).size, ornekler.length);
  for (const [,secenek,cevap] of QZ) assert.ok(secenek[cevap]);
  assert.ok(QZ.every(([soru]) => !/akış\s+(?:diyagram|şema)/iu.test(soru)));
  for (const [id,kod,veri] of ornekler) {
    assert.ok(kod && veri.length, id);
    if (!id.startsWith("tahmin:")) assert.equal((await testleriCalistir(kod,veri)).gecen, veri.length, id);
    for (const {gir} of veri) {
      const iz = izle(kod,gir);
      assert.ok(iz.tamamlandi && iz.adimlar.length, id);
      assert.equal(iz.cikti,cminiCalistir(kod,gir).out,id);
    }
  }
});

test("şema kaydı ve C'ye dönüş sonucu korur", () => {
  const hatalar = [];
  for (const [id,kod,veri] of ornekler) {
    const s = semaya(kod);
    assert.ok(s.ok,id);
    const r = koda(JSON.parse(JSON.stringify(s.sema)));
    assert.ok(r.ok,id);
    for (const {gir} of veri) {
      const a = cminiCalistir(kod,gir), b = cminiCalistir(r.kod,gir);
      if (b.hata || yNorm(a.out)!==yNorm(b.out)) { hatalar.push([id,b.hata || b.out.slice(-45),a.out.slice(-45)]); break; }
    }
  }
  assert.deepEqual(hatalar,[]);
});

test("sayı parçaları ve girilen veri doğru cevap değildir", async () => {
  for (const sonuc of ["12","-2","2.1","2 3","23","tek","yanlis"]) {
    const beklenen = ({"2 3":"23","23":"2 3","tek":"ek","yanlis":" "})[sonuc] || "2";
    const r = await testleriCalistir('int main(){printf("'+sonuc+'");}',[{gir:"",sonuc:beklenen}]);
    assert.equal(r.gecen,0,sonuc);
  }
  const r = await testleriCalistir('int main(){printf("Sonuc: %d",3+4);}',[{gir:"",sonuc:"7"}]);
  assert.equal(r.gecen,1);
  for (const [out,sonuc] of [["1 2 3","2 3"],["***","**"],["12 3","1 23"]]) {
    const yanlis = await testleriCalistir('int main(){printf("'+out+'");}',[{gir:"",sonuc}]);
    assert.equal(yanlis.gecen,0,out);
  }
});
