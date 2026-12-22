# cc/ — gerçek C derleyicisi (tarayıcıda clang)
`*.wasm` ve `*.tar` git'te yok (toplam ~85 MB). Yeniden üretmek için:
1. `npm pack browsercc@0.1.1` (MIT) → `dist/clang.wasm`, `lld.wasm`, `sysroot.tar`, `clang.js`, `lld.js`.
2. `clang.wasm` ikiye bölünür: `clang1.wasm` + `clang2.wasm` (Cloudflare 25 MB dosya sınırı).
3. `sysroot.tar`tan C++ parçaları atılır (`include/c++`, `libc++*.a`, opencl/altivec başlıkları, libxnet, pthread) → `sysroot-c.tar` (~10 MB).
4. `cc-worker.js` = çekirdek (`cc-core.js`) + `@bjorn3/browser_wasi_shim`, esbuild ile paketlenmiş (kaynak: `cc/kaynak/`).
`node yayin.mjs` bu klasörü `dist/cc/` içine kopyalar; CSP `wasm-unsafe-eval` + `worker-src 'self'` ister.
