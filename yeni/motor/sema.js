// Şema ↔ kod çevirisi için ince kapı (AkisCevir, cmini/akiscevir.js'in modül kopyası). DOM'a dokunmaz.
// semaya(kod) → {ok:true, sema, uyarilar} | {ok:false, mesaj}   (sema: AkisCevir'in {dug, ok, ...} biçimi; akis-tuval2 ile aynı)
// koda(sema)  → {ok:true, kod, uyarilar} | {ok:false, mesaj}
import CMini from "./cmini.js";
import AkisCevir from "./akiscevir.js";

export function semaya(kod) {
  try { const r = AkisCevir.koddanDiyagram(kod, CMini); return { ok: true, sema: r.D, uyarilar: r.uyarilar || [] }; }
  catch (e) { return { ok: false, mesaj: (e.satir ? e.satir + ". satır: " : "") + (e.mesaj || e.message || "Bu yapı şemaya çevrilemiyor.") }; }
}
export function koda(sema) {
  try { const r = AkisCevir.diyagramdanKod(sema); return { ok: true, ...r }; }
  catch (e) { return { ok: false, mesaj: e.mesaj || e.message || "Şema koda çevrilemedi." }; }
}
