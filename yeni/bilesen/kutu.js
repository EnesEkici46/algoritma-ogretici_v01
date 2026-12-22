// Kargo bandı sorusunun 2B çizimi: bant, iki sensör, kısa/uzun kutu ve A/B sayaçları.
// Kareler doğrudan örnek girdideki (alt, üst) çiftlerinden çıkar; 0 = engel (ışın kesik), 1 = boş.

export function kutuKareleri(girdi) {
  const s = String(girdi || "").trim().split(/\s+/).map(Number);
  const kareler = [];
  let kutu = false, uzun = false, a = 0, b = 0;
  for (let i = 0; i + 1 < s.length && s[i] !== -1; i += 2) {
    const alt = s[i], ust = s[i + 1];
    let gecen = null; // bu okumada sayılan kutu: "A" | "B"
    if (alt === 0) { kutu = true; if (ust === 0) uzun = true; }
    else if (kutu) {
      gecen = uzun ? "B" : "A";
      if (uzun) b++; else a++;
      kutu = uzun = false;
    }
    kareler.push({ alt, ust, gecen, uzun: gecen ? gecen === "B" : uzun, a, b });
  }
  return kareler;
}

const durumYazisi = (k) => k.gecen ? `Kutu geçti: ${k.gecen === "B" ? "uzun, B" : "kısa, A"} bir arttı.`
  : k.alt === 0 ? (k.uzun ? "Sensörlerde uzun kutu var." : "Sensörde kutu var.") : "Bant boş.";

// Kutu: sensör hizasında (x=130) ya da sayıldıktan sonra sağda (x=262)
function kutuSvg(k) {
  if (k.alt !== 0 && !k.gecen) return "";
  const h = k.uzun ? 92 : 44, x = k.gecen ? 262 : 130;
  return `<g class="kutu-paket${k.gecen ? " gecti" : ""}"><rect x="${x}" y="${150 - h}" width="72" height="${h}" rx="6"/><text x="${x + 36}" y="${150 - h / 2 + 6}">${k.uzun ? "B" : "A"}</text></g>`;
}

const sensorSvg = (y, ad, deger) => `<g class="kutu-sensor ${deger === 0 ? "engel" : "bos"}">
  <line class="isin" x1="60" y1="${y}" x2="248" y2="${y}"/>
  <circle cx="56" cy="${y}" r="7"/><circle cx="252" cy="${y}" r="7"/>
  <text x="42" y="${y + 4}">${ad} ${deger}</text></g>`;

export function kutuKur(kap, program) {
  const kareler = kutuKareleri(program.g.gir);
  if (!kareler.length) return null;
  const son = kareler.length - 1;
  kap.innerHTML = `<div class="kutu-sahne">
    <svg viewBox="0 0 400 180" role="img" aria-label="Kargo bandı çizimi"></svg>
    <div class="kutu-sayac"><span>A (kısa) <b data-a></b></span><span>B (uzun) <b data-b></b></span></div>
    <p class="kutu-durum" aria-live="polite"></p>
    <div class="kutu-kontrol" role="group" aria-label="Adım kontrolleri">
      <button type="button" data-geri aria-label="Önceki okuma">←</button>
      <button type="button" data-ileri aria-label="Sonraki okuma">→</button>
      <input type="range" min="0" max="${son}" value="0" aria-label="Okuma">
      <button type="button" data-oynat>Oynat</button>
    </div>
  </div>`;
  const q = (s) => kap.querySelector(s);
  const svg = q("svg"), durum = q(".kutu-durum"), geri = q("[data-geri]"), ileri = q("[data-ileri]"), oynat = q("[data-oynat]"), kaydir = q("input");
  let i = 0, zaman;
  const goster = (n) => {
    i = Math.min(Math.max(0, n), son);
    const k = kareler[i];
    svg.innerHTML = `<rect class="kutu-bant" x="8" y="150" width="384" height="14" rx="7"/>${kutuSvg(k)}${sensorSvg(128, "alt", k.alt)}${sensorSvg(78, "üst", k.ust)}`;
    q("[data-a]").textContent = k.a;
    q("[data-b]").textContent = k.b;
    durum.textContent = `Okuma ${i + 1} / ${son + 1} · ${durumYazisi(k)}`;
    geri.disabled = i === 0;
    ileri.disabled = i === son;
    kaydir.value = i;
  };
  const durdur = () => { clearInterval(zaman); zaman = undefined; oynat.textContent = "Oynat"; };
  geri.onclick = () => { durdur(); goster(i - 1); };
  ileri.onclick = () => { durdur(); goster(i + 1); };
  kaydir.oninput = () => { durdur(); goster(+kaydir.value); };
  oynat.onclick = () => {
    if (zaman) return durdur();
    if (i === son) goster(0);
    oynat.textContent = "Durdur";
    zaman = setInterval(() => { goster(i + 1); if (i === son) durdur(); }, 600);
  };
  goster(0);
  return { birak: durdur };
}
