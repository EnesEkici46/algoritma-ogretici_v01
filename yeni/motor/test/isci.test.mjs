import test from "node:test";
import assert from "node:assert/strict";

test("bozuk yüklemeyi yeniden dene, geç cevabı ve eski derlemeyi ayır", async () => {
  const isciler = [];
  globalThis.document = {baseURI:"http://localhost/algoritma/"};
  globalThis.location = new URL(document.baseURI);
  globalThis.matchMedia = () => ({matches:true});
  globalThis.Worker = class {
    constructor() { isciler.push(this); }
    postMessage(m) { this.son = m; }
    cevap(tip,ek={}) { this.onmessage({data:{tip,...ek}}); }
    terminate() { this.bitti=true; }
  };
  const {GercekC:g} = await import("../gercekc.js");
  const zamanla = globalThis.setTimeout;
  try {
    const ilk = g.hazirla();
    isciler[0].cevap("hata",{mesaj:"kesildi"});
    await assert.rejects(ilk,/kesildi/);
    const ikinci = g.hazirla();
    assert.equal(isciler.length,2);
    isciler[1].cevap("hazir");
    await ikinci;
    const eski = g.derle("eski").catch(e=>e.message);
    await Promise.resolve();
    const yeni = g.derle("yeni");
    await Promise.resolve();
    isciler[1].cevap("derlendi",{ok:false});
    isciler.at(-1).cevap("derlendi",{ok:true});
    assert.equal(await eski,"DURDURULDU");
    assert.equal((await yeni).ok,true);
    const sonuc = g.calistir(["2"],false);
    assert.equal(isciler.at(-1).son.yankila,false);
    isciler.at(-1).cevap("calisti",{cikti:"2"});
    assert.equal((await sonuc).cikti,"2");
    let kapat;
    globalThis.matchMedia = () => ({matches:false});
    globalThis.setTimeout = (f,ms) => { if (ms === 60000) kapat=f; return 0; };
    const bekle = g.calistir([]);
    isciler.at(-1).cevap("calisti",{durum:"girdi"});
    await bekle;
    kapat();
    const devam = g.calistir(["5"]);
    assert.equal(isciler.at(-1).son.tip,"derle");
    isciler.at(-1).cevap("derlendi",{ok:true});
    await Promise.resolve();
    assert.equal(isciler.at(-1).son.tip,"calistir");
    isciler.at(-1).cevap("calisti",{cikti:"5"});
    assert.equal((await devam).cikti,"5");
  } finally { globalThis.setTimeout=zamanla; g.dur(); }
});
