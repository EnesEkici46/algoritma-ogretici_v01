import { test } from "node:test";
import assert from "node:assert/strict";
import { kutuKareleri } from "../../bilesen/kutu.js";
import { programBul } from "../../icerik/index.js";

test("kutu çizimi örnek çözümle aynı sayıya ulaşır", () => {
  const p = programBul("cikmis-kargo-bandi-a-ve-b-kutulari");
  for (const t of p.g.testler) {
    const son = kutuKareleri(t.gir).at(-1) || { a: 0, b: 0 };
    assert.match(String(t.sonuc), new RegExp(`A=${son.a} B=${son.b}`));
  }
});
