import { WASI, Fd, ConsoleStdout, wasi as W } from '@bjorn3/browser_wasi_shim';

export class GirdiGerek extends Error {}

/* stdin: her fd_read çağrısında en çok bir satır verir; satır kalmadıysa GirdiGerek fırlatır.
   Program her seferinde baştan çalıştırılır (aynı girdiyle aynı çıktı), böylece canlı scanf benzetilir. */
class Stdin extends Fd {
  constructor(satirlar, yankila) { super(); this.s = satirlar; this.i = 0; this.kalan = null; this.yankila = yankila; }
  fd_fdstat_get() { return { ret: 0, fdstat: new W.Fdstat(W.FILETYPE_CHARACTER_DEVICE, 0) }; }
  fd_filestat_get() { return { ret: 0, filestat: new W.Filestat(0n, W.FILETYPE_CHARACTER_DEVICE, 0n) }; }
  fd_read(size) {
    if (!this.kalan || !this.kalan.length) {
      if (this.i >= this.s.length) throw new GirdiGerek();
      const satir = this.s[this.i++] + '\n';
      this.yankila(satir);
      this.kalan = new TextEncoder().encode(satir);
    }
    const parca = this.kalan.slice(0, size);
    this.kalan = this.kalan.slice(parca.length);
    return { ret: 0, data: parca };
  }
}

const ON_HAZIRLIK = `#include <stdio.h>
#include <stdlib.h>
__attribute__((constructor)) static void _ayar_(void){ setvbuf(stdout, 0, _IONBF, 0); }
`;
const CONIO = `#include <stdio.h>
#define getch() getchar()
#define getche() getchar()
#define clrscr() ((void)0)
static inline int kbhit(void){ return 0; }
`;
export const BAYRAKLAR = ['-x', 'c', '-std=gnu89', '-O0', '-w', '-include', '/onhazirlik.h'];

function tarOku(buf) {
  const veri = new Uint8Array(buf), dec = new TextDecoder(), liste = [];
  let o = 0;
  while (o + 512 <= veri.length) {
    const ad = dec.decode(veri.subarray(o, o + 100)).replace(/\0.*$/, '');
    if (!ad) break;
    const boy = parseInt(dec.decode(veri.subarray(o + 124, o + 136)).replace(/\0.*$/, '').trim(), 8) || 0;
    liste.push({ ad, icerik: veri.subarray(o + 512, o + 512 + boy) });
    o += 512 + Math.ceil(boy / 512) * 512;
  }
  return liste;
}

/* yukle(ad) -> ArrayBuffer; Clang/LLD emscripten fabrikaları; ilerle(mesaj) isteğe bağlı */
export function olustur({ yukle, Clang, LLD, ilerle }) {
  let hazir = null, clangMod, lldMod, dosyalar, cagri = null;
  const bil = (m) => ilerle && ilerle(m);

  function fabrika(F, mod, ad, yaz) {
    return F({
      thisProgram: ad,
      printErr: (s) => yaz(s + '\n'),
      print: (s) => yaz(s + '\n'),
      instantiateWasm: (imp, ok) => { WebAssembly.instantiate(mod, imp).then((i) => ok(i, mod)); return {}; },
    });
  }
  function dosyaYaz(m, onek) {
    for (const { ad, icerik } of dosyalar) {
      if (ad.endsWith('/') || !onek.some((p) => ad.startsWith(p))) continue;
      const d = ad.split('/').slice(0, -1).join('/');
      if (d && !m.FS.analyzePath(d).exists) m.FS.mkdirTree(d);
      m.FS.writeFile(ad, icerik);
    }
    m.FS.writeFile('/onhazirlik.h', ON_HAZIRLIK);
    m.FS.mkdirTree('/include/wasm32-wasi');
    m.FS.writeFile('/include/wasm32-wasi/conio.h', CONIO);
  }

  async function hazirla() {
    if (hazir) return hazir;
    hazir = (async () => {
      bil('Derleyici indiriliyor');
      const [c, l, s] = await Promise.all([yukle('clang.wasm'), yukle('lld.wasm'), yukle('sysroot-c.tar')]);
      bil('Derleyici hazırlanıyor');
      [clangMod, lldMod] = await Promise.all([WebAssembly.compile(c), WebAssembly.compile(l)]);
      dosyalar = tarOku(s);
      let err = '';
      const m = await fabrika(Clang, clangMod, 'clang', (x) => (err += x));
      m.FS.writeFile('main.c', '');
      m.FS.writeFile('/onhazirlik.h', ON_HAZIRLIK);
      m.FS.mkdirTree('/lib/wasm32-wasi'); m.FS.mkdirTree('/include');
      m.FS.writeFile('/lib/wasm32-wasi/crt1-command.o', new Uint8Array(0));
      m.FS.writeFile('/lib/wasm32-wasi/crt1-reactor.o', new Uint8Array(0));
      const rc = m.callMain(['main.c', ...BAYRAKLAR, '-###']);
      if (rc !== 0) throw new Error('Sürücü hazırlanamadı: ' + err);
      const satirlar = err.split('\n');
      const al = (anahtar) => {
        const s2 = satirlar.find((x) => x.includes(anahtar)) || '';
        const a = s2.match(/"([^"]*)"/g).map((q) => q.slice(1, -1)).slice(1);
        return { a, cikis: a[a.findIndex((z) => z === '-o') + 1] };
      };
      cagri = { cc: al('-cc1'), ld: al('wasm-ld') };
      bil('Derleyici hazır');
      return true;
    })();
    return hazir;
  }

  async function derle(kod) {
    await hazirla();
    let cikti = '';
    const yaz = (s) => (cikti += s);
    const cl = await fabrika(Clang, clangMod, 'clang', yaz);
    dosyaYaz(cl, ['include/', 'lib/clang/']);
    cl.FS.writeFile('main.c', kod);
    if (cl.callMain(cagri.cc.a.slice()) !== 0) return { cikti, modul: null };
    const nesne = cl.FS.readFile(cagri.cc.cikis, { encoding: 'binary' });
    const ld = await fabrika(LLD, lldMod, 'wasm-ld', yaz);
    dosyaYaz(ld, ['lib/wasm32-wasi/', 'lib/clang/20/lib/']);
    ld.FS.writeFile(cagri.cc.cikis, nesne);
    if (ld.callMain(cagri.ld.a.slice()) !== 0) return { cikti, modul: null };
    const cikan = ld.FS.readFile(cagri.ld.cikis, { encoding: 'binary' });
    return { cikti, modul: await WebAssembly.compile(cikan) };
  }

  async function calistir(modul, satirlar, yankila = true) {
    let cikti = '';
    const dec = new TextDecoder('utf-8', { fatal: false });
    const stdin = new Stdin(satirlar, (s) => { if (yankila) cikti += s; });
    const stdout = new ConsoleStdout((b) => { cikti += dec.decode(b, { stream: true }); });
    const wasi = new WASI(['program'], [], [stdin, stdout, stdout]);
    const ornek = await WebAssembly.instantiate(modul, { wasi_snapshot_preview1: wasi.wasiImport });
    try {
      const kod = wasi.start(ornek);
      return { cikti, durum: 'bitti', kod };
    } catch (e) {
      if (e instanceof GirdiGerek) return { cikti, durum: 'girdi' };
      return { cikti, durum: 'hata', hata: String(e && e.message ? e.message : e) };
    }
  }
  return { hazirla, derle, calistir };
}
