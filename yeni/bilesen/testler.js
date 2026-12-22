// Test satırları: geçen yeşil; kalan satırda "Beklenen X, senin çıktın Y" (araştırma raporundaki fikir).
import { esc } from "../cekirdek/ciz.js";

const kisalt = (s, n = 160) => { s = String(s ?? "").trim(); return s.length > n ? s.slice(0, n) + "…" : s; };

export function testlerHtml(r) {
  if (!r) return "";
  const satirlar = r.sonuclar.map((s, i) => s.ok
    ? `<div class="test"><span class="kucuk ok">✓</span><span>Test ${i + 1} · girdi <code>${esc(s.gir || "(yok)")}</code></span><code>${esc(kisalt(s.beklenen, 60))}</code></div>`
    : `<div class="test yanlis"><span class="kucuk">✗</span><span>Test ${i + 1} · girdi <code>${esc(s.gir || "(yok)")}</code><br>Beklenen <b>${esc(kisalt(s.beklenen))}</b>${s.hata ? `<br><span class="test-hata">${esc(s.hata)}</span>` : ""}${s.cikti ? `<br>Senin çıktın <b>${esc(kisalt(s.cikti))}</b>` : ""}</span></div>`).join("");
  return `<div class="kb test-baslik"><h2>Testler</h2><small>${r.gecen} / ${r.sonuclar.length} geçti${r.motor === "cmini" ? " · yorumlayıcı" : " · gerçek C"}</small></div>${r.not ? `<p class="ipucu-not">${esc(r.not)}</p>` : ""}${satirlar}`;
}

// derleme hatası: GCHATA parçaları [metin, sınıf]
export const derlemeHtml = (d) => d ? `<pre class="derleme">${d.parcalar.map(([m, c]) => `<span class="${esc(c)}">${esc(m)}</span>`).join("")}</pre>` : "";
