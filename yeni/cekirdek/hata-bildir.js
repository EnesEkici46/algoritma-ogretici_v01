const son = new Map();
let gonderilen = 0;

export function hataBildir(kod) {
  if (typeof window === "undefined" || gonderilen >= 24) return;
  const surum = document.querySelector('meta[name="surum"]')?.content;
  if (!surum || surum === "__SURUM__") return;
  const bolum = location.hash.replace(/^#\/?/, "").split("/")[0];
  const ekran = { "": "ana", konular: "ders", konu: "ders", program: "ders",
    tahmin: "tahmin", "gunun-c-turu": "tur", sinav: "sinav", cikmis: "cikmis", serbest: "serbest" };
  const alan = Object.hasOwn(ekran, bolum) ? ekran[bolum] : "diger";
  const anahtar = alan + ":" + kod;
  const simdi = Date.now();
  if (simdi - (son.get(anahtar) ?? 0) < 30_000) return;
  son.set(anahtar, simdi);
  gonderilen++;
  const onek = location.pathname.startsWith("/algoritma/") ? "/algoritma" : "";
  fetch(onek + "/api/hata", {
    method: "POST", mode: "same-origin", credentials: "omit", referrerPolicy: "no-referrer",
    keepalive: true, headers: { "content-type": "application/json" },
    body: JSON.stringify({ ekran: alan, kod }),
  }).catch(() => {});
}

export function hataBildiriminiBaslat() {
  addEventListener("error", olay => {
    if (olay.filename?.startsWith(location.origin + "/")) hataBildir("web-betik");
  });
  addEventListener("unhandledrejection", () => hataBildir("web-soz"));
}
