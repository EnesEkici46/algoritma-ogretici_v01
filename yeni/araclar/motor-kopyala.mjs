// cmini/cmini.js ve cmini/akiscevir.js'i yeni/motor/ altına ES modülü olarak kopyalar.
// Tek doğruluk kaynağı cmini/ klasörü.
// Mantığa dokunulmaz: yalnız sondaki "module.exports / globalThis" satırları "export default" olur.
// Kullanım (proje kökünden): node yeni/araclar/motor-kopyala.mjs
import { readFileSync, writeFileSync } from "node:fs";

const DOSYALAR = [
  ["cmini/cmini.js", "yeni/motor/cmini.js", "CMini"],
  ["cmini/akiscevir.js", "yeni/motor/akiscevir.js", "AkisCevir"],
];
for (const [kaynak, hedef, ad] of DOSYALAR) {
  const k = readFileSync(kaynak, "utf8");
  const eski = `if (typeof module !== 'undefined' && module.exports) module.exports = ${ad};`;
  const i = k.lastIndexOf(eski);
  if (i < 0) throw new Error(kaynak + ": beklenen dışa aktarma satırı yok; kopyalama durdu");
  const govde = k.slice(0, i).replace(/\s+$/, "");
  writeFileSync(hedef, `// OTOMATİK ÜRETİLDİ: node yeni/araclar/motor-kopyala.mjs — kaynak ${kaynak}; burada düzenleme yapma.\n${govde}\nexport default ${ad};\n`);
  console.log(hedef, "yazıldı");
}
