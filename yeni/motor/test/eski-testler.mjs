// cmini/*_test.js dosyalarını (değiştirmeden) yeni/motor/ ES modüllerine karşı çalıştırır.
// Testlerin require('./cmini.js') / require('./akiscevir.js') çağrıları yeni modüllere yönlendirilir.
// Kullanım (proje kökünden): node yeni/motor/test/eski-testler.mjs
import { readFileSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import vm from "node:vm";

const CMini = (await import(pathToFileURL(resolve("yeni/motor/cmini.js")).href)).default;
const AkisCevir = (await import(pathToFileURL(resolve("yeni/motor/akiscevir.js")).href)).default;
const MOD = { "./cmini.js": CMini, "./akiscevir.js": AkisCevir };

let kirmizi = 0;
for (const f of readdirSync("cmini").filter((x) => x.endsWith("test.js")).sort()) {
  const kod = readFileSync("cmini/" + f, "utf8");
  let cikti = "", cikisHata = false;
  const yaz = (...a) => { cikti += a.map((x) => (typeof x === "string" ? x : JSON.stringify(x))).join(" ") + "\n"; };
  const baglam = vm.createContext({
    require: (m) => { if (!(m in MOD)) throw new Error("bilinmeyen modül " + m); return MOD[m]; },
    console: { log: yaz, error: yaz, warn: yaz },
    process: { exit: (c) => { if (c) cikisHata = true; }, exitCode: 0 },
    module: { exports: {} },
    setTimeout, BigInt, Math, JSON, Date,
  });
  try { vm.runInContext(kod, baglam, { filename: f }); } catch (e) { yaz("ÇÖKTÜ: " + e.message); }
  const son = cikti.trim().split("\n").slice(-1)[0];
  const kaldi = cikisHata || /KALAN [1-9]|[1-9]\d* kaldı|KALDI|ÇÖKTÜ/.test(cikti) || /^(\d+) \/ (\d+)$/.test(son) && son.split(" / ")[0] !== son.split(" / ")[1];
  if (kaldi) kirmizi++;
  console.log((kaldi ? "KIRMIZI " : "yeşil   ") + f.padEnd(24) + son);
}
console.log(kirmizi ? `\n${kirmizi} dosya kırmızı` : "\nHepsi yeşil");
process.exit(kirmizi ? 1 : 0);
