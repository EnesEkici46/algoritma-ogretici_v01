// Algoritma Atölyesi sunucusu (Cloudflare Worker + D1).
//   GET  /giris                giriş sayfası (okul numarası)
//   POST /api/giris            numara kontrolü: izin listesindeyse oturum çerezi verir ve girişi kaydeder
//   GET  /yonetim              Google hesabı ve uzun parola ile yönetici girişi
//   /api/yonetim/*             panel verisi ve ayarlar (yönetici oturumu gerekli)
// Kısıtlama AÇIKKEN (ayar "kisitla"): site dosyaları (index.html, cc/...) yalnız izin listesindeki numaranın
// imzalı oturum çerezi varsa verilir; yoksa giriş sayfası gelir. Numara listeden çıkarılırsa çerez de geçersiz olur.
// Çerez imzası için CEREZ_SIRRI, eski kurulumlarda YONETICI_ANAHTAR kullanılır.
// Saklanan veri: okul numarası + bölüm adı + giriş zamanları + reddedilen denemeler. IP, cihaz bilgisi, ad saklanmaz.
import { yonetimAyari, yonetimGiris, yonetimOturumu, yonetimTablolari, yonetimTemizlik } from "./yonetim-kimlik.js";
import { ACIK_ORNEKLER, ACIK_SAYFA_TARIHLERI } from "./acik-ornekler.js";
import { hataBildirimi, hataRaporu, hataSay, hataTablosu, hataTemizle } from "./hata-raporu.js";

const NUMARA = /^[0-9]{9}$/;
const BOLUM = /^[\p{L}\p{N} .,'()\/&-]{2,60}$/u;
const GOVDE_EN = 512;
// ekici.tech/algoritma altında yayın: giriş noktası öneki ayıklar, içerideki yollar "/" köklü kalır.
// workers.dev adresinde önek yoktur, o adres de aynen çalışır. x-onek başlığı dışarıdan gelirse silinir.
const ON = "/algoritma";
const CANLI_SITE = "https://ekici.tech" + ON + "/";
const onekOku = (istek) => (istek.headers.get("x-onek") === ON ? ON : "");
const YONETIM_GOVDE_EN = 200000;
const LISTE_EN = 5000;
const IZIN_EN = 20000;
const OTURUM_GUN = 30;
const ILK_IZINLI = ["900000000"]; // ilk kurulumda listeye konan numara(lar)

const GIZLI = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "strict-transport-security": "max-age=31536000",
};
// Gövde okunmadan önce bildirilen boyuta bakılır; bildirilmemişse akıştan en çok `en` bayt okunur (büyük gövde belleğe alınmaz).
async function sinirliMetin(istek, en) {
  const bildirilen = Number(istek.headers.get("content-length") || "0");
  if (bildirilen > en * 4) return null; // UTF-8'de bir karakter en çok 4 bayt
  if (!istek.body) return "";
  const okuyucu = istek.body.getReader();
  const parcalar = [];
  let toplam = 0;
  for (;;) {
    const { done, value } = await okuyucu.read();
    if (done) break;
    toplam += value.byteLength;
    if (toplam > en * 4) {
      try { await okuyucu.cancel(); } catch {}
      return null;
    }
    parcalar.push(value);
  }
  const hepsi = new Uint8Array(toplam);
  let k = 0;
  for (const p of parcalar) { hepsi.set(p, k); k += p.byteLength; }
  const metin = new TextDecoder().decode(hepsi);
  return metin.length > en ? null : metin;
}
const yanit = (durum, govde, ek = {}) => new Response(JSON.stringify(govde), { status: durum, headers: { ...GIZLI, ...ek } });

// ---------- veri tabanı: tablolar ilk istekte kendiliğinden oluşur ----------
let hazirSoz = null;
function hazir(env) {
  if (!hazirSoz) {
    hazirSoz = (async () => {
      await env.DB.batch([
        env.DB.prepare("CREATE TABLE IF NOT EXISTS ogrenciler (numara TEXT PRIMARY KEY, ilk_giris TEXT NOT NULL, son_giris TEXT NOT NULL, giris_sayisi INTEGER NOT NULL DEFAULT 1, bolum TEXT)"),
        env.DB.prepare("CREATE TABLE IF NOT EXISTS girisler (id INTEGER PRIMARY KEY AUTOINCREMENT, numara TEXT NOT NULL, zaman TEXT NOT NULL)"),
        env.DB.prepare("CREATE INDEX IF NOT EXISTS girisler_zaman ON girisler (zaman)"),
        env.DB.prepare("CREATE TABLE IF NOT EXISTS izinli (numara TEXT PRIMARY KEY, aciklama TEXT, eklendi TEXT NOT NULL)"),
        env.DB.prepare("CREATE TABLE IF NOT EXISTS ayar (anahtar TEXT PRIMARY KEY, deger TEXT NOT NULL)"),
        env.DB.prepare("CREATE TABLE IF NOT EXISTS ziyaretler (kimlik TEXT PRIMARY KEY, ilk_giris TEXT NOT NULL, son_giris TEXT NOT NULL, giris_sayisi INTEGER NOT NULL DEFAULT 1)"),
        env.DB.prepare("CREATE TABLE IF NOT EXISTS redler (id INTEGER PRIMARY KEY AUTOINCREMENT, numara TEXT NOT NULL, bolum TEXT, zaman TEXT NOT NULL)"),
        env.DB.prepare("CREATE INDEX IF NOT EXISTS redler_zaman ON redler (zaman)"),
        env.DB.prepare("CREATE TABLE IF NOT EXISTS sifreler (numara TEXT PRIMARY KEY, tuz TEXT NOT NULL, ozet TEXT NOT NULL, ayarlandi TEXT NOT NULL, hata_say INTEGER NOT NULL DEFAULT 0, hata_zaman TEXT)"),
        env.DB.prepare("CREATE TABLE IF NOT EXISTS sifre_hata (numara TEXT NOT NULL, ip TEXT NOT NULL, say INTEGER NOT NULL, zaman TEXT NOT NULL, PRIMARY KEY (numara, ip))"),
        // numarasız ziyaretçi sayacı: kişi başı kayıt yok, yalnız toplamlar (anonim-kisi, anonim-giris)
        env.DB.prepare("CREATE TABLE IF NOT EXISTS sayac (ad TEXT PRIMARY KEY, deger INTEGER NOT NULL DEFAULT 0)"),
        env.DB.prepare("CREATE TABLE IF NOT EXISTS aktiflik (dilim INTEGER NOT NULL, parca INTEGER NOT NULL, bitler INTEGER NOT NULL, PRIMARY KEY (dilim, parca))"),
      ]);
      // İşaret her zaman veriyle aynı işlemde, en son yazılır. Eşzamanlı ilk
      // isteklerde ikinci batch de kendi işleminde aynı koşulu kontrol eder.
      const eksik = ad => "NOT EXISTS (SELECT 1 FROM ayar WHERE anahtar = '" + ad + "')";
      const tamam = ad => env.DB.prepare("INSERT OR IGNORE INTO ayar (anahtar, deger) VALUES (?1, '1')").bind(ad);
      const ziyaret = "ziyaret-toplama-tasindi";
      const tohum = "tohum", serbest = "numara-istege-bagli";
      const simdi = new Date().toISOString();
      await env.DB.batch([
        env.DB.prepare(`INSERT INTO sayac (ad, deger) SELECT 'anonim-kisi', (SELECT COUNT(*) FROM ziyaretler) WHERE ${eksik(ziyaret)} ON CONFLICT(ad) DO UPDATE SET deger = deger + excluded.deger`),
        env.DB.prepare(`INSERT INTO sayac (ad, deger) SELECT 'anonim-giris', (SELECT COALESCE(SUM(giris_sayisi), 0) FROM ziyaretler) WHERE ${eksik(ziyaret)} ON CONFLICT(ad) DO UPDATE SET deger = deger + excluded.deger`),
        env.DB.prepare(`DELETE FROM ziyaretler WHERE ${eksik(ziyaret)}`),
        tamam(ziyaret),
        env.DB.prepare(`INSERT OR IGNORE INTO ayar (anahtar, deger) SELECT 'kisitla', '1' WHERE ${eksik(tohum)}`),
        ...ILK_IZINLI.map(n => env.DB.prepare(`INSERT OR IGNORE INTO izinli (numara, aciklama, eklendi) SELECT ?1, 'ilk kurulum', ?2 WHERE ${eksik(tohum)}`).bind(n, simdi)),
        tamam(tohum),
        env.DB.prepare(`INSERT INTO ayar (anahtar, deger) SELECT 'kisitla', '0' WHERE ${eksik(serbest)} ON CONFLICT(anahtar) DO UPDATE SET deger = '0'`),
        tamam(serbest),
      ]);
      await yonetimTablolari(env);
      await hataTablosu(env);
    })().catch((e) => {
      hazirSoz = null;
      throw e;
    });
  }
  return hazirSoz;
}
async function kisitliMi(env) {
  const s = await env.DB.prepare("SELECT deger FROM ayar WHERE anahtar = 'kisitla'").first();
  return !s || s.deger === "1"; // ayar yoksa güvenli taraf: kısıtlı
}
async function izinliMi(env, numara) {
  return !!(await env.DB.prepare("SELECT 1 AS x FROM izinli WHERE numara = ?1").bind(numara).first());
}

// ---------- imza / oturum çerezi ----------
const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function imzala(env, metin) {
  // çerez/IP imzası için ayrı sır (CEREZ_SIRRI, en az 32 karakter); yoksa eski yöntem: yönetici anahtarından türet.
  // Böylece yönetici anahtarı değiştirilince oturumlar düşmez, sızan bir çerez sırrı da yönetim panelini açmaz.
  const sir = env.CEREZ_SIRRI && env.CEREZ_SIRRI.length >= 32 ? "cerez:" + env.CEREZ_SIRRI : "oturum:" + env.YONETICI_ANAHTAR;
  const k = await crypto.subtle.importKey("raw", enc.encode(sir), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64u(await crypto.subtle.sign("HMAC", k, enc.encode(metin)));
}
async function esitMi(a, b) {
  const [x, y] = await Promise.all([crypto.subtle.digest("SHA-256", enc.encode(a)), crypto.subtle.digest("SHA-256", enc.encode(b))]);
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let fark = 0;
  for (let i = 0; i < u.length; i++) fark |= u[i] ^ v[i];
  return fark === 0;
}
const imzaSirriVar = env => env.CEREZ_SIRRI?.length >= 32 || env.YONETICI_ANAHTAR?.length >= 20;
async function oturumCerezi(env, numara, guvenli, onek = "") {
  const bitis = Math.floor(Date.now() / 1000) + OTURUM_GUN * 86400;
  const yuk = `${numara}.${bitis}`;
  return `oturum=${yuk}.${await imzala(env, yuk)}; Path=${onek || "/"}; Max-Age=${OTURUM_GUN * 86400}; HttpOnly;${guvenli ? " Secure;" : ""} SameSite=Lax`;
}
async function oturumNumarasi(env, istek) {
  if (!imzaSirriVar(env)) return null;
  const m = /(?:^|;\s*)oturum=([0-9]{9})\.([0-9]+)\.([A-Za-z0-9_-]+)/.exec(istek.headers.get("cookie") || "");
  if (!m) return null;
  if (Number(m[2]) < Date.now() / 1000) return null;
  if (!(await esitMi(m[3], await imzala(env, `${m[1]}.${m[2]}`)))) return null;
  // numaraya şifre konduysa, şifreden önce verilmiş oturum geçmez (şifresiz girmiş biri içeride kalmasın)
  try {
    await hazir(env);
    const sf = await env.DB.prepare("SELECT ayarlandi FROM sifreler WHERE numara = ?1").bind(m[1]).first();
    if (sf && Number(m[2]) - OTURUM_GUN * 86400 < Math.floor(Date.parse(sf.ayarlandi) / 1000)) return null;
  } catch {
    return null;
  }
  return m[1];
}

// numarasız ziyaretçi: çerez KİMLİK TAŞIMAZ (KVKK kararı 2026-11-20). Yalnız "bu tarayıcı numarasız devam etti ve
// sayıldı" bilgisi + bitiş + imza, 180 gün. Giriş ekranı tekrar çıkmaz, aynı tarayıcı tekrar sayılmaz.
async function ziyaretCerezi(env, guvenli, onek = "") {
  const bitis = Math.floor(Date.now() / 1000) + 180 * 86400;
  return `ziyaret=v.${bitis}.${await imzala(env, "z:v." + bitis)}; Path=${onek || "/"}; Max-Age=${180 * 86400}; HttpOnly;${guvenli ? " Secure;" : ""} SameSite=Lax`;
}
// geçerli ziyaret çerezi var mı; eski biçim (rastgele kimlikli) çerezler de süreleri dolana kadar geçerli sayılır
async function ziyaretVar(env, istek) {
  if (!imzaSirriVar(env)) return false;
  const m = /(?:^|;\s*)ziyaret=(v|[0-9a-f]{32})\.([0-9]+)\.([A-Za-z0-9_-]+)/.exec(istek.headers.get("cookie") || "");
  if (!m || Number(m[2]) < Date.now() / 1000) return false;
  return await esitMi(m[3], await imzala(env, `z:${m[1]}.${m[2]}`));
}

const AKTIF_GRUPLAR = 4096;
const AKTIF_PARCA = 30;
const aktifDilim = () => Math.floor(Date.now() / 30000);

async function aktiflikYokla(env, istek, onek) {
  if (!(await ziyaretVar(env, istek))) return null;
  const cerez = /(?:^|;\s*)aa-aktif=(\d{1,4})\.([\w-]{43})(?:;|$)/.exec(istek.headers.get("cookie") || "");
  let grup = Number(cerez?.[1]);
  let imza = cerez && grup < AKTIF_GRUPLAR ? await imzala(env, "aktif:" + grup) : null;
  if (!imza || !(await esitMi(cerez[2], imza))) {
    if (await hizAsildi(env, istek, "HIZ_YENI")) return null;
    grup = crypto.getRandomValues(new Uint16Array(1))[0] % AKTIF_GRUPLAR;
    imza = await imzala(env, "aktif:" + grup);
  }
  // Bir bit aynı gruptaki tarayıcıları temsil eder. D1'de tarayıcı başına satır oluşmaz.
  await env.DB.prepare(
    "INSERT INTO aktiflik (dilim, parca, bitler) VALUES (?1, ?2, ?3) " +
    "ON CONFLICT(dilim, parca) DO UPDATE SET bitler = aktiflik.bitler | excluded.bitler WHERE (aktiflik.bitler & excluded.bitler) = 0",
  ).bind(aktifDilim(), Math.floor(grup / AKTIF_PARCA), 1 << (grup % AKTIF_PARCA)).run();
  const guvenli = istek.url.startsWith("https:") ? " Secure;" : "";
  return `aa-aktif=${grup}.${imza}; Path=${onek || "/"}; Max-Age=1800; HttpOnly;${guvenli} SameSite=Lax`;
}

// sinir: HIZ_SINIRI (giriş + yönetim, sıkı) | HIZ_GENEL (bütün istekler, gevşek: yurt gibi ortak IP'ler için) | HIZ_YENI (yeni numarasız kimlik)
async function hizAsildi(env, istek, sinir = "HIZ_SINIRI", grup = "") {
  if (!env[sinir]) return false;
  const ip = istek.headers.get("cf-connecting-ip") || "bilinmiyor";
  try {
    const { success } = await env[sinir].limit({ key: grup + ip });
    return !success;
  } catch {
    return false;
  }
}

async function temizlik(env, zorla = false) {
  // her gün Cron ile zorla çalışır (site kapalıyken de saklama süreleri tutulsun); ayrıca isteklerin %2'sinde
  if (!zorla && Math.random() >= 0.02) return;
  try {
    const sinir = new Date(Date.now() - 90 * 864e5).toISOString();
    await env.DB.batch([
      env.DB.prepare("DELETE FROM girisler WHERE zaman < ?1").bind(sinir),
      env.DB.prepare("DELETE FROM aktiflik WHERE dilim < ?1").bind(aktifDilim() - 3),
      // öğrenci kaydı son girişten 1 yıl sonra silinir (KVKK kararı 2026-11-20; izin listesi ve şifreler yönetici silene kadar)
      env.DB.prepare("DELETE FROM ziyaretler"), // kişi başı ziyaret kaydı artık tutulmaz (KVKK 2026-11-20); eski sürümden kalırsa silinir
      env.DB.prepare("DELETE FROM ogrenciler WHERE son_giris < ?1").bind(new Date(Date.now() - 365 * 864e5).toISOString()),
      env.DB.prepare("DELETE FROM redler WHERE zaman < ?1").bind(sinir),
      env.DB.prepare("DELETE FROM sifre_hata WHERE zaman < ?1").bind(new Date(Date.now() - 864e5).toISOString()),
    ]);
  } catch {}
}

// ---------- numara şifreleri: yönetici istediği numaraya şifre koyar; şifre saklanmaz, yalnız PBKDF2 özeti ----------
const SIFRE_DONGU = 20000; // yeni özetler; eski özetler (önek yok) 100000 turla doğrulanır
const ESKI_DONGU = 100000;
const KILIT_SAYI = 5; // üst üste yanlış deneme
const KILIT_DK = 15; // kilit süresi (dakika)
function hexYaz(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function sifreOzeti(sifre, tuzHex, tur = SIFRE_DONGU) {
  const anahtar = await crypto.subtle.importKey("raw", new TextEncoder().encode(sifre), "PBKDF2", false, ["deriveBits"]);
  const tuz = new Uint8Array(tuzHex.match(/../g).map((h) => parseInt(h, 16)));
  return hexYaz(await crypto.subtle.deriveBits({ name: "PBKDF2", salt: tuz, iterations: tur, hash: "SHA-256" }, anahtar, 256));
}
function sabitEsit(a, b) {
  if (a.length !== b.length) return false;
  let f = 0;
  for (let i = 0; i < a.length; i++) f |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return f === 0;
}
function kilitliMi(sf) {
  return sf.hata_say >= KILIT_SAYI && !!sf.hata_zaman && Date.now() - Date.parse(sf.hata_zaman) < KILIT_DK * 60000;
}
// saklanan özet "t20000$<hex>" ya da (eski) yalnız "<hex>"
async function sifreDogruMu(gelen, sf) {
  const m = /^t([0-9]+)\$([0-9a-f]+)$/.exec(sf.ozet);
  const tur = m ? Number(m[1]) : ESKI_DONGU, beklenen = m ? m[2] : sf.ozet;
  return sabitEsit(await sifreOzeti(gelen, sf.tuz, tur), beklenen);
}

let SURUM_ON = null, SURUM_T = 0;
async function surumOku(env) {
  if (SURUM_ON !== null && Date.now() - SURUM_T < 60000) return SURUM_ON;
  try {
    const r = await env.ASSETS.fetch(new Request("https://varlik/surum.txt"));
    SURUM_ON = r.ok ? (await r.text()).trim().slice(0, 20) : "";
  } catch {
    SURUM_ON = "";
  }
  SURUM_T = Date.now();
  return SURUM_ON;
}

// Numaralı girişin sayım etiketi rastgeledir ve tarayıcıya yazılmaz.
const etiketUret = () => "a" + hexYaz(crypto.getRandomValues(new Uint8Array(6)));

// ---------- giriş ----------
async function giris(istek, env) {
  if (istek.method !== "POST") return yanit(405, { hata: "Yalnız POST" }, { allow: "POST" });
  if (await hizAsildi(env, istek)) return yanit(429, { hata: "Çok sık denendi, biraz bekle." });
  const tur = istek.headers.get("content-type") || "";
  if (!tur.toLowerCase().startsWith("application/json")) return yanit(415, { hata: "JSON gerekli" });
  const metin = await sinirliMetin(istek, GOVDE_EN);
  if (metin === null) return yanit(413, { hata: "İstek çok büyük" });
  let veri;
  try {
    veri = JSON.parse(metin);
  } catch {
    return yanit(400, { hata: "Geçersiz JSON" });
  }
  if (veri && veri.anonim === true) return await anonimGiris(istek, env);
  await hazir(env);
  if (!(await kisitliMi(env))) return yanit(400, { hata: "Numara yazmadan devam et.", anonim: true });
  const numara = typeof veri?.numara === "string" ? veri.numara.trim() : "";
  if (!NUMARA.test(numara)) return yanit(400, { hata: "Okul numarası 9 haneli olmalı ve yalnız rakamdan oluşmalı." });
  let bolum = null;
  if (veri.bolum !== undefined && veri.bolum !== null && veri.bolum !== "") {
    const b = typeof veri.bolum === "string" ? veri.bolum.replace(/\s+/g, " ").trim() : "";
    if (!BOLUM.test(b)) return yanit(400, { hata: "Bölüm adı 2 ile 60 karakter olmalı." });
    bolum = b;
  }
  const simdi = new Date().toISOString();
  if (!imzaSirriVar(env)) return yanit(503, { hata: "Giriş şu an kapalı (sunucu ayarı eksik)." });
  if (!(await izinliMi(env, numara))) {
    // her red kalıcı satır yazar: aynı IP'den dakikada sınırlı (uydurma numarayla tablo/kota şişirme)
    if (await hizAsildi(env, istek, "HIZ_YENI")) return yanit(429, { hata: "Çok sık denendi, biraz bekle." });
    await env.DB.prepare("INSERT INTO redler (numara, bolum, zaman) VALUES (?1, ?2, ?3)").bind(numara, bolum, simdi).run();
    await temizlik(env);
    return yanit(403, { hata: "Bu okul numarası izin listesinde yok. Numaranı doğru yazdığından emin ol; yazdıysan hocana haber ver." });
  }
  const sf = await env.DB.prepare("SELECT tuz, ozet FROM sifreler WHERE numara = ?1").bind(numara).first();
  if (sf) {
    // kilit numara + IP çiftine bağlı: başkası yanlış deneyerek öğrencinin kendi girişini kilitleyemez
    // IP açık hâliyle saklanmaz: anahtarlı özetin ilk 16 karakteri (geri çevrilemez), kayıt 1 gün sonra silinir
    const ip = (await imzala(env, "ip:" + (istek.headers.get("cf-connecting-ip") || "bilinmiyor"))).slice(0, 16);
    const gelen = typeof veri.sifre === "string" ? veri.sifre.slice(0, 64) : "";
    if (!gelen) return yanit(401, { hata: "Bu numara şifreli. Şifreni yaz.", sifre: true });
    // deneme hakkı şifre kontrolünden ÖNCE ve tek atomik yazıyla düşülür (denetim run-2 U5): aynı anda gelen
    // istekler sayacı eksik artıramaz. Son denemeden KILIT_DK dakika geçtiyse sayaç 1'den başlar.
    const esik = new Date(Date.now() - KILIT_DK * 60000).toISOString();
    const hak = await env.DB.prepare(
      "INSERT INTO sifre_hata (numara, ip, say, zaman) VALUES (?1, ?2, 1, ?3) ON CONFLICT(numara, ip) DO UPDATE SET " +
        "say = CASE WHEN sifre_hata.zaman < ?4 THEN 1 ELSE sifre_hata.say + 1 END, zaman = ?3 RETURNING say",
    ).bind(numara, ip, simdi, esik).first();
    if (!hak || hak.say > KILIT_SAYI) return yanit(429, { hata: "Çok fazla yanlış şifre denendi. " + KILIT_DK + " dakika sonra dene ya da hocana haber ver.", sifre: true });
    if (!(await sifreDogruMu(gelen, sf))) {
      await env.DB.prepare("UPDATE sifreler SET hata_say = hata_say + 1, hata_zaman = ?2 WHERE numara = ?1").bind(numara, simdi).run();
      return yanit(401, { hata: "Şifre yanlış." + (hak.say >= KILIT_SAYI ? " " + KILIT_DK + " dakika beklemen gerekiyor." : ""), sifre: true });
    }
    await env.DB.prepare("DELETE FROM sifre_hata WHERE numara = ?1 AND ip = ?2").bind(numara, ip).run();
  }
  // ilk kez gelen numara yeni öğrenci satırı açar: numarasız girişteki gibi aynı IP'den dakikada sınırlı
  // (uydurma numaralarla öğrenci sayısını şişirme / D1 yazma kotası). Daha önce girmiş numara etkilenmez.
  const eskiOgrenci = await env.DB.prepare("SELECT 1 AS x FROM ogrenciler WHERE numara = ?1").bind(numara).first();
  if (!eskiOgrenci && (await hizAsildi(env, istek, "HIZ_YENI"))) return yanit(429, { hata: "Çok sık denendi, biraz bekle." });
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO ogrenciler (numara, ilk_giris, son_giris, giris_sayisi, bolum) VALUES (?1, ?2, ?2, 1, ?3) " +
        "ON CONFLICT(numara) DO UPDATE SET son_giris = ?2, giris_sayisi = giris_sayisi + 1, bolum = COALESCE(?3, bolum)",
    ).bind(numara, simdi, bolum),
    env.DB.prepare("INSERT INTO girisler (numara, zaman) VALUES (?1, ?2)").bind(etiketUret(), simdi), // numara yazılmaz (2026-12-14)
  ]);
  await temizlik(env);
  const ek = { "set-cookie": await oturumCerezi(env, numara, new URL(istek.url).protocol === "https:", onekOku(istek)) };
  return yanit(200, { tamam: true }, ek);
}

async function anonimGiris(istek, env) {
  await hazir(env);
  if (await kisitliMi(env)) return yanit(403, { hata: "Numarasız giriş şu an kapalı: okul numaranı yaz." });
  if (!imzaSirriVar(env)) return yanit(503, { hata: "Giriş şu an kapalı (sunucu ayarı eksik)." });
  const eski = await ziyaretVar(env, istek); // çerezi olan tarayıcı daha önce sayıldı: kişi sayısı artmaz
  // çerezsiz her istek yeni kişi sayar: aynı IP'den dakikada sınırlı (sayaç şişirme / yazma kotası)
  if (!eski && (await hizAsildi(env, istek, "HIZ_YENI"))) return yanit(429, { hata: "Çok sık denendi, biraz bekle." });
  const artir = (ad, n) => env.DB.prepare("INSERT INTO sayac (ad, deger) VALUES (?1, ?2) ON CONFLICT(ad) DO UPDATE SET deger = deger + ?2").bind(ad, n);
  await env.DB.batch([artir("anonim-kisi", eski ? 0 : 1), artir("anonim-giris", 1)]);
  await temizlik(env);
  return yanit(200, { tamam: true }, { "set-cookie": await ziyaretCerezi(env, new URL(istek.url).protocol === "https:", onekOku(istek)) });
}

// ---------- yönetim ----------
async function govdeOku(istek) {
  const metin = await sinirliMetin(istek, YONETIM_GOVDE_EN);
  if (metin === null) throw new Error("büyük");
  return JSON.parse(metin || "{}");
}
async function ozet(env) {
  const [ziyaret, etkin] = await env.DB.batch([
    env.DB.prepare("SELECT deger FROM sayac WHERE ad = 'anonim-kisi'"),
    env.DB.prepare("SELECT parca, bitler FROM aktiflik WHERE dilim >= ?1").bind(aktifDilim() - 3),
  ]);
  const parcalar = new Uint32Array(Math.ceil(AKTIF_GRUPLAR / AKTIF_PARCA));
  for (const { parca, bitler } of etkin.results) parcalar[parca] |= bitler;
  let dolu = 0;
  for (let bitler of parcalar) {
    for (; bitler; bitler &= bitler - 1) dolu++;
  }
  // Grup çakışmaları için doğrusal sayım tahmini.
  const bos = Math.max(0.5, AKTIF_GRUPLAR - dolu);
  const aktif = Math.round(AKTIF_GRUPLAR * Math.log(AKTIF_GRUPLAR / bos));
  return { anonimSayisi: ziyaret.results[0]?.deger || 0, aktif };
}

async function yonetimApi(istek, env, yol) {
  if (await hizAsildi(env, istek)) return yanit(429, { hata: "Çok sık denendi, biraz bekle." });
  const ayar = yonetimAyari(istek, env, onekOku(istek));
  if (!ayar) return yanit(403, { hata: "Yönetim kapalı: giriş yapılandırması eksik." });
  await hazir(env);
  if (!(await yonetimOturumu(istek, env, ayar))) return yanit(401, { hata: "Yetkisiz" });
  if (istek.method === "POST" && istek.headers.get("origin") !== ayar.koken) return yanit(403, { hata: "İstek kaynağı doğrulanamadı." });
  const GET = istek.method === "GET", POST = istek.method === "POST";
  if (yol === "/api/yonetim/liste" && GET) {
    const { results } = await env.DB.prepare("SELECT numara, bolum, ilk_giris, son_giris, giris_sayisi FROM ogrenciler ORDER BY son_giris DESC LIMIT ?1").bind(LISTE_EN).all();
    // numarasız girenler: rastgele kimliğin yalnız ilk 6 karakteri (panelde "Bilinmeyen numara #kod"); IP/ad yok
    const an = await env.DB.prepare("SELECT substr(kimlik, 1, 6) AS kod, ilk_giris, son_giris, giris_sayisi FROM ziyaretler ORDER BY son_giris DESC LIMIT ?1").bind(LISTE_EN).all();
    return yanit(200, { ogrenciler: results, anonim: an.results, sinir: LISTE_EN });
  }
  if (yol === "/api/yonetim/ozet" && GET) return yanit(200, await ozet(env));
  if (yol === "/api/yonetim/hatalar" && GET) {
    const sure = Number(new URL(istek.url).searchParams.get("saat") ?? 24);
    if (![24, 168, 336].includes(sure)) return yanit(400, { hata: "Geçersiz rapor aralığı" });
    return yanit(200, await hataRaporu(env, sure));
  }
  if (yol === "/api/yonetim/izinli" && GET) {
    const { results } = await env.DB.prepare(
      "SELECT i.numara, i.aciklama, i.eklendi, o.bolum, o.ilk_giris, o.son_giris, o.giris_sayisi FROM izinli i LEFT JOIN ogrenciler o ON o.numara = i.numara ORDER BY i.eklendi DESC, i.numara LIMIT ?1",
    ).bind(IZIN_EN).all();
    return yanit(200, { izinli: results, kisitla: await kisitliMi(env) });
  }
  if (yol === "/api/yonetim/sifreler" && GET) {
    const { results } = await env.DB.prepare(
      "SELECT s.numara, s.ayarlandi, s.hata_say, (SELECT MAX(h.say) FROM sifre_hata h WHERE h.numara = s.numara) AS en_say, (SELECT MAX(h.zaman) FROM sifre_hata h WHERE h.numara = s.numara) AS en_zaman FROM sifreler s ORDER BY s.ayarlandi DESC LIMIT 500",
    ).all();
    return yanit(200, { sifreler: results.map((r) => ({ numara: r.numara, ayarlandi: r.ayarlandi, hataSay: r.hata_say, kilitli: !!r.en_say && kilitliMi({ hata_say: r.en_say, hata_zaman: r.en_zaman }) })) });
  }
  if (POST && (yol === "/api/yonetim/sifre" || yol === "/api/yonetim/sifre/sil" || yol === "/api/yonetim/sifre/kilit")) {
    let v;
    try {
      v = await govdeOku(istek);
    } catch {
      return yanit(400, { hata: "Geçersiz ya da çok büyük istek" });
    }
    const n = typeof v.numara === "string" ? v.numara.trim() : "";
    if (!NUMARA.test(n)) return yanit(400, { hata: "Okul numarası 9 haneli olmalı." });
    if (yol === "/api/yonetim/sifre/sil") {
      await env.DB.batch([env.DB.prepare("DELETE FROM sifreler WHERE numara = ?1").bind(n), env.DB.prepare("DELETE FROM sifre_hata WHERE numara = ?1").bind(n)]);
      return yanit(200, { tamam: true });
    }
    if (yol === "/api/yonetim/sifre/kilit") {
      await env.DB.batch([env.DB.prepare("UPDATE sifreler SET hata_say = 0, hata_zaman = NULL WHERE numara = ?1").bind(n), env.DB.prepare("DELETE FROM sifre_hata WHERE numara = ?1").bind(n)]);
      return yanit(200, { tamam: true });
    }
    const sifre = typeof v.sifre === "string" ? v.sifre : "";
    if (sifre.length < 4 || sifre.length > 64) return yanit(400, { hata: "Şifre 4 ile 64 karakter olmalı." });
    const tuz = hexYaz(crypto.getRandomValues(new Uint8Array(16)));
    const ozetHex = "t" + SIFRE_DONGU + "$" + (await sifreOzeti(sifre, tuz));
    await env.DB.prepare(
      "INSERT INTO sifreler (numara, tuz, ozet, ayarlandi, hata_say, hata_zaman) VALUES (?1, ?2, ?3, ?4, 0, NULL) " +
        "ON CONFLICT(numara) DO UPDATE SET tuz = ?2, ozet = ?3, ayarlandi = ?4, hata_say = 0, hata_zaman = NULL",
    ).bind(n, tuz, ozetHex, new Date().toISOString()).run();
    await env.DB.prepare("DELETE FROM sifre_hata WHERE numara = ?1").bind(n).run();
    return yanit(200, { tamam: true });
  }
  if (POST && (yol === "/api/yonetim/izinli" || yol === "/api/yonetim/izinli/sil" || yol === "/api/yonetim/ayar" || yol === "/api/yonetim/ogrenci/sil" || yol === "/api/yonetim/red/temizle")) {
    let v;
    try {
      v = await govdeOku(istek);
    } catch {
      return yanit(400, { hata: "Geçersiz ya da çok büyük istek" });
    }
    if (yol === "/api/yonetim/red/temizle") {
      const r = await env.DB.prepare("DELETE FROM redler").run();
      return yanit(200, { tamam: true, silinen: (r.meta && r.meta.changes) || 0 });
    }
    if (yol === "/api/yonetim/ogrenci/sil") {
      const liste = [...new Set((Array.isArray(v.numaralar) ? v.numaralar : []).map(String).filter((x) => /^[0-9]{1,20}$/.test(x)))].slice(0, 2000); // eski kayıtlar 9 haneli olmayabilir
      if (!liste.length) return yanit(400, { hata: "Silinecek geçerli numara yok" });
      // numara sayısından bağımsız, tablo başına tek komut (binlerce komutluk batch yerine)
      const js = JSON.stringify(liste), kume = "numara IN (SELECT value FROM json_each(?1))";
      const ist = ["girisler", "redler", "ogrenciler", ...(v.izindenDe === true ? ["izinli"] : [])].map((t) => env.DB.prepare(`DELETE FROM ${t} WHERE ${kume}`).bind(js));
      await env.DB.batch(ist);
      return yanit(200, { tamam: true, silinen: liste.length, izindenDe: v.izindenDe === true });
    }
    if (yol === "/api/yonetim/ayar") {
      if (typeof v.kisitla !== "boolean") return yanit(400, { hata: "kisitla true/false olmalı" });
      await env.DB.prepare("INSERT INTO ayar (anahtar, deger) VALUES ('kisitla', ?1) ON CONFLICT(anahtar) DO UPDATE SET deger = ?1").bind(v.kisitla ? "1" : "0").run();
      return yanit(200, { tamam: true, kisitla: v.kisitla });
    }
    const ham = Array.isArray(v.numaralar) ? v.numaralar.join(" ") : String(v.numaralar || "");
    const parcalar = ham.split(/[^0-9A-Za-z]+/).filter(Boolean);
    const gecerli = [...new Set(parcalar.filter((x) => NUMARA.test(x)))];
    const gecersiz = [...new Set(parcalar.filter((x) => !NUMARA.test(x)))].slice(0, 50);
    if (yol === "/api/yonetim/izinli/sil") {
      if (!gecerli.length) return yanit(400, { hata: "Silinecek geçerli numara yok" });
      if (gecerli.length > IZIN_EN) return yanit(400, { hata: "Tek seferde en çok " + IZIN_EN + " numara silinir" });
      const r = await env.DB.prepare("DELETE FROM izinli WHERE numara IN (SELECT value FROM json_each(?1))").bind(JSON.stringify(gecerli)).run();
      return yanit(200, { tamam: true, silinen: (r.meta && r.meta.changes) || 0 });
    }
    if (!gecerli.length) return yanit(400, { hata: "Geçerli (9 haneli) numara bulunamadı", gecersiz });
    if (gecerli.length > 2000) return yanit(400, { hata: "Tek seferde en çok 2000 numara eklenir" });
    const say = await env.DB.prepare("SELECT COUNT(*) AS n FROM izinli").first();
    if (say.n + gecerli.length > IZIN_EN) return yanit(400, { hata: "Liste sınırı aşılır (" + IZIN_EN + ")" });
    const aciklama = typeof v.aciklama === "string" ? v.aciklama.trim().slice(0, 60) : "";
    const simdi = new Date().toISOString();
    const sonuc = await env.DB.prepare("INSERT OR IGNORE INTO izinli (numara, aciklama, eklendi) SELECT value, ?2, ?3 FROM json_each(?1)").bind(JSON.stringify(gecerli), aciklama || null, simdi).run();
    const eklenen = (sonuc.meta && sonuc.meta.changes) || 0;
    return yanit(200, { tamam: true, eklenen, zatenVardi: gecerli.length - eklenen, gecersiz });
  }
  return yanit(404, { hata: "Bulunamadı" });
}

// ---------- site dosyaları ----------
async function girisSayfasi(env, istek, kisitli, dizineAcik = false) {
  const r = await env.ASSETS.fetch(new Request(new URL("/giris", istek.url), { method: "GET", headers: istek.headers }));
  const h = new Headers(r.headers);
  h.set("cache-control", "no-store, private");
  if (dizineAcik) h.delete("x-robots-tag");
  else h.set("x-robots-tag", "noindex, nofollow");
  const sayfa = new Response(r.body, { status: r.status, headers: h });
  const html = new HTMLRewriter();
  if (kisitli) {
    html.on("html", { element: el => el.setAttribute("data-giris", "numarali") });
    html.on("[data-numarasiz]", { element: el => el.remove() });
  } else {
    html.on("[data-numarali]", { element: el => el.remove() });
    if (dizineAcik) html.on('meta[name="robots"]', { element: el => el.remove() });
  }
  return html.transform(sayfa);
}

export default {
  // günlük temizlik (wrangler.jsonc triggers.crons)
  async scheduled(olay, env, ctx) {
    ctx.waitUntil(hazir(env).then(() => Promise.all([temizlik(env, true), yonetimTemizlik(env), hataTemizle(env)])));
  },
  async fetch(gelen, env, ctx) {
    // Önek: /algoritma → /algoritma/ (göreli yollar, örn. cc/cc-worker.js, doğru klasöre çözülsün diye)
    const ham = new URL(gelen.url);
    if (ham.pathname === ON) return new Response(null, { status: 308, headers: { location: ON + "/" + ham.search, "cache-control": "no-store" } });
    const onekli = ham.pathname.startsWith(ON + "/");
    // ekici.tech'te yalnız /algoritma/ altı bu Worker'ındır (rota "/algoritma*" /algoritmaXYZ'yi de yakalar)
    if (!onekli && /(^|\.)ekici\.tech$/i.test(ham.hostname)) {
      if (ham.origin + ON + "/" === CANLI_SITE && ["GET", "HEAD"].includes(gelen.method)) {
        if (ham.pathname === "/robots.txt") {
          return new Response(gelen.method === "HEAD" ? null : `Sitemap: ${CANLI_SITE}sitemap.xml\n`, {
            headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=300" },
          });
        }
        if (ham.pathname === "/favicon.ico") {
          return new Response(null, { status: 301, headers: { location: ON + "/atolye-simge.png" } });
        }
      }
      // kök adres Algoritma'ya yönlenir (302: kalıcı değil, tarayıcı önbelleğe almaz)
      if (ham.pathname === "/") return new Response(null, { status: 302, headers: { location: ON + "/", "cache-control": "no-store" } });
      return new Response("Bulunamadı", { status: 404, headers: { "cache-control": "no-store" } });
    }
    if (onekli) ham.pathname = ham.pathname.slice(ON.length);
    const istek = new Request(ham.toString(), gelen);
    istek.headers.delete("x-onek");
    if (onekli) istek.headers.set("x-onek", ON);
    const onek = onekli ? ON : "";
    const url = new URL(istek.url);
    const yol = url.pathname;
    try {
      // Bütün istekler Worker'dan geçtiği için genel bir tavan: tek IP'nin günlük istek/okuma kotasını bitirmesini yavaşlatır.
      if (await hizAsildi(env, istek, "HIZ_GENEL")) {
        return new Response("Çok fazla istek, biraz bekle.", { status: 429, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "retry-after": "30" } });
      }
      if (yol === "/api/giris") return await giris(istek, env);
      if (yol === "/api/hata") {
        if (istek.method !== "POST") return yanit(405, { hata: "Yöntem desteklenmiyor" });
        const origin = istek.headers.get("origin");
        const ayniKoken = origin === url.origin || ((origin === null || origin === "null") &&
          istek.headers.get("sec-fetch-site") === "same-origin");
        if (!ayniKoken ||
            istek.headers.get("content-type")?.split(";")[0] !== "application/json") {
          return yanit(403, { hata: "İstek doğrulanamadı" });
        }
        if (await hizAsildi(env, istek, "HIZ_SINIRI", "hata:")) return yanit(429, { hata: "Çok sık denendi" });
        const ham = await sinirliMetin(istek, 120);
        let olay;
        try { olay = JSON.parse(ham); } catch {}
        if (!hataBildirimi(olay)) return yanit(400, { hata: "Geçersiz hata bildirimi" });
        await hazir(env);
        await hataSay(env, url, "tarayici", olay.ekran, olay.kod);
        return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
      }
      if (yol === "/api/oturum") {
        // Açık sayfa düzenli sorar: kısıtlama açıkken oturum geçersizse ya da numara listeden çıkarıldıysa 401.
        // Sürüm göndermeyen sayfa eski sürümdür: 401 ile giriş ekranına (ve oradan yeni sürüme) yollanır.
        if (!url.searchParams.get("v")) return yanit(401, { tamam: false, eski: true });
        await hazir(env);
        let ok = true, serbest = true;
        if (await kisitliMi(env)) {
          serbest = false;
          const no = await oturumNumarasi(env, istek);
          ok = !!no && (await izinliMi(env, no));
        }
        const ek = {};
        const kaynak = istek.headers.get("sec-fetch-site");
        if (serbest && istek.method === "GET" && url.searchParams.get("aktif") === "1" && (!kaynak || kaynak === "same-origin")) {
          const cerez = await aktiflikYokla(env, istek, onek).catch(() => null);
          if (cerez) ek["set-cookie"] = cerez;
        }
        return yanit(ok ? 200 : 401, { tamam: ok, serbest, surum: await surumOku(env) }, ek);
      }
      if (yol.startsWith("/api/yonetim/")) return await yonetimApi(istek, env, yol);
      if (yol === "/yonetim" || yol.startsWith("/yonetim/")) {
        if (await hizAsildi(env, istek)) return yanit(429, { hata: "Çok sık denendi, biraz bekle." });
        const ayar = yonetimAyari(istek, env, onek);
        if (ayar) await hazir(env);
        return await yonetimGiris(istek, env, ayar, onek);
      }
      if (yol === "/cikis" && istek.method !== "POST") {
        // çıkış yalnız POST: başka bir site bağlantı/yönlendirmeyle ziyaretçinin oturumunu kapatamasın
        return new Response(null, { status: 303, headers: { location: onek + "/", "cache-control": "no-store" } });
      }
      if (yol === "/cikis") {
        // çıkış: oturum ve ziyaret çerezlerini siler, giriş ekranına döner
        const h = new Headers({ location: onek + "/giris?cikti=1", "cache-control": "no-store" });
        const sec = new URL(istek.url).protocol === "https:" ? " Secure;" : "";
        const cp = onek || "/";
        h.append("set-cookie", "oturum=; Path=" + cp + "; Max-Age=0; HttpOnly;" + sec + " SameSite=Lax");
        h.append("set-cookie", "ziyaret=; Path=" + cp + "; Max-Age=0; HttpOnly;" + sec + " SameSite=Lax");
        h.append("set-cookie", "aa-aktif=; Path=" + cp + "; Max-Age=0; HttpOnly;" + sec + " SameSite=Lax");
        if (istek.method === "POST" && istek.headers.get("accept") === "application/json") {
          h.delete("location");
          return new Response(null, { status: 204, headers: h });
        }
        return new Response(null, { status: 303, headers: h });
      }
      if (yol.startsWith("/api/")) return yanit(404, { hata: "Bulunamadı" });
      // Giriş ekranının görselleri ve uygulama simgesi oturumdan önce de sunulur.
      if (yol === "/atolye-paylasim.jpg" && ["GET", "HEAD"].includes(istek.method)) {
        return new Response(null, { status: 301, headers: { location: onek + "/atolye-c-programlama.jpg" } });
      }
      if (["/arka-1920.webp", "/arka-2560.webp", "/onizleme.png", "/atolye-c-programlama.jpg", "/atolye-simge.png", "/google-g.png"].includes(yol) && ["GET", "HEAD"].includes(istek.method)) {
        const r = await env.ASSETS.fetch(istek);
        const h = new Headers(r.headers);
        h.set("cache-control", "public, max-age=86400");
        return new Response(r.body, { status: r.status, headers: h });
      }
      // KVKK aydınlatma metni: giriş yapmadan okunabilmeli (kısıtlama açıkken de)
      if ((yol === "/kvkk" || yol === "/kvkk.html") && istek.method === "GET") return env.ASSETS.fetch(istek);
      // Site dosyaları: kısıtlama açıksa geçerli oturum + izin listesi şart.
      await hazir(env);
      const kisitli = await kisitliMi(env);
      const canli = url.origin + onek + "/" === CANLI_SITE;
      if (yol === "/sitemap.xml" && istek.method === "GET") {
        if (!canli || kisitli) return new Response("Bulunamadı", { status: 404, headers: { "cache-control": "no-store" } });
        const girdiler = Object.entries(ACIK_SAYFA_TARIHLERI).map(([yol, sonDegisiklik]) => {
          const adres = new URL("." + yol, CANLI_SITE).href;
          return `<url><loc>${adres}</loc><lastmod>${sonDegisiklik}</lastmod></url>`;
        }).join("");
        return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${girdiler}</urlset>`, {
          headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "no-store" },
        });
      }
      if (yol === "/ornekler" || yol.startsWith("/ornekler/")) {
        const ornek = yol.replace(/\/$/, "");
        if (kisitli || !ACIK_ORNEKLER.includes(ornek) || !["GET", "HEAD"].includes(istek.method)) {
          return new Response("Bulunamadı", { status: 404, headers: { "cache-control": "no-store" } });
        }
        if (ornek !== yol) return new Response(null, { status: 308, headers: { location: onek + ornek + url.search } });
        const r = await env.ASSETS.fetch(istek);
        const h = new Headers(r.headers);
        h.set("cache-control", "no-store");
        if (!canli) h.set("x-robots-tag", "noindex, nofollow");
        return new Response(r.body, { status: r.status, headers: h });
      }
      if (yol === "/giris" || yol === "/giris.html") return await girisSayfasi(env, istek, kisitli);
      if (kisitli) {
        const no = await oturumNumarasi(env, istek);
        if (!no || !(await izinliMi(env, no))) {
          const sayfaMi = yol === "/" || yol === "/index.html" || !/\.[a-z0-9]+$/i.test(yol);
          if (sayfaMi && istek.method === "GET") return await girisSayfasi(env, istek, true);
          return new Response("Giriş gerekli", { status: 401, headers: { "cache-control": "no-store" } });
        }
        const r = await env.ASSETS.fetch(istek);
        const h = new Headers(r.headers);
        h.set("cache-control", yol.startsWith("/cc/") ? "private, max-age=86400" : "private, no-store");
        return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
      }
      // Açık erişimde ilk ziyarette numarasız giriş ekranı gösterilir.
      if (imzaSirriVar(env) && istek.method === "GET" && (yol === "/" || yol === "/index.html" || !/\.[a-z0-9]+$/i.test(yol))) {
        if (!(await ziyaretVar(env, istek))) return await girisSayfasi(env, istek, false, canli && yol === "/");
      }
      return env.ASSETS.fetch(istek);
    } catch {
      const alan = yol === "/api/giris" ? "giris" : yol === "/api/oturum" ? "oturum" :
        /^\/(?:api\/)?yonetim(?:\/|$)/.test(yol) ? "yonetim" : "dosya";
      if (yol !== "/api/hata" && yol !== "/api/yonetim/hatalar") {
        ctx?.waitUntil(hataSay(env, url, "worker", alan, "worker-hata").catch(() => {}));
      }
      return yanit(500, { hata: "Sunucu hatası" });
    }
  },
};
