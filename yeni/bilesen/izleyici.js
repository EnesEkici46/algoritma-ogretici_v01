// Adım adım izleme: kod üstünde çalışan satır, ileri/geri + kaydırıcı + ok tuşları, bellek kutuları, çıktı.
// Tahmin et ve Serbest deneme ortak kullanır. İz CMini yorumlayıcısından gelir.
import { kodHtml } from "./kod.js";
import { esc } from "../cekirdek/ciz.js";
import { bellekHtml } from "./bellek.js";
import { izle } from "../motor/calistir.js";
import { ikon } from "../ikon/ikonlar.js";

export const kontrolHtml = () => `<div class="izle-kontrol" role="toolbar" aria-label="Adım kontrolleri" hidden>
  <button class="ed-tus iz-geri" type="button" aria-label="Önceki adım" title="Önceki adım (←)">${ikon("geri")}</button>
  <button class="ed-tus ana iz-ileri" type="button" aria-label="Sonraki adım" title="Sonraki adım (→)">${ikon("ok")}</button>
  <input type="range" class="iz-kay" min="0" value="0" aria-label="Adım">
  <span class="ed-bilgi iz-durum"></span>
  <button class="ed-tus yazili iz-ustunden" type="button" title="Fonksiyona girmeden sonraki satır (F6)" hidden>Üstünden geç</button>
  <button class="ed-tus yazili iz-icine" type="button" title="Çağrılan fonksiyonun içine gir (F7)" hidden>İçine gir</button>
</div>`;
export const panelHtml = () => `<div class="iz-panel" hidden>
  <div class="kart iz-cagri" hidden><div class="kb"><h2>Çağrılar</h2></div><ol class="iz-yigin"></ol></div>
  <div class="kart"><div class="kb"><h2>Bellek</h2><small class="iz-satir"></small></div><div class="bellek iz-bellek"></div>
    <div class="iz-secenek"><button type="button" class="baglanti iz-adres" aria-pressed="false">Adresleri göster</button></div></div>
  <div class="kart editor-kart konsol-kart"><div class="konsol-ust"><span class="konsol-sekme" aria-current="true">TERMİNAL</span></div><div class="terminal"><pre class="cikti iz-cikti"></pre></div></div>
</div>`;

// kok: kontrolHtml ve panelHtml'i içeren kap · kodKap: kodun çizileceği eleman
export function izleyiciKur(kok, kodKap) {
  const q = (s) => kok.querySelector(s);
  const kontrol = q(".izle-kontrol"), panel = q(".iz-panel"), kay = q(".iz-kay"), geri = q(".iz-geri"), ileri = q(".iz-ileri");
  const ustunden = q(".iz-ustunden"), icine = q(".iz-icine"), adresDugme = q(".iz-adres");
  let iz = null, kod = "", n = 0, adresli = false;
  const derinlik = (i) => iz.adimlar[i].yigin.length;
  // üstünden geç: aynı ya da daha dıştaki fonksiyonda kalan ilk adım; yoksa son adım
  const ustundenHedef = () => { for (let i = n + 1; i < iz.adimlar.length; i++) if (derinlik(i) <= derinlik(n)) return i; return iz.adimlar.length - 1; };
  const goster = () => {
    const a = iz.adimlar[n], son = n === iz.adimlar.length - 1;
    kodKap.innerHTML = kodHtml(kod, a.satir);
    kodKap.querySelector(".isik")?.scrollIntoView({ block: "nearest" });
    q(".iz-bellek").innerHTML = bellekHtml(a.degiskenler, a.degisen, adresli ? a.adresler : null);
    q(".iz-yigin").innerHTML = a.yigin.map((c) => `<li><code>${esc(c)}</code></li>`).join("");
    ustunden.disabled = icine.disabled = son;
    q(".iz-cikti").textContent = a.cikti + (iz.hata && son ? "\n" + iz.hata.mesaj : "");
    q(".iz-satir").textContent = `${a.satir}. satır`;
    q(".iz-durum").textContent = `${n + 1} / ${iz.adimlar.length}`;
    kay.max = iz.adimlar.length - 1;
    kay.value = n;
    geri.disabled = n === 0;
    ileri.disabled = son;
  };
  const git = (d) => { if (!iz) return; n = Math.min(Math.max(0, n + d), iz.adimlar.length - 1); goster(); };
  geri.onclick = () => git(-1);
  ileri.onclick = () => git(1);
  kay.oninput = () => { n = +kay.value; goster(); };
  icine.onclick = () => git(1);
  ustunden.onclick = () => { if (!iz) return; n = ustundenHedef(); goster(); };
  adresDugme.onclick = () => { adresli = !adresli; adresDugme.textContent = adresli ? "Adresleri gizle" : "Adresleri göster"; adresDugme.setAttribute("aria-pressed", String(adresli)); if (iz) goster(); };
  const tus = (e) => {
    const a = document.activeElement;
    if (!iz || (/INPUT|TEXTAREA/.test(a?.tagName) && a.type !== "range")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); git(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); git(-1); }
    else if (e.key === "F6" && !ustunden.hidden) { e.preventDefault(); if (!ustunden.disabled) ustunden.onclick(); }
    else if (e.key === "F7" && !icine.hidden) { e.preventDefault(); git(1); }
  };
  addEventListener("keydown", tus);
  return {
    // → null (açıldı) ya da hata iletisi (tek adım bile çıkmadıysa)
    ac(yeniKod, gir) {
      const r = izle(yeniKod, gir);
      if (!r.adimlar.length) return r.hata ? (r.hata.satir ? r.hata.satir + ". satır: " : "") + r.hata.mesaj : "İzlenecek adım yok.";
      iz = r; kod = yeniKod; n = 0;
      kontrol.hidden = false;
      panel.hidden = false;
      // çağrı düğmeleri ve listesi yalnız programda main dışında fonksiyon çağrılıyorsa
      const cagrili = r.adimlar.some((a) => a.yigin.length > 1);
      ustunden.hidden = icine.hidden = q(".iz-cagri").hidden = !cagrili;
      goster();
      return null;
    },
    kapat() { iz = null; kontrol.hidden = true; panel.hidden = true; },
    birak() { removeEventListener("keydown", tus); },
  };
}
