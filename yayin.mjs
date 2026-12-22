// node yayin.mjs siteyi dist/ klasörüne paketler.
import { mkdirSync, copyFileSync, writeFileSync, rmSync, cpSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { ACIK_ORNEKLER } from "./sunucu/acik-ornekler.js";
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
// her yayına sürüm: açık sayfalar yeni sürümü görünce "yenile" der
const SURUM = Date.now().toString(36);
function ortakDosyalariGom(sayfa) {
  return sayfa
    .replace(/<link rel="stylesheet" href="(?:\.{1,2}\/)?(stil\/[^"]+)">/g,
      (_, yol) => "<style>\n" + readFileSync("yeni/" + yol, "utf8") + "</style>")
    .replace(/<script src="(?:\.{1,2}\/)?cekirdek\/tema-ilk\.js"><\/script>/g,
      () => "<script>\n" + readFileSync("yeni/cekirdek/tema-ilk.js", "utf8") + "</script>");
}
// YENİ ön yüz (yeni/).
// JS modülleri dist/v/<SURUM>/ altına olduğu gibi kopyalanır (her yayın benzersiz yol → önbellekte karışma olmaz).
// CSS dosyaları sayfaya <style> olarak gömülür: CSP style-src yalnız 'unsafe-inline' (dış CSS dosyası engellenir).
const { readdirSync, statSync } = await import("node:fs");
const HARIC = new Set(["araclar", "ornekler", "sunucu-yerel.mjs", "index.html"]);
const kopyala = (kaynak, hedef) => {
  for (const ad of readdirSync(kaynak)) {
    if ((HARIC.has(ad) && kaynak === "yeni") || ad === "test") continue; // test dosyaları yayına gitmez
    const k = kaynak + "/" + ad, h = hedef + "/" + ad;
    if (statSync(k).isDirectory()) { mkdirSync(h, { recursive: true }); kopyala(k, h); }
    else if (ad.endsWith(".js")) copyFileSync(k, h);
    else if (!ad.endsWith(".css")) throw new Error("Beklenmeyen yayın dosyası: " + k);
  }
};
mkdirSync("dist/v/" + SURUM, { recursive: true });
kopyala("yeni", "dist/v/" + SURUM);
let sayfa = ortakDosyalariGom(readFileSync("yeni/index.html", "utf8").replace("__SURUM__", SURUM));
sayfa = sayfa.replace(/<script type="module" src="\.\/([^"]+)"><\/script>/g, (_, yol) => `<script type="module" src="v/${SURUM}/${yol}"></script>`);
if (/href="\.\/|src="\.\//.test(sayfa)) throw new Error("yeni/index.html içinde çevrilmemiş ./ yolu kaldı; yayın durdu");
writeFileSync("dist/index.html", sayfa);
writeFileSync("dist/surum.txt", SURUM);
writeFileSync("dist/giris.html", ortakDosyalariGom(readFileSync("giris.html", "utf8")));
mkdirSync("dist/ornekler", { recursive: true });
for (const yol of ACIK_ORNEKLER) {
  writeFileSync(`dist${yol}.html`, ortakDosyalariGom(readFileSync(`yeni${yol}.html`, "utf8")));
}
copyFileSync("atolye-simge.png", "dist/atolye-simge.png");
copyFileSync("atolye-paylasim.jpg", "dist/atolye-c-programlama.jpg");
copyFileSync("google-g.png", "dist/google-g.png");
import { existsSync } from "node:fs";
for (const a of ["onizleme.png"]) if (existsSync(a)) copyFileSync(a, "dist/" + a); // giriş sayfası (izin listesi kontrolü sunucuda)
// gerçek C derleyicisi (clang.wasm parçaları, lld, sistem klasörü, işçi betik): cc/ klasörü olduğu gibi gider
// cc/: yalnız yayında gereken dosyalar gider (HAZIRLA.md, kaynak/ gitmez) ve her biri cc-hash.json'daki SHA-256 ile
// karşılaştırılır; uyuşmazsa yayın durur. Dosyalar bilerek değiştirildiyse: node yayin.mjs --cc-hash-yaz
{
  const CC = ["cc-worker.js", "clang.js", "clang1.wasm", "clang2.wasm", "lld.js", "lld.wasm", "sysroot-c.tar"];
  const ozet = (f) => createHash("sha256").update(readFileSync("cc/" + f)).digest("hex");
  if (process.argv.includes("--cc-hash-yaz")) writeFileSync("cc-hash.json", JSON.stringify(Object.fromEntries(CC.map((f) => [f, ozet(f)])), null, 2) + String.fromCharCode(10));
  const kayit = JSON.parse(readFileSync("cc-hash.json", "utf8"));
  mkdirSync("dist/cc", { recursive: true });
  for (const f of CC) {
    if (kayit[f] !== ozet(f)) throw new Error("cc/" + f + " SHA-256 cc-hash.json ile uyuşmuyor; yayın durdu");
    copyFileSync("cc/" + f, "dist/cc/" + f);
  }
}
// Giriş sayfası farklı yollarda da sunuluyor. Tarayıcı satır sonlarını LF'ye dönüştürür.
const giris = readFileSync("dist/giris.html", "utf8").replace(/\r\n?/g, "\n");
const izinler = [...giris.matchAll(/<script>([\s\S]*?)<\/script>/gi)]
  .map(([, kod]) => "'sha256-" + createHash("sha256").update(kod).digest("base64") + "'");
if (!izinler.length) throw new Error("Giriş betikleri bulunamadı");
const betikler = izinler.join(" ");
writeFileSync(
  "dist/_headers",
  [
    "/*",
    "  X-Content-Type-Options: nosniff",
    "  Referrer-Policy: no-referrer",
    "  X-Frame-Options: DENY",
    "  Strict-Transport-Security: max-age=31536000",
    "  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()",
    `  Content-Security-Policy: default-src 'self'; script-src 'self' ${betikler} 'wasm-unsafe-eval'; object-src 'none'; worker-src 'self'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
    "",
  ].join("\n"),
);
await import("./yasal/kvkk-sayfa.mjs"); // KVKK aydınlatma sayfası taslaktan üretilir
console.log("dist hazır");
