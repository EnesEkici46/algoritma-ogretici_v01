// Eski siteden yeni siteye kayıt göçü. Envanter: notlar/envanter.md.
// Kurallar (tasarım belgesi "İlerleme modeli"):
// - Tekrarlanabilir: her açılışta, "tamam" işaretlenene kadar çalışır; yeni anahtar doluysa üzerine YAZMAZ.
// - Eski anahtarları HİÇ silmez (geri dönüşte eski site aynen çalışsın).
// - Kodun varlığı "test geçti" sayılmaz: yalnız kod ve "yaz: yarım" taşınır.
// - Bozuk/boş kayıt atlanır ve rapora yazılır; yazma başarısızsa göç "tamam" sayılmaz.
// depo: localStorage benzeri nesne (testte sahtesi verilir).
import { PROGRAMLAR, SERBEST_ESKI_ANAHTAR, SEMA_ESKI_ANAHTAR } from "../icerik/konular.js";

export const GOC_SURUM = 1;
const ONEK = "aa2:";

export function gocEt(depo) {
  const rapor = { tasinan: 0, atlanan: [], hata: false, zatenTamam: false };
  try { depo ??= globalThis.localStorage; } catch { return { ...rapor, hata: true }; }
  const al = (k) => { try { return depo.getItem(k); } catch { rapor.hata = true; return null; } };
  const koy = (k, v) => { if (rapor.hata) return false; try { depo.setItem(ONEK + k, JSON.stringify(v)); return true; } catch { rapor.hata = true; return false; } };
  const yeniVar = (k) => al(ONEK + k) != null;

  const goc = (() => { try { return JSON.parse(al(ONEK + "goc") || "null"); } catch { return null; } })();
  if (goc && goc.tamam && goc.surum >= GOC_SURUM) { rapor.zatenTamam = true; return rapor; }

  // 1) Program kodları: "yaz-<ad>" → aa2:p:<id>
  for (const p of PROGRAMLAR) {
    const kod = al(p.eskiAnahtar);
    if (kod == null) continue;
    if (!kod.trim()) { rapor.atlanan.push(p.eskiAnahtar + " (boş)"); continue; }
    if (yeniVar("p:" + p.id)) continue; // yeni sitede zaten kayıt var: dokunma
    if (koy("p:" + p.id, { adim: { yaz: "yarim" }, kod, kodSurumu: 1, testGecti: null, eskidenGeldi: true })) rapor.tasinan++;
  }
  // 2) Serbest deneme kodu
  {
    const kod = al(SERBEST_ESKI_ANAHTAR);
    if (kod != null && kod.trim() && !yeniVar("serbest")) { if (koy("serbest", { kod })) rapor.tasinan++; }
  }
  // 3) Akış çiz tuvali: biçim aynı kalır ({dug:[...], ok:[...]})
  {
    const ham = al(SEMA_ESKI_ANAHTAR);
    if (ham != null && !yeniVar("sema")) {
      let j = null;
      try { j = JSON.parse(ham); } catch {}
      if (j && Array.isArray(j.dug) && Array.isArray(j.ok)) { if (koy("sema", j)) rapor.tasinan++; }
      else rapor.atlanan.push(SEMA_ESKI_ANAHTAR + " (bozuk)");
    }
  }
  // 4) Ayarlar: 3B açık/kapalı, yazı boyutu
  {
    const a3d = al("a3d"), yazi = al("ayar-yazi");
    if ((a3d != null || yazi != null) && !yeniVar("ayar")) {
      const ayar = {};
      if (a3d != null) ayar.a3d = a3d !== "0";
      const y = Number(yazi);
      if (yazi != null && Number.isInteger(y) && y >= 0 && y <= 3) ayar.yazi = y;
      if (koy("ayar", ayar)) rapor.tasinan++;
    }
  }
  if (!rapor.hata) koy("goc", { surum: GOC_SURUM, tamam: true, zaman: Date.now(), tasinan: rapor.tasinan, atlanan: rapor.atlanan });
  return rapor;
}
