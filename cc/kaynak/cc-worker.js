import { olustur } from './cc-core.js';
let cc = null, modul = null;
const taban = new URL('./', self.location.href).href;

async function getir(ad) {
  const r = await fetch(taban + ad);
  if (!r.ok) throw new Error(ad + ' indirilemedi (' + r.status + ')');
  return new Uint8Array(await r.arrayBuffer());
}
/* clang.wasm Cloudflare'in 25 MB dosya sınırı için iki parça; burada birleştirilir */
async function yukle(ad) {
  if (ad !== 'clang.wasm') return (await getir(ad)).buffer;
  const [a, b] = await Promise.all([getir('clang1.wasm'), getir('clang2.wasm')]);
  const t = new Uint8Array(a.length + b.length);
  t.set(a, 0); t.set(b, a.length);
  return t.buffer;
}
async function baslat() {
  if (cc) return;
  const [C, L] = await Promise.all([import(taban + 'clang.js'), import(taban + 'lld.js')]);
  cc = olustur({ yukle, Clang: C.default, LLD: L.default, ilerle: (s) => postMessage({ tip: 'ilerleme', s }) });
}
onmessage = async (e) => {
  const m = e.data;
  try {
    await baslat();
    if (m.tip === 'hazirla') { await cc.hazirla(); postMessage({ tip: 'hazir' }); }
    else if (m.tip === 'derle') {
      const r = await cc.derle(m.kod);
      modul = r.modul;
      postMessage({ tip: 'derlendi', ok: !!r.modul, cikti: r.cikti });
    } else if (m.tip === 'calistir') {
      const r = await cc.calistir(modul, m.satirlar, m.yankila);
      postMessage({ tip: 'calisti', ...r });
    }
  } catch (err) {
    postMessage({ tip: 'hata', mesaj: String(err && err.message ? err.message : err) });
  }
};
