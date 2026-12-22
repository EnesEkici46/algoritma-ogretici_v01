// Tarihler sayfanın içeriği, bağlantıları veya yapılandırılmış verisi değişince güncellenir.
export const ACIK_SAYFA_TARIHLERI = {
  "/": "2026-12-18T18:45:51Z",
  "/ornekler/c-cikti-tahmin-sorulari": "2026-12-18T18:45:51Z",
  "/ornekler/c-for-dongusu": "2026-12-18T15:23:30Z",
  "/ornekler/c-printf-cikti-tahmini": "2026-12-18T15:23:30Z",
};

export const ACIK_ORNEKLER = Object.keys(ACIK_SAYFA_TARIHLERI).filter(yol => yol !== "/");
