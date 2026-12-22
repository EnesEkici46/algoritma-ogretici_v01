// Gerçek C derleyicisi (clang wasm, cc/cc-worker.js) köprüsü. Eski index.html 8074-8102'deki GercekC'nin
// aynı davranışlı ES modülü hâli; ekrana (DOM'a) dokunmaz. İlerleme yazıları onIlerle ile dışarı verilir.
// İşçi protokolü: {tip:"hazirla"|"derle"|"calistir"} → {tip:"hazir"|"derlendi"|"calisti"|"ilerleme"|"hata"}.
import { hataBildir } from "../cekirdek/hata-bildir.js";

const ISCI_URL = () => {
  const url = new URL("cc/cc-worker.js", document.baseURI);
  url.searchParams.set("v", document.querySelector?.('meta[name="surum"]')?.content || "2");
  return url.href;
};

let W = null, hazirP = null, bekleyen = null, bosZaman = 0;
let derlenen = null;
export const GercekC = {
  son: "",
  onIlerle: null,
  desteklenir: typeof Worker !== "undefined" && typeof WebAssembly !== "undefined" && location.protocol.indexOf("http") === 0,
};

// Telefon / az bellekli cihaz: 63 MB'lık derleyici açılışta yüklenmez ve 60 sn boşta kalırsa bellekten atılır (eski davranış).
const dar = () => !matchMedia("(min-width:900px) and (pointer:fine)").matches || (navigator.deviceMemory && navigator.deviceMemory < 4);

function ac() {
  if (W) return W;
  const isci = W = new Worker(ISCI_URL(), { type: "module" });
  W.onmessage = (e) => {
    if (isci !== W) return;
    const m = e.data;
    if (m.tip === "ilerleme") { GercekC.son = m.s; GercekC.onIlerle?.(m.s); return; }
    const b = bekleyen;
    if (!b) return;
    bekleyen = null;
    clearTimeout(b.z);
    if (m.tip === "derlendi") derlenen = m.ok ? b.kod : null;
    if (m.tip === "hata") {
      hataBildir(b.hataKodu);
      b.rj(new Error(m.mesaj));
    } else b.rs(m);
  };
  W.onerror = () => {
    if (isci !== W) return;
    hataBildir("c-baslat");
    const b = bekleyen;
    bekleyen = null;
    if (b) { clearTimeout(b.z); b.rj(new Error("derleyici başlatılamadı")); }
    W = null; hazirP = null;
  };
  return W;
}

function yoket(bosta = false) {
  if (!bosta) derlenen = null;
  clearTimeout(bosZaman);
  if (W) { W.terminate(); W = null; }
  hazirP = null;
  const b = bekleyen;
  bekleyen = null;
  if (b) { clearTimeout(b.z); b.rj(new Error("DURDURULDU")); }
}

function gonder(msg, sure) {
  // İletilerde istek kimliği yok. Eski işçinin yanıtı yeni sözü çözemez.
  if (bekleyen) yoket();
  clearTimeout(bosZaman);
  const p = new Promise((rs, rj) => {
    const hataKodu = "c-" + msg.tip;
    let w;
    try { w = ac(); } catch (e) { hataBildir("c-baslat"); rj(e); return; }
    const b = { rs, rj, kod: msg.kod, hataKodu };
    if (sure) b.z = setTimeout(() => {
      hataBildir(hataKodu + "-sure");
      bekleyen = null; yoket(); rj(new Error("SURE"));
    }, sure);
    bekleyen = b;
    try { w.postMessage(msg); }
    catch (e) { hataBildir(hataKodu); clearTimeout(b.z); bekleyen = null; yoket(); rj(e); }
  });
  if (dar()) {
    const bit = () => {
      if (!W || bekleyen) return;
      clearTimeout(bosZaman);
      bosZaman = setTimeout(() => { if (!bekleyen) yoket(true); }, 60000);
    };
    p.then(bit, bit);
  }
  return p;
}

GercekC.hazirla = () => {
  if (!hazirP) {
    const istek = gonder({ tip: "hazirla" }, 120000);
    hazirP = istek;
    istek.catch(() => { if (hazirP === istek) yoket(); });
  }
  return hazirP;
};
GercekC.derle = (kod) => GercekC.hazirla().then(() => gonder({ tip: "derle", kod }, 60000));
GercekC.calistir = async (satirlar, yankila = true) => {
  // Terminal bir satır beklerken telefon boşta kalan işçiyi bırakmış olabilir.
  if (!W && derlenen != null) {
    const d = await gonder({ tip: "derle", kod: derlenen }, 60000);
    if (!d.ok) throw new Error(d.cikti);
  }
  return gonder({ tip: "calistir", satirlar, yankila }, 10000);
};
GercekC.dur = yoket;

// Masaüstünde sayfa açıldıktan kısa süre sonra derleyici arka planda hazırlanır (eski davranış).
export function onYukle() {
  const c = navigator.connection;
  if (GercekC.desteklenir && !dar() && !(c && c.saveData)) setTimeout(() => GercekC.hazirla().catch(() => {}), 600);
}
