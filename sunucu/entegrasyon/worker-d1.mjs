import assert from "node:assert/strict";
import { createHash, createHmac, generateKeyPairSync, sign } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { setTimeout as bekle } from "node:timers/promises";
import { ACIK_ORNEKLER, ACIK_SAYFA_TARIHLERI } from "../acik-ornekler.js";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { hataTemizle } from "../hata-raporu.js";

const require = createRequire(import.meta.url);
// miniflare, wrangler ile gelir: proje kökünde kurulu olmalı (ya da WRANGLER_DIZINI ile klasörünü ver)
const wranglerDizini = process.env.WRANGLER_DIZINI || fileURLToPath(new URL("../../", import.meta.url));
const miniflareYolu = require.resolve("miniflare", { paths: [import.meta.dirname, wranglerDizini] });
const { Miniflare, convertV4MiniflareOptions } = require(miniflareYolu);

const YONETICI = "yalniz-yerel-test-yonetici-anahtari";
const CEREZ_SIRRI = "yalniz-yerel-test-icin-uzun-cerez-sirri";
const KOKEN = "https://worker-d1.test";
const GOOGLE_SUB = "yalniz-sahte-yonetici";
const GOOGLE_AYAR = {
  YONETICI_GOOGLE_ISTEMCI: "sahte-istemci.apps.googleusercontent.com",
  YONETICI_GOOGLE_SIRRI: "yalniz-sahte-istemci-sirri",
  YONETICI_GOOGLE_SUB: GOOGLE_SUB,
  YONETICI_GOOGLE_DONUS: KOKEN + "/algoritma/yonetim/google/donus",
};
const googleAnahtar = generateKeyPairSync("rsa", { modulusLength: 2048 });
const googleJwk = { ...googleAnahtar.publicKey.export({ format: "jwk" }), alg: "RS256", kid: "yerel-imza", use: "sig" };
const NUMARA = "900000001";
const DIGER_NUMARA = "900000002";
const SIFRE = "Sahte-ogrenci-sifresi";
const OTURUM = "api/oturum?v=yerel-test";
const ASIL_SAYFA = "yerel-uygulama";
const GIRIS_SAYFASI = readFileSync(new URL("../../giris.html", import.meta.url), "utf8");
const SUNUCU = fileURLToPath(new URL("../", import.meta.url));

async function ortam(t, anahtar = YONETICI) {
  const googleKodlari = new Map();
  async function google(istek) {
    const url = new URL(istek.url);
    if (url.href === "https://www.googleapis.com/oauth2/v3/certs") return Response.json({ keys: [googleJwk] });
    if (url.href !== "https://oauth2.googleapis.com/token") return new Response(null, { status: 503 });
    const form = new URLSearchParams(await istek.text());
    const code = form.get("code");
    const data = googleKodlari.get(code);
    googleKodlari.delete(code);
    if (!data || form.get("client_id") !== GOOGLE_AYAR.YONETICI_GOOGLE_ISTEMCI ||
      form.get("client_secret") !== GOOGLE_AYAR.YONETICI_GOOGLE_SIRRI ||
      form.get("redirect_uri") !== GOOGLE_AYAR.YONETICI_GOOGLE_DONUS ||
      form.get("grant_type") !== "authorization_code" ||
      createHash("sha256").update(form.get("code_verifier") || "").digest("base64url") !== data.challenge) return new Response(null, { status: 400 });
    const iat = Math.floor(Date.now() / 1000);
    const govde = { iss: "https://accounts.google.com", aud: GOOGLE_AYAR.YONETICI_GOOGLE_ISTEMCI, sub: data.sub,
      nonce: data.nonce, iat, exp: iat + 300, ...data.claims };
    const encode = x => Buffer.from(JSON.stringify(x)).toString("base64url");
    const imzaliAlan = `${encode({ alg: "RS256", kid: googleJwk.kid })}.${encode(govde)}`;
    const imza = sign("sha256", Buffer.from(imzaliAlan), googleAnahtar.privateKey);
    if (data.imzaGecersiz) imza[0] ^= 1;
    return Response.json({ id_token: imzaliAlan + "." + imza.toString("base64url") });
  }
  const ayar = {
    host: "127.0.0.1",
    port: 0,
    cf: false,
    compatibilityDate: "2026-10-01",
    modulesRoot: SUNUCU,
    modules: ["index.js", "yonetim-sayfa.js", "yonetim-kimlik.js", "acik-ornekler.js", "hata-raporu.js"].map(ad => ({
      type: "ESModule",
      path: fileURLToPath(new URL("../" + ad, import.meta.url)),
    })),
    bindings: anahtar ? { YONETICI_ANAHTAR: anahtar, CEREZ_SIRRI, ...GOOGLE_AYAR } : {},
    d1Databases: { DB: "algoritma-yerel-test" },
    d1Persist: false,
    outboundService: google,
    serviceBindings: {
      ASSETS: istek => {
        const yol = new URL(istek.url).pathname;
        if (yol === "/surum.txt") return new Response("yerel-test");
        if (yol === "/giris") return new Response(GIRIS_SAYFASI);
        if (ACIK_ORNEKLER.includes(yol)) return new Response(`C alıştırması: ${yol}`);
        if (yol === "/atolye-c-programlama.jpg" || yol === "/atolye-simge.png") return new Response(yol);
        if (yol === "/" || yol === "/ders.js") return new Response(ASIL_SAYFA);
        return new Response(null, { status: 404 });
      },
    },
  };
  const worker = new Miniflare(convertV4MiniflareOptions ? convertV4MiniflareOptions(ayar) : ayar);
  t.after(() => worker.dispose());
  const db = await worker.getD1Database("DB");
  // Yerel başlangıçta projedeki varsayılan okul numarasının eklenmesini önle.
  await db.exec("CREATE TABLE ayar (anahtar TEXT PRIMARY KEY, deger TEXT NOT NULL)");
  await db.prepare("INSERT INTO ayar VALUES ('tohum', '1')").run();

  const istek = (yol, { veri, method = veri === undefined ? "GET" : "POST", koken = KOKEN, ...headers } = {}) => {
    if (veri !== undefined) headers["content-type"] = "application/json";
    return worker.dispatchFetch(new URL(yol, koken + "/algoritma/").href, {
      method,
      headers,
      body: veri === undefined ? undefined : JSON.stringify(veri),
      redirect: "manual",
    });
  };
  async function googleAkisi({ sub = GOOGLE_SUB, claims, imzaGecersiz } = {}) {
    const basla = await durum(istek("yonetim/google"), 303);
    const izin = new URL(basla.headers.get("location"));
    assert.equal(izin.origin, "https://accounts.google.com");
    assert.equal(izin.searchParams.get("scope"), "openid");
    assert.equal(izin.searchParams.get("code_challenge_method"), "S256");
    const code = crypto.randomUUID();
    googleKodlari.set(code, { sub, claims, imzaGecersiz, nonce: izin.searchParams.get("nonce"), challenge: izin.searchParams.get("code_challenge") });
    const donus = new URLSearchParams({ code, state: izin.searchParams.get("state"), iss: izin.origin });
    return { donus, cookie: cerezAl(basla, "aa-yonetim-akis") };
  }
  async function yoneticiGirisi() {
    const { donus, cookie } = await googleAkisi();
    const google = await durum(istek("yonetim/google/donus?" + donus, { cookie }), 303);
    return cerezAl(google, "aa-yonetim");
  }
  let yonetici;
  const yonetim = async (yol, veri) => {
    const cookie = anahtar ? await (yonetici ||= yoneticiGirisi()) : "";
    return istek("api/yonetim/" + yol, { cookie, origin: KOKEN, veri });
  };
  const giris = (veri, ip = "192.0.2.10") => istek("api/giris", { veri, "cf-connecting-ip": ip });
  return { db, istek, yonetim, giris, googleAkisi };
}

async function durum(yanit, beklenen, aciklama = "") {
  const r = await yanit;
  const govde = await r.text();
  assert.equal(r.status, beklenen, `${aciklama} HTTP ${r.status} ${govde}`.trim());
  return { govde, headers: r.headers };
}

function oturumCerezi({ headers }) {
  const cerez = headers.get("set-cookie");
  assert.match(cerez, /^oturum=/);
  for (const kural of ["Path=/algoritma", "HttpOnly", "Secure", "SameSite=Lax"]) {
    assert.ok(cerez.split("; ").includes(kural));
  }
  return cerez.split(";", 1)[0];
}

function cerezAl({ headers }, ad) {
  const cerez = headers.getSetCookie().find(c => c.startsWith("__Host-" + ad + "="));
  assert.ok(cerez, ad + " çerezi eksik");
  assert.match(cerez, /; Path=\/; Max-Age=\d+; HttpOnly; Secure; SameSite=(?:Strict|Lax)/);
  return cerez.split(";", 1)[0];
}

async function kisitla(yonetim) {
  await durum(yonetim("izinli", { numaralar: [NUMARA], aciklama: "Sahte öğrenci" }), 200);
  await durum(yonetim("ayar", { kisitla: true }), 200);
}

test("kısıtlı giriş izin listesini doğrular ve yalnız kabul edilen öğrenciyi kaydeder", async t => {
  const { db, giris, yonetim } = await ortam(t);
  await kisitla(yonetim);

  const hatali = await durum(giris({ numara: "123" }), 400);
  const reddedilen = await durum(giris({ numara: DIGER_NUMARA }), 403);
  const anonim = await durum(giris({ anonim: true }), 403);
  for (const r of [hatali, reddedilen, anonim]) assert.equal(r.headers.get("set-cookie"), null);

  const kabul = await durum(giris({ numara: NUMARA, bolum: "  Sahte   Bölüm  " }), 200);
  oturumCerezi(kabul);
  assert.deepEqual(JSON.parse(kabul.govde), { tamam: true });
  const { results: ogrenciler } = await db.prepare("SELECT numara, bolum, giris_sayisi FROM ogrenciler").all();
  assert.deepEqual(ogrenciler, [{ numara: NUMARA, bolum: "Sahte Bölüm", giris_sayisi: 1 }]);
  assert.equal(await db.prepare("SELECT numara FROM redler").first("numara"), DIGER_NUMARA);
  assert.match(await db.prepare("SELECT numara FROM girisler").first("numara"), /^a[0-9a-f]{12}$/);
});

test("oturum yoklaması ve korunan içerik geçerli oturum ile güncel izin gerektirir", async t => {
  const { giris, istek, yonetim } = await ortam(t);
  await kisitla(yonetim);

  assert.match((await durum(istek(""), 200)).govde, /data-giris="numarali"/);
  await durum(istek("ders.js"), 401);
  await durum(istek(OTURUM), 401);
  const cookie = oturumCerezi(await durum(giris({ numara: NUMARA }), 200));
  await durum(istek("api/oturum", { cookie }), 401);
  const oturum = await durum(istek(OTURUM, { cookie }), 200);
  assert.deepEqual(JSON.parse(oturum.govde), { tamam: true, serbest: false, surum: "yerel-test" });
  const ders = await durum(istek("ders.js", { cookie }), 200);
  assert.equal(ders.govde, ASIL_SAYFA);
  assert.equal(ders.headers.get("cache-control"), "private, no-store");

  await durum(istek(OTURUM, { cookie: cookie + "a" }), 401);
  const suresiDolmus = `${NUMARA}.${Math.floor(Date.now() / 1000) - 60}`;
  const imza = createHmac("sha256", "cerez:" + CEREZ_SIRRI).update(suresiDolmus).digest("base64url");
  await durum(istek(OTURUM, { cookie: `oturum=${suresiDolmus}.${imza}` }), 401);

  await durum(yonetim("izinli/sil", { numaralar: [NUMARA] }), 200);
  await durum(istek(OTURUM, { cookie }), 401);
  await durum(istek("ders.js", { cookie }), 401);
});

test("şifre atanınca eski oturum kapanır ve yanlış denemeler ayrı adreslerde sayılır", async t => {
  const { db, giris, istek, yonetim } = await ortam(t);
  await kisitla(yonetim);
  const eski = oturumCerezi(await durum(giris({ numara: NUMARA }), 200));
  await durum(istek(OTURUM, { cookie: eski }), 200);
  // Çerez tarihi saniye hassasiyetinde. Şifreyi daha sonraki saniyede ata.
  await bekle(1000 - Date.now() % 1000 + 15);
  await durum(yonetim("sifre", { numara: NUMARA, sifre: SIFRE }), 200);
  await durum(istek(OTURUM, { cookie: eski }), 401);

  const eksik = await durum(giris({ numara: NUMARA }), 401);
  assert.equal(JSON.parse(eksik.govde).sifre, true);
  assert.equal(eksik.headers.get("set-cookie"), null);
  for (let deneme = 1; deneme <= 5; deneme++) {
    const yanlis = await durum(giris({ numara: NUMARA, sifre: "yanlis-sahte-sifre" }), 401);
    assert.equal(yanlis.headers.get("set-cookie"), null);
  }
  const kilitli = await durum(giris({ numara: NUMARA, sifre: SIFRE }), 429);
  assert.equal(kilitli.headers.get("set-cookie"), null);
  const cookie = oturumCerezi(await durum(giris({ numara: NUMARA, sifre: SIFRE }, "192.0.2.11"), 200));
  await durum(istek(OTURUM, { cookie }), 200);

  const ozet = await db.prepare("SELECT ozet FROM sifreler WHERE numara = ?").bind(NUMARA).first("ozet");
  assert.match(ozet, /^t\d+\$[0-9a-f]{64}$/);
  const panel = await durum(yonetim("sifreler"), 200);
  assert.deepEqual(Object.keys(JSON.parse(panel.govde).sifreler[0]).sort(), ["ayarlandi", "hataSay", "kilitli", "numara"]);
  await durum(yonetim("sifre/kilit", { numara: NUMARA }), 200);
  await durum(giris({ numara: NUMARA, sifre: SIFRE }), 200);
});

test("numarasız giriş kimlik kaydetmez ve çıkış tarayıcı çerezlerini sonlandırır", async t => {
  const { db, giris, istek, yonetim } = await ortam(t);
  assert.match((await durum(istek(""), 200)).govde, /data-giris="numarasiz"/);
  const numarali = await durum(giris({ numara: NUMARA, bolum: "Sahte Bölüm" }), 400);
  assert.equal(JSON.parse(numarali.govde).anonim, true);
  assert.equal(numarali.headers.get("set-cookie"), null);
  const anonim = await durum(giris({ anonim: true }), 200);
  const ziyaret = anonim.headers.get("set-cookie");
  assert.match(ziyaret, /^ziyaret=v\./);
  assert.equal((await durum(istek("", { cookie: ziyaret.split(";", 1)[0] }), 200)).govde, ASIL_SAYFA);
  assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM ogrenciler").first("n"), 0);
  assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM ziyaretler").first("n"), 0);
  assert.equal(await db.prepare("SELECT deger FROM sayac WHERE ad = 'anonim-kisi'").first("deger"), 1);

  const cookie = ziyaret.split(";", 1)[0];
  await durum(istek("api/giris", { cookie, veri: { anonim: true } }), 200);
  assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM girisler").first("n"), 0);
  assert.deepEqual(JSON.parse((await durum(yonetim("ozet"), 200)).govde), { anonimSayisi: 1, aktif: 0 });

  assert.equal((await durum(istek("cikis", { cookie }), 303)).headers.get("set-cookie"), null);
  const cikis = await durum(istek("cikis", { method: "POST", accept: "application/json", cookie }), 204);
  const silinen = cikis.headers.getSetCookie();
  for (const ad of ["oturum", "ziyaret", "aa-aktif"]) {
    const cerez = silinen.find(s => s.startsWith(ad + "=;"));
    assert.ok(cerez?.includes("Max-Age=0"));
    assert.ok(cerez?.includes("Path=/algoritma"));
  }
  assert.match((await durum(istek(""), 200)).govde, /data-giris="numarasiz"/);
});

test("hata raporu girdiyi sınırlar, saatlik adet toplar ve yalnız yönetime açılır", async t => {
  const { db, istek, yonetim } = await ortam(t);
  const veri = { ekran: "ders", kod: "c-derle-sure" };
  await durum(istek("api/hata", { veri }), 403);
  await durum(istek("api/hata", { veri, origin: "null", "sec-fetch-site": "cross-site" }), 403);
  await durum(istek("api/hata", { veri: { ...veri, mesaj: "SAHTE-OGRENCI-KODU" }, origin: KOKEN }), 400);
  await durum(istek("api/hata", { veri: { ekran: "program/900000001", kod: veri.kod }, origin: KOKEN }), 400);
  await durum(istek("api/hata", { veri, origin: "null", "sec-fetch-site": "same-origin" }), 204);
  await durum(istek("api/hata", { veri, origin: KOKEN }), 204);
  await durum(istek("api/yonetim/hatalar"), 401);
  await db.prepare("INSERT INTO hata_raporu VALUES (0, 'eski', 'tarayici', 'ders', 'c-derle-sure', 10)").run();
  const rapor = JSON.parse((await durum(yonetim("hatalar?saat=24"), 200)).govde);
  assert.equal(rapor.toplam, 2);
  assert.equal(rapor.satirlar.length, 1);
  assert.equal(rapor.satirlar[0].ekran, "Ders");
  assert.equal(rapor.satirlar[0].hata, "Derleme zaman aşımı");
  assert.equal(rapor.satirlar[0].adet, 2);
  assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM hata_raporu").first("n"), 2);
  await hataTemizle({ DB: db });
  assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM hata_raporu").first("n"), 1);
  await durum(yonetim("hatalar?saat=1"), 400);
});

test("arama dizini yalnızca açık ve resmi giriş ile C örneklerini görür", async t => {
  const { db, istek } = await ortam(t);
  const canli = { koken: "https://ekici.tech" };
  const anaSayfa = await durum(istek("", canli), 200);
  assert.equal(anaSayfa.headers.get("x-robots-tag"), null);
  assert.doesNotMatch(anaSayfa.govde, /noindex/);
  assert.match(anaSayfa.govde, /Atölyeye gir/);
  assert.match(anaSayfa.govde, /Üye olmadan girilebilir\./);
  assert.doesNotMatch(anaSayfa.govde, /id="form"|type="password"|Okul numaran 9 haneli/);
  for (const yol of ACIK_ORNEKLER) {
    assert.ok(anaSayfa.govde.includes(`href="${yol.slice(1)}"`));
  }
  const robots = await durum(istek("/robots.txt", canli), 200);
  assert.equal(robots.govde, "Sitemap: https://ekici.tech/algoritma/sitemap.xml\n");
  const favicon = await durum(istek("/favicon.ico", canli), 301);
  assert.equal(favicon.headers.get("location"), "/algoritma/atolye-simge.png");
  const eskiGorsel = await durum(istek("atolye-paylasim.jpg", canli), 301);
  assert.equal(eskiGorsel.headers.get("location"), "/algoritma/atolye-c-programlama.jpg");
  await durum(istek("atolye-c-programlama.jpg", canli), 200);
  const giris = await durum(istek("giris", canli), 200);
  assert.match(giris.headers.get("x-robots-tag"), /noindex/);
  assert.doesNotMatch(giris.govde, /id="form"|type="password"/);
  const harita = await durum(istek("sitemap.xml", canli), 200);
  assert.match(harita.headers.get("content-type"), /^application\/xml/);
  const girdiler = [...harita.govde.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>/g)];
  assert.deepEqual(Object.fromEntries(girdiler.map(([, adres, tarih]) => [adres, tarih])),
    Object.fromEntries(Object.entries(ACIK_SAYFA_TARIHLERI).map(([yol, tarih]) => [`https://ekici.tech/algoritma${yol}`, tarih])));
  for (const [, , tarih] of girdiler) {
    assert.equal(new Date(tarih).toISOString(), tarih.replace(/Z$/, ".000Z"));
  }
  for (const yol of ACIK_ORNEKLER) {
    const ornek = await durum(istek(yol.slice(1), canli), 200);
    assert.equal(ornek.govde, `C alıştırması: ${yol}`);
    assert.equal(ornek.headers.get("x-robots-tag"), null);
    assert.match((await durum(istek(yol.slice(1)), 200)).headers.get("x-robots-tag"), /noindex/);
  }
  assert.equal((await durum(istek("ornekler/c-for-dongusu/", canli), 308)).headers.get("location"), "/algoritma/ornekler/c-for-dongusu");
  await durum(istek("ornekler/bilinmeyen", canli), 404);
  await durum(istek("sitemap.xml"), 404);
  await db.prepare("UPDATE ayar SET deger = '1' WHERE anahtar = 'kisitla'").run();
  const kisitli = await durum(istek("", canli), 200);
  assert.match(kisitli.headers.get("x-robots-tag"), /noindex/);
  assert.match(kisitli.govde, /data-giris="numarali"/);
  assert.match(kisitli.govde, /type="password"/);
  assert.doesNotMatch(kisitli.govde, /Üye olmadan girilebilir\./);
  assert.doesNotMatch(kisitli.govde, /ornek-baglantilari"|application\/ld\+json/);
  await durum(istek("sitemap.xml", canli), 404);
  await durum(istek("ornekler/c-for-dongusu", canli), 404);
  await durum(istek("ornekler/c-cikti-tahmin-sorulari", canli), 404);
});

test("aktif sayaç görünür ziyaretleri iki dakika boyunca toplar ve aynı grubu tek sayar", async t => {
  const { db, giris, istek, yonetim } = await ortam(t);
  const yol = OTURUM + "&aktif=1";
  const izinsiz = await durum(istek(yol), 200);
  assert.equal(izinsiz.headers.get("set-cookie"), null);
  const ziyaret = (await durum(giris({ anonim: true }), 200)).headers.get("set-cookie").split(";", 1)[0];
  const gizli = await durum(istek(OTURUM, { cookie: ziyaret }), 200);
  const capraz = await durum(istek(yol, { cookie: ziyaret, "sec-fetch-site": "cross-site" }), 200);
  assert.equal(gizli.headers.get("set-cookie"), null);
  assert.equal(capraz.headers.get("set-cookie"), null);
  const ilk = await durum(istek(yol, { cookie: ziyaret, "sec-fetch-site": "same-origin" }), 200);
  const aktif = ilk.headers.get("set-cookie");
  assert.match(aktif, /^aa-aktif=\d{1,4}\.[\w-]{43}; Path=\/algoritma; Max-Age=1800; HttpOnly; Secure; SameSite=Lax$/);
  const cookie = ziyaret + "; " + aktif.split(";", 1)[0];
  await durum(istek(yol, { cookie }), 200);
  const ozet = async () => JSON.parse((await durum(yonetim("ozet"), 200)).govde);
  assert.deepEqual(await ozet(), { anonimSayisi: 1, aktif: 1 });
  const onceki = Math.floor(Date.now() / 30000) - 1;
  const { parca, bitler } = await db.prepare("SELECT parca, bitler FROM aktiflik LIMIT 1").first();
  await db.prepare("INSERT INTO aktiflik VALUES (?1, ?2, ?3)").bind(onceki, parca, bitler | (bitler === 1 ? 2 : 1)).run();
  assert.equal((await ozet()).aktif, 2);
  await db.prepare("UPDATE aktiflik SET dilim = dilim - 5").run();
  assert.deepEqual(await ozet(), { anonimSayisi: 1, aktif: 0 });
});

test("öğrenci oturumu veya yanlış anahtar yönetim verisini okuyamaz ve değiştiremez", async t => {
  const { db, giris, istek, yonetim } = await ortam(t);
  await kisitla(yonetim);
  const cookie = oturumCerezi(await durum(giris({ numara: NUMARA }), 200));
  await durum(giris({ numara: DIGER_NUMARA }), 403);
  for (const headers of [{}, { cookie }, { authorization: "Bearer yalniz-yerel-yanlis-anahtar" }]) {
    for (const yol of ["liste", "ozet", "izinli", "sifreler"]) {
      const ret = await durum(istek("api/yonetim/" + yol, headers), 401, yol);
      assert.deepEqual(JSON.parse(ret.govde), { hata: "Yetkisiz" });
      assert.equal(ret.headers.get("cache-control"), "no-store");
    }
    for (const [yol, veri] of Object.entries({
      ayar: { kisitla: false },
      izinli: { numaralar: [DIGER_NUMARA] },
      "izinli/sil": { numaralar: [NUMARA] },
      "ogrenci/sil": { numaralar: [NUMARA], izindenDe: true },
      sifre: { numara: NUMARA, sifre: SIFRE },
      "sifre/kilit": { numara: NUMARA },
      "sifre/sil": { numara: NUMARA },
      "red/temizle": {},
    })) await durum(istek("api/yonetim/" + yol, { ...headers, veri }), 401, yol);
  }

  assert.equal(await db.prepare("SELECT deger FROM ayar WHERE anahtar = 'kisitla'").first("deger"), "1");
  assert.deepEqual((await db.prepare("SELECT numara FROM izinli").all()).results, [{ numara: NUMARA }]);
  assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM sifreler").first("n"), 0);
  assert.equal(await db.prepare("SELECT numara FROM redler").first("numara"), DIGER_NUMARA);
  const liste = await durum(yonetim("liste"), 200);
  assert.deepEqual(JSON.parse(liste.govde).ogrenciler.map(r => r.numara), [NUMARA]);
  assert.equal(liste.headers.get("cache-control"), "no-store");
  assert.equal(JSON.parse((await durum(yonetim("liste"), 200)).govde).ogrenciler.length, 1);
  await durum(yonetim("ogrenci/sil", { numaralar: [NUMARA], izindenDe: true }), 200);
  assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM ogrenciler").first("n"), 0);
  await durum(istek(OTURUM, { cookie }), 401);
});

test("yönetici anahtarı yapılandırılmadan yönetim ve kısıtlı giriş kapalı kalır", async t => {
  const { db, giris, istek, yonetim } = await ortam(t, "");
  const yoneticiGiris = await durum(istek("yonetim"), 503);
  assert.match(yoneticiGiris.govde, /Yönetici girişi henüz yapılandırılmamış/);
  assert.doesNotMatch(yoneticiGiris.govde, /Google ile devam et|Yerel Google testi/);
  const google = await durum(istek("yonetim/google"), 503);
  assert.equal(google.headers.get("location"), null);
  assert.equal(google.headers.get("set-cookie"), null);
  await durum(yonetim("liste"), 403);
  await durum(yonetim("ayar", { kisitla: false }), 403);
  // Anahtar olmadığı için kısıtlı modu yalnız bu boş test veritabanında aç.
  await db.prepare("INSERT INTO ayar VALUES ('numara-istege-bagli', '1'), ('kisitla', '1')").run();
  const kapali = await durum(giris({ numara: NUMARA }), 503);
  assert.equal(kapali.headers.get("set-cookie"), null);
  await durum(istek(OTURUM), 401);
  assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM ogrenciler").first("n"), 0);
});

test("tanımlı Google hesabı yönetimi doğrudan açar, çıkış oturumu sunucuda kapatır", async t => {
  const { db, istek, googleAkisi } = await ortam(t);
  const girisSayfasi = await durum(istek("yonetim"), 200);
  assert.match(girisSayfasi.govde, /Google ile devam et/);
  assert.doesNotMatch(girisSayfasi.govde, /yonetim\/parola|type="password"/);
  assert.equal(girisSayfasi.headers.get("referrer-policy"), "same-origin");
  await durum(istek("api/yonetim/liste", { authorization: "Bearer " + YONETICI }), 401);
  const { donus, cookie } = await googleAkisi();
  const google = await durum(istek("yonetim/google/donus?" + donus, { cookie }), 303);
  assert.equal(google.headers.get("location"), "/algoritma/yonetim");
  assert.equal(google.headers.get("referrer-policy"), "no-referrer");
  const oturum = cerezAl(google, "aa-yonetim");
  assert.match(google.headers.getSetCookie().find(c => c.startsWith("__Host-aa-yonetim=")), /SameSite=Lax/);
  const panel = await durum(istek("yonetim", { cookie: oturum }), 200);
  assert.match(panel.govde, /Toplam ziyaretçi/);
  assert.match(panel.govde, /Şu an aktif/);
  assert.match(panel.govde, /Günün C Turu/);
  assert.match(panel.govde, /Hata raporu/);
  assert.match(panel.govde, /href="\.\/index\.html#\/gunun-c-turu\/onizleme"/);
  assert.doesNotMatch(panel.govde, /api\/yonetim\/(?:liste|izinli|sifreler)|Reddedilenler|En çok giren/);
  await durum(istek("api/yonetim/liste", { cookie: oturum }), 200);
  await durum(istek("api/yonetim/ayar", { cookie: oturum, origin: "https://baska.test", veri: { kisitla: true } }), 403);
  await durum(istek("yonetim/cikis", { cookie: oturum, origin: "https://baska.test", method: "POST" }), 403);
  const satir = await db.prepare("SELECT ozet FROM yonetim_oturum WHERE asama = 'aa-yonetim'").first();
  assert.match(satir.ozet, /^[\w-]{43}$/);
  assert.notEqual(satir.ozet, oturum.split("=")[1]);
  assert.equal((await durum(istek("yonetim/cikis", { cookie: oturum, origin: KOKEN, method: "POST" }), 204)).headers.getSetCookie().length, 2);
  await durum(istek("api/yonetim/liste", { cookie: oturum }), 401);
});

test("farklı Google hesabı, geçersiz kimlik belirteci ve uyumsuz OAuth yanıtı yönetimi açmaz", async t => {
  const { istek, googleAkisi } = await ortam(t);
  for (const veri of [{ sub: "baska-sahte-hesap" }, { claims: { nonce: "hatali-nonce" } }, { claims: { exp: 1 } }, { imzaGecersiz: true }]) {
    const { donus, cookie } = await googleAkisi(veri);
    const ret = await durum(istek("yonetim/google/donus?" + donus, { cookie }), 303);
    assert.match(ret.headers.get("location"), /durum=google$/);
    assert.ok(ret.headers.getSetCookie().every(c => c.includes("Max-Age=0")));
  }
  const { donus, cookie } = await googleAkisi();
  donus.set("state", "a".repeat(43));
  const ret = await durum(istek("yonetim/google/donus?" + donus, { cookie }), 303);
  assert.match(ret.headers.get("location"), /durum=google$/);
});

test("eski parola yolu kapalıdır ve kullanılmış Google dönüşü yeni oturum açamaz", async t => {
  const { db, istek, googleAkisi } = await ortam(t);
  const parola = await durum(istek("yonetim/parola", { origin: KOKEN, method: "POST" }), 404);
  assert.equal(parola.headers.get("set-cookie"), null);
  const { donus, cookie } = await googleAkisi();
  const yol = "yonetim/google/donus?" + donus;
  await durum(istek(yol, { cookie }), 303);
  const tekrar = await durum(istek(yol, { cookie }), 303);
  assert.match(tekrar.headers.get("location"), /durum=google$/);
  assert.ok(tekrar.headers.getSetCookie().every(c => c.includes("Max-Age=0")));
  assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM yonetim_oturum WHERE asama = 'aa-yonetim'").first("n"), 1);
});
