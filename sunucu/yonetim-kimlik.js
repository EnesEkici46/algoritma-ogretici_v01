import { yonetimGirisSayfasi, yonetimSayfasi } from "./yonetim-sayfa.js";
import { hataSay } from "./hata-raporu.js";

const GOOGLE = "https://accounts.google.com";
const GOOGLE_TOKEN = "https://oauth2.googleapis.com/token";
const GOOGLE_ANAHTARLAR = "https://www.googleapis.com/oauth2/v3/certs";
const AKIS = "aa-yonetim-akis";
const OTURUM = "aa-yonetim";
const KISA = 5 * 60;
const UZUN = 8 * 60 * 60;
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const simdi = () => Math.floor(Date.now() / 1000);
const b64url = veri => btoa(String.fromCharCode(...new Uint8Array(veri))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const bayt = metin => Uint8Array.from(atob(metin.replace(/-/g, "+").replace(/_/g, "/")), x => x.charCodeAt(0));
const rastgele = () => b64url(crypto.getRandomValues(new Uint8Array(32)));
const ozet = async metin => b64url(await crypto.subtle.digest("SHA-256", encoder.encode(metin)));

export function yonetimAyari(istek, env, onek) {
  const { YONETICI_GOOGLE_ISTEMCI: istemci, YONETICI_GOOGLE_SIRRI: sir, YONETICI_GOOGLE_SUB: sub,
    YONETICI_GOOGLE_DONUS: donus } = env;
  if (!istemci || !sir || !sub || !donus) return null;
  const url = new URL(istek.url);
  const guvenli = url.protocol === "https:";
  if (!guvenli && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) return null;
  if (donus !== url.origin + onek + "/yonetim/google/donus") return null;
  return { istemci, sir, sub, donus, onek, guvenli, koken: url.origin };
}

export async function yonetimTablolari(env) {
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS yonetim_oturum (ozet TEXT PRIMARY KEY, asama TEXT NOT NULL, bitis INTEGER NOT NULL, veri TEXT)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS yonetim_oturum_bitis ON yonetim_oturum (bitis)"),
  ]);
}

export async function yonetimTemizlik(env) {
  await env.DB.prepare("DELETE FROM yonetim_oturum WHERE bitis <= ?1").bind(simdi()).run();
}

function cerezAdi(ad, ayar) {
  return ayar.guvenli ? "__Host-" + ad : ad;
}

function cerezOku(istek, ad, ayar) {
  const etiket = cerezAdi(ad, ayar) + "=";
  const bulunan = (istek.headers.get("cookie") || "").split(";").map(s => s.trim()).filter(s => s.startsWith(etiket));
  const deger = bulunan.length === 1 ? bulunan[0].slice(etiket.length) : "";
  return /^[a-zA-Z0-9_-]{43}$/.test(deger) ? deger : null;
}

function cerez(ad, deger, sure, ayar) {
  const yol = ayar.guvenli ? "/" : ayar.onek || "/";
  // Google dönüşünden sonraki üst düzey GET yönlendirmesinde oturum çerezi gönderilir.
  return `${cerezAdi(ad, ayar)}=${deger}; Path=${yol}; Max-Age=${sure}; HttpOnly;${ayar.guvenli ? " Secure;" : ""} SameSite=Lax`;
}

function saklamaAnahtari(ayar, ad, deger) {
  return ozet(JSON.stringify([ad, deger, ayar.istemci, ayar.sir, ayar.sub, ayar.donus]));
}

async function biletYaz(env, ayar, ad, sure, veri = null) {
  const deger = rastgele();
  await env.DB.prepare("INSERT INTO yonetim_oturum (ozet, asama, bitis, veri) VALUES (?1, ?2, ?3, ?4)")
    .bind(await saklamaAnahtari(ayar, ad, deger), ad, simdi() + sure, veri).run();
  return cerez(ad, deger, sure, ayar);
}

async function biletOku(istek, env, ayar, ad) {
  const deger = cerezOku(istek, ad, ayar);
  if (!deger) return null;
  const key = await saklamaAnahtari(ayar, ad, deger);
  return await env.DB.prepare("SELECT ozet FROM yonetim_oturum WHERE ozet = ?1 AND asama = ?2 AND bitis > ?3")
    .bind(key, ad, simdi()).first("ozet");
}

export function yonetimOturumu(istek, env, ayar) {
  return biletOku(istek, env, ayar, OTURUM);
}

const koruma = {
  "cache-control": "no-store",
  "x-robots-tag": "noindex, nofollow",
  "x-frame-options": "DENY",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
  "strict-transport-security": "max-age=31536000",
};

function yonlendir(yol, ...cerezler) {
  const headers = new Headers({ ...koruma, location: yol });
  for (const c of cerezler) headers.append("set-cookie", c);
  return new Response(null, { status: 303, headers });
}

function sayfa(html, durum = 200) {
  const nonce = rastgele();
  return new Response(html.replaceAll("<script>", `<script nonce="${nonce}">`), {
    status: durum,
    headers: { ...koruma, "content-type": "text/html; charset=utf-8", "referrer-policy": "same-origin",
      "content-security-policy": `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; connect-src 'self'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'` },
  });
}

function kapali(onek) {
  return sayfa(yonetimGirisSayfasi(onek, false), 503);
}

async function googleBasla(env, ayar) {
  await yonetimTemizlik(env);
  const state = rastgele(), nonce = rastgele(), verifier = rastgele();
  const oturum = await biletYaz(env, ayar, AKIS, KISA, JSON.stringify({ state, nonce, verifier }));
  const google = new URL(GOOGLE + "/o/oauth2/v2/auth");
  google.search = new URLSearchParams({ client_id: ayar.istemci, redirect_uri: ayar.donus,
    response_type: "code", scope: "openid", state, nonce, code_challenge: await ozet(verifier), code_challenge_method: "S256", prompt: "select_account" });
  return yonlendir(google.href, oturum);
}

async function googleKimligi(code, akis, ayar) {
  const token = await fetch(GOOGLE_TOKEN, {
    method: "POST", redirect: "manual", signal: AbortSignal.timeout(8000),
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ code, client_id: ayar.istemci, client_secret: ayar.sir, redirect_uri: ayar.donus,
      grant_type: "authorization_code", code_verifier: akis.verifier }),
  });
  if (!token.ok) return false;
  const id = (await token.json()).id_token;
  if (typeof id !== "string" || id.length > 16384 || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(id)) return false;
  const [bas, govde, imza] = id.split(".");
  const { alg, kid } = JSON.parse(decoder.decode(bayt(bas)));
  const claims = JSON.parse(decoder.decode(bayt(govde)));
  const an = simdi();
  if (alg !== "RS256" || typeof kid !== "string" || ![GOOGLE, "accounts.google.com"].includes(claims.iss) ||
    claims.aud !== ayar.istemci || (claims.azp !== undefined && claims.azp !== ayar.istemci) ||
    claims.sub !== ayar.sub || claims.nonce !== akis.nonce || !Number.isFinite(claims.exp) || claims.exp <= an ||
    !Number.isFinite(claims.iat) || claims.iat > an + 60 || claims.iat < an - KISA - 60) return false;
  const r = await fetch(GOOGLE_ANAHTARLAR, { redirect: "manual", signal: AbortSignal.timeout(8000) });
  if (!r.ok) return false;
  const { keys } = await r.json();
  const jwk = keys?.find(j => j.kid === kid && j.kty === "RSA" && j.use === "sig" && j.alg === "RS256");
  if (!jwk) return false;
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  return await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, bayt(imza), encoder.encode(`${bas}.${govde}`));
}

async function googleDonus(istek, env, ayar, url) {
  const hedef = ayar.onek + "/yonetim";
  const sil = cerez(AKIS, "", 0, ayar);
  const ret = () => yonlendir(hedef + "?durum=google", sil);
  const akis = cerezOku(istek, AKIS, ayar);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const issuer = url.searchParams.get("iss");
  if (!akis || !code || code.length > 2048 || !state || !/^[\w-]{43}$/.test(state) || (issuer && issuer !== GOOGLE)) return ret();
  const veri = await env.DB.prepare("DELETE FROM yonetim_oturum WHERE ozet = ?1 AND asama = ?2 AND bitis > ?3 AND json_extract(veri, '$.state') = ?4 RETURNING veri")
    .bind(await saklamaAnahtari(ayar, AKIS, akis), AKIS, simdi(), state).first("veri");
  if (!veri) return ret();
  let uygun;
  try { uygun = await googleKimligi(code, JSON.parse(veri), ayar); } catch {
    await hataSay(env, url, "worker", "yonetim", "google-dogrulama").catch(() => {});
    return ret();
  }
  if (!uygun) return ret();
  return yonlendir(hedef, sil, await biletYaz(env, ayar, OTURUM, UZUN));
}

export async function yonetimGiris(istek, env, ayar, onek) {
  if (!ayar) return kapali(onek);
  const url = new URL(istek.url);
  const { method } = istek;
  if (method === "POST" && istek.headers.get("origin") !== ayar.koken) return new Response(null, { status: 403, headers: koruma });
  if (url.pathname === "/yonetim" && method === "GET") {
    if (await yonetimOturumu(istek, env, ayar)) return sayfa(yonetimSayfasi);
    return sayfa(yonetimGirisSayfasi(onek, true, url.searchParams.get("durum") === "google"));
  }
  if (url.pathname === "/yonetim/google" && method === "GET") return await googleBasla(env, ayar);
  if (url.pathname === "/yonetim/google/donus" && method === "GET") return await googleDonus(istek, env, ayar, url);
  if (url.pathname === "/yonetim/cikis" && method === "POST") {
    const oturum = await yonetimOturumu(istek, env, ayar);
    if (oturum) await env.DB.prepare("DELETE FROM yonetim_oturum WHERE ozet = ?1").bind(oturum).run();
    const headers = new Headers(koruma);
    for (const ad of [OTURUM, AKIS]) headers.append("set-cookie", cerez(ad, "", 0, ayar));
    return new Response(null, { status: 204, headers });
  }
  return new Response(null, { status: 404, headers: koruma });
}
