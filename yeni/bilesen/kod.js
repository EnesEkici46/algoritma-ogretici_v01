// Salt okunur C kodu gösterimi: satır numarası, sözdizimi renkleri, vurgulu satır.
// Renk sınıfları maketteki gibi: kk anahtar kelime, ks dizgi, kn sayı, kp önişlemci, kf fonksiyon, ky yorum.
import { esc } from "../cekirdek/ciz.js";

const TURLER = new Set("char const double enum float int long short signed struct union unsigned void volatile static extern register auto typedef".split(" "));
const ANAHTAR = new Set("auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while".split(" "));

export function renklendir(satir) {
  // #include <stdio.h>: yönerge mor/mavi, dosya adı dizgi rengi (VS Code gibi)
  const on = satir.match(/^(\s*#\s*\w+)(.*)$/);
  if (on) return `<span class="kp">${esc(on[1])}</span><span class="ks">${esc(on[2])}</span>`;
  let o = "", i = 0;
  const re = /(\/\/.*$|\/\*.*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?[fFlLuU]?\b)|([A-Za-z_]\w*)(\s*\()?/g;
  let m;
  while ((m = re.exec(satir))) {
    o += esc(satir.slice(i, m.index));
    if (m[1]) o += `<span class="ky">${esc(m[1])}</span>`;
    else if (m[2]) o += `<span class="ks">${esc(m[2])}</span>`;
    else if (m[3]) o += `<span class="kn">${esc(m[3])}</span>`;
    else if (TURLER.has(m[4])) o += `<span class="kt">${esc(m[4])}</span>${esc(m[5] || "")}`;
    else if (ANAHTAR.has(m[4])) o += `<span class="kk">${esc(m[4])}</span>${esc(m[5] || "")}`;
    else if (m[5]) o += `<span class="kf">${esc(m[4])}</span>${esc(m[5])}`;
    else o += esc(m[4]);
    i = re.lastIndex;
  }
  return o + esc(satir.slice(i));
}

// isik: vurgulanacak satır numarası (1'den başlar) ya da null
export const kodHtml = (kod, isik = null) =>
  `<pre class="kod" tabindex="0">${String(kod).replace(/\r/g, "").split("\n").map((s, i) => `<span class="s${i + 1 === isik ? " isik" : ""}" data-s="${i + 1}">${renklendir(s) || " "}</span>`).join("")}</pre>`;
