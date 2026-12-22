import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import assert from "node:assert/strict";
import worker from "../index.js";

// Sadece geçici bellek. D1 batch'in atomik davranışını SQLite işlemiyle sınar.
test("sayaç aktarımı yarıda kesilirse ilk istekte yeniden denenir", async () => {
  const db = new DatabaseSync(":memory:");
  db.exec(`CREATE TABLE ziyaretler(kimlik TEXT PRIMARY KEY, ilk_giris TEXT, son_giris TEXT, giris_sayisi INTEGER);
    INSERT INTO ziyaretler VALUES ('test','','',3);
    CREATE TRIGGER kes BEFORE DELETE ON ziyaretler BEGIN SELECT RAISE(ABORT,'kesinti'); END;`);
  const DB = {
    prepare(sql) {
      let args = [];
      return {
        bind(...values) { args = values; return this; },
        run() { return {meta:db.prepare(sql).run(...args)}; },
        first() { return db.prepare(sql).get(...args); },
      };
    },
    batch(liste) {
      db.exec("BEGIN");
      try { const r = liste.map(x=>x.run()); db.exec("COMMIT"); return r; }
      catch (e) { db.exec("ROLLBACK"); throw e; }
    },
  };
  const ac = () => worker.fetch(new Request("http://localhost/algoritma/api/oturum?v=test"),
    {DB,ASSETS:{fetch:()=>new Response("test")}});
  try {
    assert.equal((await ac()).status,500);
    assert.equal(db.prepare("SELECT COUNT(*) AS n FROM ziyaretler").get().n,1);
    assert.equal(db.prepare("SELECT COUNT(*) AS n FROM ayar WHERE anahtar='ziyaret-toplama-tasindi'").get().n,0);
    db.exec("DROP TRIGGER kes");
    for (let i=0;i<2;i++) assert.equal((await ac()).status,200);
    assert.equal(db.prepare("SELECT deger FROM sayac WHERE ad='anonim-giris'").get().deger,3);
    assert.equal(db.prepare("SELECT COUNT(*) AS n FROM ziyaretler").get().n,0);
  } finally { db.close(); }
});
