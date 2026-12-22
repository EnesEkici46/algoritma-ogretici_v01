// İlerleme kaydı: yalnız öğrencinin tarayıcısında (localStorage), sunucuya gitmez.
// Küçük anahtarlar (iki sekme birbirini ezmesin diye tek büyük nesne yok):
//   aa2:p:<programId>   {adim:{anlat,tahmin,izle,yaz,test}, kod, kodSurumu, testGecti:{kodSurumu,zaman}}
//   aa2:sinav:<konu>    {enIyi, son}       aa2:sema   aa2:serbest   aa2:son {yol,zaman}   aa2:goc   aa2:tema
import { bildir } from "./ciz.js";
import { PROGRAMLAR, SERBEST_ESKI_ANAHTAR, SEMA_ESKI_ANAHTAR } from "../icerik/konular.js";

const ONEK = "aa2:";
// Kota hatasında taslak sayfa içinde rota değişse de erişilebilir kalır.
const bekleyen = new Map();
export const kayitBekliyor = () => bekleyen.size > 0;
function ayrilma(e) { e.preventDefault(); e.returnValue = true; }

// Önceki sekmelerin pagehide ve gecikmiş kayıtları temizlenen veriyi geri getirmesin.
const TEMIZLIK = ONEK + "temizlik";
function sonTemizlik() {
  try { return localStorage.getItem(TEMIZLIK); } catch { return null; }
}
const acilista = sonTemizlik();
export const temizlendi = () => sonTemizlik() !== acilista;
export function kaydiDurdur() {
  bekleyen.clear();
  removeEventListener("beforeunload", ayrilma);
}
export function calismalariSil() {
  // Eski kopyalar kalırsa kayıt göçü tekrar çalıştığında geri gelebilir.
  const anahtarlar = new Set([SERBEST_ESKI_ANAHTAR, SEMA_ESKI_ANAHTAR, ...PROGRAMLAR.map(p => p.eskiAnahtar)]);
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k?.startsWith(ONEK) && !["aa2:tema", "aa2:ayar", TEMIZLIK].includes(k)) anahtarlar.add(k);
  }
  for (const k of anahtarlar) localStorage.removeItem(k);
  localStorage.setItem(TEMIZLIK, crypto.randomUUID());
  kaydiDurdur();
}

export function oku(anahtar, varsayilan = null) {
  try {
    const v = bekleyen.get(anahtar) ?? localStorage.getItem(ONEK + anahtar);
    if (v == null) return varsayilan;
    const kayit = JSON.parse(v);
    if (anahtar === "sayac" && (!Array.isArray(kayit) || !kayit.every(x => typeof x === "string"))) return varsayilan;
    if (/^(p:|cikmis:|serbest$)/.test(anahtar)) {
      if (!kayit || typeof kayit !== "object" || Array.isArray(kayit)) return varsayilan;
      if (typeof kayit.kod !== "string") delete kayit.kod;
    }
    return kayit;
  } catch { return varsayilan; }
}

// Yazma başarısızsa (kota dolu, gizli pencere) öğrenciye söylenir; false döner.
export function yaz(anahtar, deger) {
  if (temizlendi()) return false;
  let veri;
  try {
    veri = JSON.stringify(deger);
    localStorage.setItem(ONEK + anahtar, veri);
    if (bekleyen.delete(anahtar) && !bekleyen.size) removeEventListener("beforeunload", ayrilma);
    return true;
  } catch {
    if (veri && /^(p:|cikmis:|serbest$|sema$)/.test(anahtar)) {
      if (!bekleyen.size) addEventListener("beforeunload", ayrilma);
      bekleyen.set(anahtar, veri);
    }
    bildir("Kaydedilemedi: tarayıcı depolaması dolu ya da kapalı. Kodun bu sayfada duruyor ama yenilersen kaybolabilir.");
    return false;
  }
}

const BOS = () => ({ adim: {}, kod: null, kodSurumu: 0, testGecti: null });
export function program(id) {
  const p = { ...BOS(), ...oku("p:" + id, {}) };
  if (!p.adim || typeof p.adim !== "object" || Array.isArray(p.adim)) p.adim = {};
  if (!Number.isSafeInteger(p.kodSurumu) || p.kodSurumu < 0) p.kodSurumu = 0;
  if (!Number.isSafeInteger(p.testGecti?.kodSurumu)) p.testGecti = null;
  return p;
}
export function programGuncelle(id, f) {
  const p = program(id);
  f(p);
  return yaz("p:" + id, p);
}
export const bittiMi = (id) => !!program(id).testGecti;

export const sonYerYaz = (yol) => yaz("son", { yol, zaman: Date.now() });
export const sonYer = () => oku("son");

// Başka sekmede değişen anahtar için dinleyici: f(anahtarOneksiz)
export function baskaSekme(f) {
  const d = (e) => { if (e.key?.startsWith(ONEK)) f(e.key.slice(ONEK.length)); };
  addEventListener("storage", d);
  return () => removeEventListener("storage", d);
}
