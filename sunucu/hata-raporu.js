const SAAT = 3_600_000;
const SAKLAMA = 14 * 24;
const EKRANLAR = {
  ana: "Ana sayfa", ders: "Ders", tahmin: "Tahmin et", tur: "Günün C Turu",
  sinav: "Sınav", cikmis: "Çıkmış sorular", serbest: "Serbest deneme", diger: "Diğer",
};
const OLAYLAR = {
  "web-betik": ["Arayüz", "Beklenmeyen betik hatası"],
  "web-soz": ["Arayüz", "Asenkron işlem başarısız"],
  "c-baslat": ["Derleyici", "Derleyici başlatılamadı"],
  "c-hazirla": ["Derleyici", "Hazırlık işlemi başarısız"],
  "c-derle": ["Derleme", "Derleyici iç hatası"],
  "c-calistir": ["Çalıştırma", "Çalıştırma motoru hatası"],
  "c-hazirla-sure": ["Derleyici", "Hazırlık zaman aşımı"],
  "c-derle-sure": ["Derleme", "Derleme zaman aşımı"],
  "c-calistir-sure": ["Çalıştırma", "Çalıştırma zaman aşımı"],
};
const SUNUCU = { giris: "Giriş", oturum: "Oturum", yonetim: "Yönetim", dosya: "Sayfa ve dosyalar" };
const saat = () => Math.floor(Date.now() / SAAT);
let surumSozu;

export function hataTablosu(env) {
  return env.DB.prepare(`CREATE TABLE IF NOT EXISTS hata_raporu (
    saat INTEGER NOT NULL, surum TEXT NOT NULL, kaynak TEXT NOT NULL,
    ekran TEXT NOT NULL, kod TEXT NOT NULL, adet INTEGER NOT NULL,
    PRIMARY KEY (saat, surum, kaynak, ekran, kod)
  )`).run();
}

export async function hataTemizle(env) {
  await env.DB.prepare("DELETE FROM hata_raporu WHERE saat <= ?").bind(saat() - SAKLAMA).run();
}

export function hataBildirimi(olay) {
  return olay && typeof olay === "object" && Object.keys(olay).length === 2 &&
    typeof olay.ekran === "string" && Object.hasOwn(EKRANLAR, olay.ekran) &&
    typeof olay.kod === "string" && Object.hasOwn(OLAYLAR, olay.kod);
}

async function surumOku(env, adres) {
  try {
    const r = await env.ASSETS.fetch(new Request(new URL("/surum.txt", adres)));
    const surum = r.ok ? (await r.text()).trim() : "";
    return /^[a-z0-9]{1,16}$/.test(surum) ? surum : "bilinmiyor";
  } catch { return "bilinmiyor"; }
}

export async function hataSay(env, adres, kaynak, ekran, kod) {
  const surum = await (surumSozu ??= surumOku(env, adres));
  if (surum === "bilinmiyor") surumSozu = null;
  await env.DB.prepare(`INSERT INTO hata_raporu VALUES (?, ?, ?, ?, ?, 1)
    ON CONFLICT(saat, surum, kaynak, ekran, kod) DO UPDATE SET adet = adet + 1`)
    .bind(saat(), surum, kaynak, ekran, kod).run();
}

export async function hataRaporu(env, sure) {
  const baslangic = saat() - sure + 1;
  const [ozet, detay] = await env.DB.batch([
    env.DB.prepare("SELECT COALESCE(SUM(adet), 0) AS toplam FROM hata_raporu WHERE saat >= ?").bind(baslangic),
    env.DB.prepare(`SELECT surum, kaynak, ekran, kod, SUM(adet) AS adet, MIN(saat) AS ilk, MAX(saat) AS son
      FROM hata_raporu WHERE saat >= ? GROUP BY surum, kaynak, ekran, kod
      ORDER BY adet DESC, son DESC, kaynak, ekran, kod, surum LIMIT 101`).bind(baslangic),
  ]);
  const satirlar = detay.results.slice(0, 100).map(({ ekran, kod, kaynak, ...s }) => {
    const [islem, hata] = kaynak === "tarayici" ? OLAYLAR[kod] :
      kod === "google-dogrulama" ? ["Google OAuth", "Google doğrulama işlemi başarısız"] :
        ["İstek", "Sunucu işlemi başarısız"];
    return { ...s, kaynak, ekran: (kaynak === "tarayici" ? EKRANLAR : SUNUCU)[ekran], kod, islem, hata };
  });
  return { toplam: ozet.results[0].toplam, satirlar, sinirli: detay.results.length > 100 };
}
