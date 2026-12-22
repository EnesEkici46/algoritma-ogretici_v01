import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { ACIK_ORNEKLER } from "../acik-ornekler.js";

// Üretilmiş paket için: AA_PAKET değişkeniyle dizini seç, ardından bu testi çalıştır.
test("yeni paket güncel, giriş betikleri izinli ve derleyici özetleri doğru", {
  skip: process.env.AA_PAKET ? false : "Paket denetimi için AA_PAKET dizini gerekli",
}, () => {
  const dosya = yol => readFileSync(join(process.env.AA_PAKET, yol));
  const ozet = veri => createHash("sha256").update(veri);
  const surum = dosya("surum.txt").toString().trim();
  assert.match(surum, /^[a-z0-9]+$/);
  const kok = "v/" + surum;
  const sayfa = dosya("index.html").toString();
  assert.ok(sayfa.includes('src="' + kok + '/uygulama.js"'));
  assert.ok(!sayfa.includes("__SURUM__"));
  const kaynaklar = readdirSync("yeni", { recursive: true })
    .map(y => y.replaceAll("\\", "/"))
    .filter(y => y.endsWith(".js") && !y.startsWith("araclar/") && !y.split("/").includes("test"));
  const paket = readdirSync(join(process.env.AA_PAKET, kok), { recursive: true, withFileTypes: true });
  assert.equal(paket.filter(d => !d.isDirectory()).length, kaynaklar.length);
  for (const y of kaynaklar) assert.ok(dosya(kok + "/" + y).equals(readFileSync(join("yeni", y))), y);
  const betikler = dosya("_headers").toString().match(/script-src ([^;]+)/)[1];
  assert.ok(!betikler.includes("'unsafe-inline'"));
  assert.ok(betikler.includes("'wasm-unsafe-eval'"));
  const giris = dosya("giris.html").toString();
  assert.match(giris, /<h1 data-numarasiz>Algoritma Atölyesi<\/h1>/);
  assert.match(giris, /<h2 id="giris-basligi">Atölyeye nasıl girilir\?<\/h2>\s*<p>Üye olmadan girilebilir\.<\/p>/);
  assert.doesNotMatch(giris, /giris-ornek/);
  const gorsel = "https://ekici.tech/algoritma/atolye-c-programlama.jpg";
  assert.ok(giris.includes(`property="og:image" content="${gorsel}"`));
  const veri = giris.match(/<script type="application\/ld\+json" data-numarasiz>([\s\S]*?)<\/script>/);
  const girisVerisi = JSON.parse(veri[1]);
  assert.equal(girisVerisi.primaryImageOfPage, gorsel);
  const koleksiyonYolu = "ornekler/c-cikti-tahmin-sorulari";
  assert.equal(girisVerisi.hasPart.url, `https://ekici.tech/algoritma/${koleksiyonYolu}`);
  assert.ok(giris.includes(`href="${koleksiyonYolu}"`));
  const koleksiyon = dosya(`${koleksiyonYolu}.html`).toString();
  const koleksiyonVerisi = JSON.parse(koleksiyon.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(koleksiyonVerisi.url, girisVerisi.hasPart.url);
  assert.equal(koleksiyonVerisi.isPartOf.url, girisVerisi.url);
  assert.ok(dosya("atolye-c-programlama.jpg").equals(readFileSync("atolye-paylasim.jpg")));
  assert.ok(dosya("google-g.png").equals(readFileSync("google-g.png")));
  const ornekler = ACIK_ORNEKLER.map((yol) => {
    const ornek = dosya(yol.slice(1) + ".html").toString();
    assert.ok(ornek.includes(`rel="canonical" href="https://ekici.tech/algoritma${yol}"`), yol);
    assert.match(ornek, /<pre><code>#include/);
    return ornek;
  });
  for (const belge of [giris, sayfa, ...ornekler]) {
    assert.ok(belge.includes("--atolye-zemin: #f2f2f7;"));
    assert.doesNotMatch(belge, /<link rel="stylesheet"|tema-ilk\.js/);
    const kodlar = [...belge.replace(/\r\n?/g, "\n").matchAll(/<script>([\s\S]*?)<\/script>/gi)];
    assert.ok(kodlar.length > 0);
    for (const [, kod] of kodlar) assert.ok(betikler.includes("'sha256-" + ozet(kod).digest("base64") + "'"));
  }
  for (const [ad, beklenen] of Object.entries(JSON.parse(readFileSync("cc-hash.json")))) {
    assert.equal(ozet(dosya("cc/" + ad)).digest("hex"), beklenen, ad);
  }
});
