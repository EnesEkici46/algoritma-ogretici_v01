// İçeriğe tek giriş: ekranlar DERS/SINAV_Y dizilerine doğrudan değil, buradan kimlikle ulaşır.
import { DERS, SINAV_Y } from "./dersler.js";
import { QZ as ESKI_QZ } from "./sorular.js";
import { KONULAR as ESKI_KONULAR, PROGRAMLAR, QZ_KONU as ESKI_QZ_KONU } from "./konular.js";
import { EK_KONULAR, EK_PROGRAMLAR, EK_QZ, EK_QZ_KONU } from "./ek.js";
import { ANLATIM } from "./anlatim.js";

const KAYNAK = { DERS, SINAV_Y };

// p: kimlik satırı + içerik (g) birlikte
const TUM = [...PROGRAMLAR.map((p) => ({ ...p, g: KAYNAK[p.kaynak][p.sira] })), ...EK_PROGRAMLAR].map((p) => ({ ...p, g: { ...p.g, ...ANLATIM[p.id] } }));
const KONULAR = [...ESKI_KONULAR, ...EK_KONULAR];
const QZ_KONU = [...ESKI_QZ_KONU, ...EK_QZ_KONU];
const COKTAN_SECMELI = [...ESKI_QZ, ...EK_QZ].map((q, i) => ({ i, q }))
  .filter(({ q }) => !/akış\s+(?:diyagram|şema)/iu.test(q[0]));
const QZ = COKTAN_SECMELI.map(({ q }) => q);
const KIMLIKLE = new Map(TUM.map((p) => [p.id, p]));

export { KONULAR, QZ };
export const programBul = (id) => KIMLIKLE.get(id) || null;
export const konuBul = (id) => KONULAR.find((k) => k.id === id) || null;

// Konu sayfasındaki program kartları (yalnız "ders" türü), içerik sırasıyla.
export const konuProgramlari = (konuId) => TUM.filter((p) => p.konu === konuId && p.tur === "ders");
// Konunun Sınav adımındaki kod soruları (çıkmış + zor) ve mini sınav soruları.
export const konuKodSorulari = (konuId) => TUM.filter((p) => p.konu === konuId && p.tur !== "ders");
export const konuQz = (konuId) => COKTAN_SECMELI.filter(({ i }) => QZ_KONU[i] === konuId);

export const dersProgramlari = () => TUM.filter((p) => p.tur === "ders");
export const kodSorulari = () => TUM.filter((p) => p.tur !== "ders");
export const ADIMLAR = [
  { id: "anlat", ad: "Anlat" },
  { id: "yaz", ad: "Yaz" },
];
