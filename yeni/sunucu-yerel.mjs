// Yerel deneme sunucusu: http://127.0.0.1:5322/  (yalnız bu bilgisayardan erişilir)
// "/" → yeni/ klasörü. Uygulama simgesi ve "/cc/" proje kökünden sunulur.
// Kullanım (proje kökünden): node yeni/sunucu-yerel.mjs
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { dirname, extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { ACIK_ORNEKLER } from "../sunucu/acik-ornekler.js";

// kök, bu dosyanın konumundan bulunur (hangi klasörden çalıştırılırsa çalıştırılsın)
const KOK = dirname(dirname(fileURLToPath(import.meta.url)));
const YENI = join(KOK, "yeni");
const PORT = Number(process.env.PORT || 5322);
const TUR = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".wasm": "application/wasm", ".tar": "application/x-tar", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png" };

createServer(async (istek, yanit) => {
  try {
    let yol = decodeURIComponent(new URL(istek.url, "http://x").pathname);
    // canlıdaki giriş/çıkış adreslerinin yerel karşılığı: kimlik denetimi yok, yalnız sayfaları görmek için
    if (istek.method === "POST" && yol === "/cikis") { yanit.writeHead(204).end(); return; }
    if (istek.method === "POST" && yol === "/api/giris") { yanit.writeHead(200, { "content-type": TUR[".json"] }).end("{}"); return; }
    if (yol === "/giris") yol = "/giris.html";
    if (ACIK_ORNEKLER.includes(yol)) yol += ".html";
    if (yol.endsWith("/")) yol += "index.html";
    const taban = yol.startsWith("/cc/") || yol === "/atolye-simge.png" || yol === "/giris.html" ? KOK : YENI;
    const dosya = normalize(join(taban, yol));
    if (!dosya.startsWith(taban + sep)) { yanit.writeHead(403).end(); return; }
    if (!(await stat(dosya)).isFile()) throw new Error("dosya değil");
    yanit.writeHead(200, { "content-type": TUR[extname(dosya)] || "application/octet-stream", "cache-control": "no-store" });
    yanit.end(await readFile(dosya));
  } catch {
    yanit.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("Bulunamadı");
  }
}).listen(PORT, "127.0.0.1", () => console.log(`Yerel: http://127.0.0.1:${PORT}/`));
