// Oturum ve sürüm bekçisi: eski sitedeki (index.html 8105-8116) davranışın aynısı.
// - /api/oturum 401 dönerse (numara izin listesinden çıkarıldı / oturum düştü) giriş sayfasına gider.
// - Sunucudaki sürüm sayfanınkinden farklıysa "Site güncellendi, yenile" şeridi çıkar.
// Yerel önizlemede sürüm "__SURUM__" kalır; bekçi hiç çalışmaz (yerel sunucuda /api yok).
import { kayitBekliyor, calismalariSil, temizlendi, kaydiDurdur } from "./durum.js";
const ONEK = location.pathname.indexOf("/algoritma/") === 0 ? "/algoritma" : "";
const SURUM = document.querySelector('meta[name="surum"]')?.content || "__SURUM__";
let uyarildi = false;

function guncelleUyar() {
  if (uyarildi) return;
  uyarildi = true;
  if (document.hidden && !kayitBekliyor() && !document.querySelector(".sinav")) { location.reload(); return; }
  const d = document.createElement("div");
  d.className = "uyari-serit";
  d.setAttribute("role", "status");
  d.innerHTML = '<span>Site güncellendi. Yeni hâlini görmek için yenile.</span> <button type="button" class="baglanti">Yenile</button>';
  d.querySelector("button").onclick = () => location.reload();
  document.body.append(d);
}

let denetleniyor = false;
function kontrol() {
  if (denetleniyor) return;
  denetleniyor = true;
  const iptal = new AbortController();
  const zaman = setTimeout(() => iptal.abort(), 15000);
  const aktif = document.hidden ? "" : "&aktif=1";
  fetch(ONEK + "/api/oturum?v=" + encodeURIComponent(SURUM) + aktif, { credentials: "same-origin", cache: "no-store", signal: iptal.signal })
    .then((r) => {
      if (r.status === 401) { location.replace(ONEK + "/giris?cikis=1"); return null; }
      return r.ok ? r.json() : null;
    })
    .then((j) => { if (j && j.surum && SURUM.indexOf("__") !== 0 && j.surum !== SURUM) guncelleUyar(); })
    .catch(() => {})
    .finally(() => { clearTimeout(zaman); denetleniyor = false; });
}

export function bekciBaslat() {
  const temizligiKontrolEt = () => {
    if (!temizlendi()) return;
    kaydiDurdur();
    location.replace(ONEK + "/giris?cikti=1");
  };
  addEventListener("storage", temizligiKontrolEt);
  addEventListener("pageshow", temizligiKontrolEt);
  if (SURUM.indexOf("__") === 0) return; // yerel önizleme: yayın paketi değil, /api yok
  kontrol();
  setInterval(kontrol, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kontrol(); });
  addEventListener("focus", kontrol);
  addEventListener("online", kontrol);
  addEventListener("pageshow", e => { if (e.persisted) kontrol(); });
}

export function numaraSonu() {
  try { return (localStorage.getItem("okul-no") || "").slice(-3); } catch { return ""; }
}

export function cikisYap() {
  const d = document.createElement("dialog");
  d.className = "cikis-onay";
  d.setAttribute("aria-labelledby", "cikis-baslik");
  d.innerHTML = `<h2 id="cikis-baslik">Çıkış yapılsın mı?</h2>
    <p>Bu tarayıcıyı kullanan başkaları çalışmalarını görebilir.</p>
    <label><input type="checkbox"> Eski sürüm dahil bu tarayıcıdaki tüm kodları, şemaları ve ilerlemeyi kalıcı olarak sil.</label>
    <p role="alert"></p>
    <footer><button autofocus>Vazgeç</button><button>Çıkış yap</button></footer>`;
  const [iptal, onay] = d.querySelectorAll("button");
  const sil = d.querySelector("input");
  const hata = d.querySelector('[role="alert"]');
  if (kayitBekliyor()) hata.textContent = "Kaydedilmemiş değişikliklerin var. Çıkarsan kaybolacak.";
  d.onclose = () => d.remove();
  d.oncancel = e => { if (onay.disabled) e.preventDefault(); };
  iptal.onclick = () => d.close();
  onay.onclick = async () => {
    iptal.disabled = onay.disabled = sil.disabled = true;
    try {
      const r = await fetch(ONEK + "/cikis", {
        method: "POST", credentials: "same-origin", cache: "no-store", headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
      });
      if (r.status !== 204 || r.redirected) throw new Error();
    } catch {
      hata.textContent = "Çıkış doğrulanamadı. Bağlantını kontrol edip tekrar dene.";
      iptal.disabled = onay.disabled = sil.disabled = false;
      return;
    }
    try {
      localStorage.removeItem("okul-no");
      localStorage.removeItem("okul-bolum");
      if (sil.checked) calismalariSil();
    } catch {
      alert("Oturum kapandı ancak yerel veriler temizlenemedi. Ortak cihazda tarayıcının site verilerini temizle.");
    }
    try { sessionStorage.removeItem("gonderildi"); } catch {}
    kaydiDurdur();
    location.replace(ONEK + "/giris?cikti=1");
  };
  document.body.append(d);
  d.showModal();
}
