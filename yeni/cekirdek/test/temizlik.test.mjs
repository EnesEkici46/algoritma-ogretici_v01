import test from "node:test";
import assert from "node:assert/strict";
import { PROGRAMLAR, SEMA_ESKI_ANAHTAR, SERBEST_ESKI_ANAHTAR } from "../../icerik/konular.js";
import { gocEt } from "../goc.js";

test("temizlik sonrası eski sürümden veya açık sekmeden taslak geri gelmez", async () => {
  const veriler = new Map();
  const silinecek = ["aa2:serbest", "aa2:p:1", "aa2:cikmis:2", "aa2:sema", "aa2:sinav:if",
    PROGRAMLAR[0].eskiAnahtar, SEMA_ESKI_ANAHTAR, SERBEST_ESKI_ANAHTAR];
  const kalan = ["aa2:tema", "aa2:ayar", "baska-uygulama"];
  for (const k of [...silinecek, ...kalan]) veriler.set(k, "test");
  const depo = {
    get length() { return veriler.size; },
    key: i => [...veriler.keys()][i],
    getItem: k => veriler.get(k) ?? null,
    setItem: (k, v) => veriler.set(k, v),
    removeItem: k => veriler.delete(k),
  };
  Object.defineProperty(globalThis, "localStorage", { value: depo, configurable: true });
  globalThis.removeEventListener = () => {};
  const ilk = await import("../durum.js?ilk");
  const diger = await import("../durum.js?diger");
  ilk.calismalariSil();
  assert.equal(diger.yaz("serbest", { kod: "eski" }), false);
  assert.equal(gocEt(depo).tasinan, 0);
  for (const k of silinecek) assert.equal(depo.getItem(k), null);
  for (const k of kalan) assert.equal(depo.getItem(k), "test");
  const yeni = await import("../durum.js?yeni");
  assert.equal(yeni.yaz("serbest", { kod: "yeni" }), true);
});
