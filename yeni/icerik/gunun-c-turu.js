const SORULAR = [
  ["tam-bolme", "Tam sayı bölmesi", "int sonuc = 17 / 5;\nprintf(\"%d\\n\", sonuc);", "3", "İki işlenen de int olduğu için bölmenin kesirli kısmı atılır."],
  ["rama", "Kalan", "int n = 23;\nprintf(\"%d\\n\", n % 6);", "5", "23'ün içinde üç tane 6 vardır. Kalan 23 − 18 = 5 olur."],
  ["oncelik", "İşlem önceliği", "int sonuc = 2 + 3 * 4;\nprintf(\"%d\\n\", sonuc);", "14", "Çarpma önce yapılır. Sonra 12'nin üzerine 2 eklenir."],
  ["kosul", "Koşul", "int x = 8;\nif (x > 10) {\n    printf(\"A\\n\");\n} else {\n    printf(\"B\\n\");\n}", "B", "8, 10'dan büyük olmadığı için else bloğu çalışır."],
  ["dizinin-ilki", "Dizi indisi", "int a[] = {10, 20, 30};\nprintf(\"%d\\n\", a[1]);", "20", "Dizi indisleri sıfırdan başlar. a[1], dizinin ikinci elemanıdır."],
  ["toplam", "Döngü toplamı", "int toplam = 0;\nfor (int i = 1; i <= 4; i++) {\n    toplam += i;\n}\nprintf(\"%d\\n\", toplam);", "10", "Döngü 1, 2, 3 ve 4'ü toplar."],
  ["while", "While döngüsü", "int x = 3;\nwhile (x < 12) {\n    x *= 2;\n}\nprintf(\"%d\\n\", x);", "12", "x önce 6, sonra 12 olur. 12 < 12 yanlış olduğu için döngü durur."],
  ["atama", "Birleşik atama", "int x = 4;\nx += 3;\nx *= 2;\nprintf(\"%d\\n\", x);", "14", "Önce x değerine 3 eklenir, sonra yeni değer olan 7 ikiyle çarpılır."],
  ["arti", "Artırma işleci", "int x = 4;\nint y = x++;\nprintf(\"%d %d\\n\", x, y);", "5 4", "x++ ifadesi önce eski değeri y'ye verir, sonra x'i bir artırır."],
  ["uc-deger", "Koşullu ifade", "int a = 2, b = 5;\nint sonuc = a > b ? a : b;\nprintf(\"%d\\n\", sonuc);", "5", "a > b yanlış olduğu için iki nokta sonrasındaki b seçilir."],
  ["pas-gec", "Continue", "for (int i = 1; i <= 4; i++) {\n    if (i == 2) continue;\n    printf(\"%d\\n\", i);\n}", "1\n3\n4", "continue yalnız o turu atlar. i değeri 2 olduğunda printf atlanır."],
  ["kir", "Break", "for (int i = 0; i < 5; i++) {\n    if (i == 3) break;\n    printf(\"%d\\n\", i);\n}", "0\n1\n2", "i değeri 3 olduğunda break bütün döngüyü sonlandırır."],
  ["mantik", "Mantıksal işlem", "int x = 6;\nint sonuc = (x > 2) && (x < 5);\nprintf(\"%d\\n\", sonuc);", "0", "&& işlemi iki koşulun da doğru olmasını ister. İkinci koşul yanlış, sonuç 0."],
  ["karakter", "Karakter dizisi", "char kelime[] = \"KOD\";\nprintf(\"%c\\n\", kelime[2]);", "D", "0. indiste K, 1. indiste O ve 2. indiste D bulunur."],
  ["ic-ice", "İç içe döngü", "int sayi = 0;\nfor (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 3; j++) {\n        sayi++;\n    }\n}\nprintf(\"%d\\n\", sayi);", "6", "Dış döngünün iki turunda iç döngü üçer kez çalışır."],
  ["fonksiyon", "Fonksiyondan dönüş", "int x = ikiKat(3 + 2);\nprintf(\"%d\\n\", x);", "10", "Önce 3 + 2 hesaplanır. Fonksiyon 5'in iki katını, yani 10'u döndürür.", "int ikiKat(int n) {\n    return 2 * n;\n}\n\n"],
  ["tek-cift", "Tek ve çift", "int n = 11;\nif (n % 2 == 0) {\n    printf(\"cift\\n\");\n} else {\n    printf(\"tek\\n\");\n}", "tek", "11'in 2 ile bölümünden kalan 1'dir. Bu yüzden else bloğu çalışır."],
].map(([id, konu, govde, cikti, aciklama, ust = ""]) => ({
  id, konu, cikti, aciklama,
  kod: "#include <stdio.h>\n\n" + ust + "int main(void) {\n" +
    govde.split("\n").map(satir => "    " + satir).join("\n") + "\n    return 0;\n}",
}));

export const TUR_UZUNLUGU = 5;
const GUN = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit",
});

export function gununTuru(tarih = new Date()) {
  const gun = GUN.format(tarih);
  const gunSirasi = Date.parse(gun + "T00:00:00Z") / 86400000;
  const baslangic = ((gunSirasi * TUR_UZUNLUGU) % SORULAR.length + SORULAR.length) % SORULAR.length;
  const sorular = Array.from({ length: TUR_UZUNLUGU }, (_, i) => SORULAR[(baslangic + i) % SORULAR.length]);
  return { gun, sorular };
}

export const ciktiEslesir = (yanit, cikti) => {
  const duzelt = metin => metin.replace(/\r\n?/g, "\n").replace(/[ \t]+$/gm, "").replace(/\n+$/, "");
  return duzelt(yanit) === duzelt(cikti);
};
