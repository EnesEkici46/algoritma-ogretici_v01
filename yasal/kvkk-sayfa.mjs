// yasal/kvkk-taslak.md → dist/kvkk.html (yayin.mjs çağırır). Elle kopyalama yok: sayfa taslağın
// "Ziyaretçinin okuyacağı metin" bölümünden üretilir; "> Dayanak" satırları ayıklanır.
// [[…]] işaretleri yalnız aşağıdaki DEGIS listesindeki açık karşılıklarla değişir; listede olmayan bir işaret
// kalırsa yayın DURUR (yeni bir boşluk sessizce siteye çıkmasın).
import { readFileSync, writeFileSync } from "node:fs";

// 2026-11-20: e-posta (karar 1) ve TASLAK kararı (5) verilmeden yayınla; "taslak, uzman kontrolünde" notu kalsın.
const DEGIS = [
  [/- \*\*İletişim:\*\* \[\[BOŞLUK: iletişim e-postası[^\]]*\]\]/, "- **İletişim:** ekicitech404@gmail.com"],
  [/\[\[UZMAN: KVKK md\. 5\/2-c[^\]]*\]\]/, "sözleşmenin kurulması ve ifası (KVKK md. 5/2-c)"],
  [/Başvurunu yukarıdaki e-postaya yazabilirsin;/, "Başvurunu ekicitech404@gmail.com adresine yazabilirsin; başvurunu"],
];
const UZMAN_SIL = /,?\s*\[\[UZMAN(?: \+ KARAR)?:[^\]]*\]\]/g; // uzman notları siteye girmez

const md = readFileSync(new URL("./kvkk-taslak.md", import.meta.url), "utf8").replace(/\r/g, "");
const bas = md.indexOf("## Ziyaretçinin okuyacağı metin");
const son = md.indexOf("\n## Kararlar");
if (bas < 0 || son < 0) throw new Error("kvkk: bölüm başlıkları bulunamadı");
let metin = md.slice(bas, son).split("\n").slice(1).join("\n");
for (const [desen, yeni] of DEGIS) {
  if (!desen.test(metin)) throw new Error("kvkk: beklenen işaret bulunamadı: " + desen);
  metin = metin.replace(desen, yeni);
}
metin = metin.replace(UZMAN_SIL, "").replace(/^-\s*$/gm, ""); // yalnız uzman notundan oluşan madde boş kalmasın
const kalan = metin.match(/\[\[[^\]]*\]\]/g);
if (kalan) throw new Error("kvkk: çözülmemiş işaret var, yayın durdu: " + kalan.join(" | "));

const kac = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const satirIci = (s) => kac(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>");
const html = [];
let liste = false, tablo = null, para = [];
const kapat = () => {
  if (para.length) html.push("<p>" + satirIci(para.join(" ")) + "</p>"), (para = []);
  if (liste) html.push("</ul>"), (liste = false);
  if (tablo) {
    const [b, ...g] = tablo;
    html.push("<table><thead><tr>" + b.map((h) => "<th>" + satirIci(h) + "</th>").join("") + "</tr></thead><tbody>" +
      g.map((r) => "<tr>" + r.map((h) => "<td>" + satirIci(h) + "</td>").join("") + "</tr>").join("") + "</tbody></table>");
    tablo = null;
  }
};
let alinti = false;
for (const s of metin.split("\n")) {
  if (s.startsWith(">")) { kapat(); alinti = true; continue; } // Dayanak satırları ve devamı
  if (alinti && s.trim() === "") { alinti = false; continue; }
  if (alinti) continue;
  if (s.startsWith("### ")) { kapat(); html.push("<h2>" + satirIci(s.slice(4)) + "</h2>"); continue; }
  if (/^\|/.test(s)) {
    if (para.length || liste) kapat();
    if (/^\|[\s|:-]+\|$/.test(s)) continue;
    (tablo ||= []).push(s.slice(1, -1).split("|").map((h) => h.trim()));
    continue;
  }
  if (s.startsWith("- ")) { if (para.length || tablo) kapat(); if (!liste) html.push("<ul>"), (liste = true); html.push("<li>" + satirIci(s.slice(2)) + "</li>"); continue; }
  if (/^\s{2,}\S/.test(s) && liste) { html[html.length - 1] = html[html.length - 1].replace(/<\/li>$/, " " + satirIci(s.trim()) + "</li>"); continue; }
  if (s.trim() === "" || s.trim() === "---") { kapat(); continue; }
  if (liste || tablo) kapat();
  para.push(s.trim());
}
kapat();

const surum = (md.match(/taslak v(\d+) \((\d{4}-\d{2}-\d{2})/) || [, "?", ""]);
const sayfa = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Aydınlatma metni · Algoritma Atölyesi</title><meta name="robots" content="noindex">
<style>:root{color-scheme:light dark;--z:#fbfaf7;--y:#1f2328;--i:#5b6470;--c:#e3e0d8;--v:#fff4d6;--vk:#7a5a00}
@media(prefers-color-scheme:dark){:root{--z:#16181c;--y:#e8e6e1;--i:#a3a9b2;--c:#2c3036;--v:#3a3115;--vk:#f0cf72}}
body{margin:0;background:var(--z);color:var(--y);font:16px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:720px;margin:0 auto;padding:32px 16px 64px}h1{font-size:1.6rem;margin:0 0 4px}h2{font-size:1.15rem;margin:2rem 0 .5rem}
.not{background:var(--v);color:var(--vk);border-radius:8px;padding:10px 14px;font-size:.92rem;margin:16px 0 8px}.t{color:var(--i);font-size:.9rem}
table{border-collapse:collapse;width:100%;font-size:.93rem;margin:.5rem 0}th,td{border:1px solid var(--c);padding:6px 8px;text-align:left;vertical-align:top}
code{font-size:.9em}a{color:inherit}ul{padding-left:1.2rem}</style></head><body><main>
<p class="t"><a href="./">← Algoritma Atölyesi</a></p>
<h1>Kişisel verilerin işlenmesi hakkında aydınlatma metni</h1>
<p class="t">Son güncelleme: ${surum[2]}</p>
<div class="not"><strong>Taslak, uzman kontrolünde.</strong> Bu metin bir hukukçu tarafından henüz gözden geçirilmedi; değişebilir.</div>
${html.join("\n")}
</main></body></html>`;
writeFileSync("dist/kvkk.html", sayfa);
console.log("kvkk.html hazır (" + sayfa.length + " bayt)");
