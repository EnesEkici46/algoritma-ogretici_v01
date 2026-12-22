import test from "node:test";
import assert from "node:assert/strict";
import worker from "../index.js";

const istek = (yol, ayar) => worker.fetch(new Request("https://test.invalid/algoritma/" + yol, ayar), {});

test("çıkış tarayıcı çerezlerini sonlandırır, yeni istemciye doğrudan onay verir", async () => {
  for (const yeni of [true, false]) {
    const r = await istek("cikis", { method: "POST", headers: yeni ? { accept: "application/json" } : {} });
    assert.equal(r.status, yeni ? 204 : 303);
    assert.equal(r.headers.get("location"), yeni ? null : "/algoritma/giris?cikti=1");
    assert.equal(r.headers.get("cache-control"), "no-store");
    const cerezler = r.headers.getSetCookie();
    for (const ad of ["oturum", "ziyaret", "aa-aktif"]) {
      const c = cerezler.find(x => x.startsWith(ad + "=;"));
      for (const kural of ["Max-Age=0", "Path=/algoritma", "HttpOnly", "Secure", "SameSite=Lax"]) {
        assert.ok(c?.includes(kural));
      }
    }
  }
});

test("yönetim betiklerinin izni yanıta özgüdür", async () => {
  const izinler = new Set();
  for (let i = 0; i < 2; i++) {
    const r = await istek("yonetim");
    const csp = r.headers.get("content-security-policy");
    const nonce = csp.match(/script-src 'nonce-([\w-]+)';/)[1];
    izinler.add(nonce);
    const betikler = [...(await r.text()).matchAll(/<script\b[^>]*>/gi)];
    assert.ok(betikler.length > 0);
    for (const [s] of betikler) assert.ok(s.includes('nonce="' + nonce + '"'));
  }
  assert.equal(izinler.size, 2);
});
