// Fonksiyonlar, Pointer ve Matrisler konuları (2026-12-13): derste tahtaya yazılan sorulardan.
// index.js bunları eski siteden gelen konulara ekler; eski içerik dosyaları değişmez (icerik-denetle onları karşılaştırır).
export const EK_KONULAR = [
  { id: "fonksiyon", ad: "Fonksiyonlar", renk: "mavi", ikon: "fonksiyon" },
  { id: "pointer", ad: "Pointer", renk: "yesil", ikon: "isaretci" },
  { id: "matris", ad: "Matrisler", renk: "turuncu", ikon: "matris" },
];

const BAS = "#include <stdio.h>\n#include <conio.h>\n";
const programlar = [];
export const EK_TAHMIN = {};

// kod ve tahmin.kod: başlık satırları hariç gövde. testler: [girdi, beklenen çıktı]
function ders(konu, id, d) {
  const kod = BAS + d.kod;
  programlar.push({
    id, tur: "ders", konu, kaynak: "EK",
    g: {
      ad: d.ad, ne: d.ne, kod, gir: d.testler[0][0], gorev: d.gorev,
      not: `<h3>${d.ad}</h3>${d.anlat.map((p) => `<p>${p}</p>`).join("")}`,
      detay: { ozet: d.ne, adimlar: d.adimlar, girdi: d.girdi, cikti: d.cikti, dikkat: d.dikkat },
      plan: d.plan.map(([s, c]) => ({ s, c })),
      ipucu: [d.ipucu, kod],
      testler: d.testler.map(([gir, sonuc]) => ({ gir, sonuc })),
    },
  });
  EK_TAHMIN[id] = { kod: BAS + d.tahmin.kod, degisen: d.tahmin.degisen };
}

// ---------- Fonksiyonlar ----------
ders("fonksiyon", "fonk-iki-sayiyi-toplama", {
  ad: "İki sayıyı toplayan fonksiyon",
  ne: "topla fonksiyonu iki sayıyı alır, toplamlarını geri döndürür.",
  anlat: [
    "Fonksiyon, adı olan küçük bir programdır: içeri değer alır, işini yapar, <code>return</code> ile bir değer geri verir.",
    "<code>int topla(int a, int b);</code> satırı <b>prototiptir</b>: main'den önce \"böyle bir fonksiyon var\" der. Gövdesi main'den sonra da yazılabilir.",
    "<code>z = topla(x, y);</code> satırında x'in değeri a'ya, y'nin değeri b'ye kopyalanır. return edilen sayı z'ye yazılır.",
  ],
  adimlar: ["Prototipi yaz.", "x ve y'yi oku.", "topla(x, y) sonucunu z'ye al.", "z'yi yazdır."],
  girdi: "İki tam sayı.", cikti: "Toplam.", dikkat: "Fonksiyonun içindeki a ve b, main'deki x ve y'nin kopyasıdır.",
  gorev: "İki tam sayı okuyun. Toplamlarını döndüren topla fonksiyonunu yazın (prototip main'den önce) ve sonucu yazdırın.\nÖrnek: 7 5 → 12",
  ipucu: "Fonksiyonun tipi int olmalı ve sonunda return(a+b) bulunmalı.",
  plan: [["Fonksiyon ne alıyor?", "İki int."], ["Ne geri veriyor?", "Bir int: toplam."]],
  kod: "int topla(int a, int b);\n\nint main()\n{\n  int x, y, z;\n  scanf(\"%d %d\", &x, &y);\n  z = topla(x, y);\n  printf(\"%d\", z);\n  getch();\n}\n\nint topla(int a, int b)\n{\n  int c;\n  c = a + b;\n  return(c);\n}\n",
  testler: [["7 5", "12"], ["-4 9", "5"], ["0 0", "0"]],
  tahmin: { kod: "int topla(int a, int b)\n{\n  return(a + 2 * b);\n}\nint main()\n{\n  int x, y;\n  x = 7;\n  y = 5;\n  printf(\"%d\", topla(y, x));\n  getch();\n}\n", degisen: "İkinci sayı iki katına çıkıyor ve çağırırken x ile y yer değiştiriyor." },
});

ders("fonksiyon", "fonk-mutlak-deger", {
  ad: "Mutlak değer fonksiyonu",
  ne: "mutlak fonksiyonu sayının işaretsiz hâlini döndürür.",
  anlat: [
    "Sayı eksiyse <code>x = -x</code> ile artıya çevrilir, artıysa dokunulmaz.",
    "Derste <code>abs</code> adıyla yazıldı; o ad hazır bir fonksiyonla çakıştığı için burada <code>mutlak</code> kullanılıyor.",
  ],
  adimlar: ["x'i oku.", "Fonksiyonda x < 0 ise işaretini değiştir.", "Sonucu döndür ve yazdır."],
  girdi: "Bir tam sayı.", cikti: "Mutlak değeri.", dikkat: "if olmadan x = -x yazarsan artı sayılar eksi olur.",
  gorev: "Girilen x sayısının mutlak değerini döndüren mutlak fonksiyonunu yazın.\nÖrnek: -27 → 27",
  ipucu: "Fonksiyonun içinde tek bir if yeter.",
  plan: [["Hangi durumda işaret değişir?", "Yalnız x sıfırdan küçükse."]],
  kod: "int mutlak(int x)\n{\n  if (x < 0)\n    x = -x;\n  return(x);\n}\n\nint main()\n{\n  int a;\n  scanf(\"%d\", &a);\n  printf(\"%d\", mutlak(a));\n  getch();\n}\n",
  testler: [["-27", "27"], ["15", "15"], ["0", "0"]],
  tahmin: { kod: "int mutlak(int x)\n{\n  if (x < 0)\n    x = -x;\n  return(x);\n}\nint main()\n{\n  int a, b;\n  a = -3;\n  b = 8;\n  printf(\"%d\", mutlak(a - b) + mutlak(a));\n  getch();\n}\n", degisen: "İki sayının farkının mutlak değeri de ekleniyor." },
});

ders("fonksiyon", "fonk-us-alma", {
  ad: "Üs alma fonksiyonu",
  ne: "us fonksiyonu x üzeri y'yi pow kullanmadan hesaplar.",
  anlat: [
    "x üzeri y, x'in y kere kendisiyle çarpılmasıdır. Sonucu <b>1</b> ile başlatıp y kere x ile çarparız.",
  ],
  adimlar: ["x ve y'yi oku.", "s = 1 yap.", "y kere s = s * x.", "s'yi döndür."],
  girdi: "x ve y (y negatif değil).", cikti: "x üzeri y.", dikkat: "s 0 ile başlarsa sonuç hep 0 olur.",
  gorev: "x üzeri y değerini hazır üs fonksiyonu kullanmadan hesaplayan us fonksiyonunu yazın.\nÖrnek: 2 10 → 1024",
  ipucu: "for döngüsü y kere dönsün.",
  plan: [["Sonuç değişkeni kaçtan başlar?", "Çarpma olduğu için 1'den."]],
  kod: "int us(int x, int y)\n{\n  int i, s = 1;\n  for (i = 0; i < y; i++)\n    s = s * x;\n  return(s);\n}\n\nint main()\n{\n  int x, y;\n  scanf(\"%d %d\", &x, &y);\n  printf(\"%d\", us(x, y));\n  getch();\n}\n",
  testler: [["2 10", "1024"], ["5 3", "125"], ["7 0", "1"]],
  tahmin: { kod: "int us(int x, int y)\n{\n  int i, s = 1;\n  for (i = 1; i < y; i++)\n    s = s * x;\n  return(s);\n}\nint main()\n{\n  int x, y;\n  x = 3;\n  y = 4;\n  printf(\"%d\", us(x, y) + y);\n  getch();\n}\n", degisen: "Döngü 1'den başlıyor, sonuca y ekleniyor." },
});

ders("fonksiyon", "fonk-faktoriyel", {
  ad: "Faktöriyel fonksiyonu",
  ne: "fakt fonksiyonu N! değerini döndürür.",
  anlat: ["N! = 1·2·3·…·N. 0! = 1 kabul edilir; döngü hiç dönmeyince sonuç zaten 1 kalır."],
  adimlar: ["N'yi oku.", "f = 1 yap.", "i 2'den N'ye kadar f = f * i.", "f'yi döndür."],
  girdi: "N (0 ile 12 arası).", cikti: "N!", dikkat: "13! int'e sığmaz.",
  gorev: "N! değerini veren fakt fonksiyonunu yazın.\nÖrnek: 5 → 120",
  ipucu: "Üs almaya benzer; her turda çarpılan sayı değişir.",
  plan: [["Her turda neyle çarpılır?", "Döngü değişkeni i ile."]],
  kod: "int fakt(int n)\n{\n  int i, f = 1;\n  for (i = 2; i <= n; i++)\n    f = f * i;\n  return(f);\n}\n\nint main()\n{\n  int n;\n  scanf(\"%d\", &n);\n  printf(\"%d\", fakt(n));\n  getch();\n}\n",
  testler: [["5", "120"], ["0", "1"], ["7", "5040"]],
  tahmin: { kod: "int fakt(int n)\n{\n  int i, f = 1;\n  for (i = 2; i <= n; i = i + 2)\n    f = f * i;\n  return(f);\n}\nint main()\n{\n  int n;\n  n = 7;\n  printf(\"%d\", fakt(n));\n  getch();\n}\n", degisen: "i ikişer artıyor: yalnız çift sayılar çarpılıyor." },
});

ders("fonksiyon", "fonk-basamak-sayisi", {
  ad: "Basamak sayısı fonksiyonu",
  ne: "bassayi fonksiyonu sayının kaç basamaklı olduğunu döndürür.",
  anlat: [
    "<code>x / 10</code> tam sayı bölmesidir: son basamağı siler. 345 → 34 → 3 → 0.",
    "Her silmede sayacı bir artırırız. Derste <code>sayac</code> başlangıçsız yazılmıştı; <b>0 vermeyi unutma</b>.",
  ],
  adimlar: ["x'i oku.", "sayac = 0.", "x sıfır olana kadar x = x / 10 ve sayac++.", "sayac'ı döndür."],
  girdi: "Negatif olmayan bir tam sayı.", cikti: "Basamak sayısı.", dikkat: "0 bir basamaktır; do-while bunu kendiliğinden sağlar.",
  gorev: "Girilen sayının kaç basamaklı olduğunu veren bassayi fonksiyonunu yazın.\nÖrnek: 876521345 → 9",
  ipucu: "Döngü en az bir kere dönmeli: do { } while (x > 0);",
  plan: [["Son basamak nasıl silinir?", "x = x / 10"], ["x = 0 gelirse?", "Cevap 1 olmalı."]],
  kod: "int bassayi(int x)\n{\n  int sayac = 0;\n  do {\n    x = x / 10;\n    sayac++;\n  } while (x > 0);\n  return(sayac);\n}\n\nint main()\n{\n  int x;\n  scanf(\"%d\", &x);\n  printf(\"%d\", bassayi(x));\n  getch();\n}\n",
  testler: [["876521345", "9"], ["0", "1"], ["40", "2"]],
  tahmin: { kod: "int sayi(int x)\n{\n  int a, bt = 0;\n  while (x > 0) {\n    a = x % 10;\n    x = x / 10;\n    bt = bt * 10 + a;\n  }\n  return(bt);\n}\nint main()\n{\n  int x;\n  x = 5270;\n  printf(\"%d\", sayi(x));\n  getch();\n}\n", degisen: "Basamaklar toplanmıyor, ters sırayla yeni bir sayı kuruluyor." },
});

// ---------- Pointer ----------
ders("pointer", "ptr-adres-ve-deger", {
  ad: "Adres ve değer (& ve *)",
  ne: "p, x'in adresini tutar; *p ile x okunur ve değiştirilir.",
  anlat: [
    "Her değişken bellekte bir yerde durur. <code>&x</code> o yerin <b>adresidir</b>.",
    "<code>int *p;</code> adres tutan değişkendir. <code>p = &x;</code> ile p, x'i gösterir.",
    "<code>*p</code> \"p'nin gösterdiği kutu\" demektir. <code>*p = 0;</code> yazınca x sıfır olur.",
  ],
  adimlar: ["x'i oku.", "p = &x yap.", "*p'ye 5 ekle.", "x ve *p'yi yazdır."],
  girdi: "Bir tam sayı.", cikti: "x ve *p (ikisi aynı kutu).", dikkat: "Adres atanmamış pointer'a *p yazmak programı bozar.",
  gorev: "x'i okuyun. Bir pointer ile x'in adresini alın, değerini yalnız *p kullanarak 5 artırın, sonra x ve *p değerlerini yazdırın.\nÖrnek: 10 → 15 15",
  ipucu: "Önce p = &x; sonra *p = *p + 5;",
  plan: [["p neyi tutar?", "x'in adresini."], ["*p nedir?", "x'in kendisi."]],
  kod: "int main()\n{\n  int x;\n  int *p;\n  scanf(\"%d\", &x);\n  p = &x;\n  *p = *p + 5;\n  printf(\"%d %d\", x, *p);\n  getch();\n}\n",
  testler: [["10", "15 15"], ["-5", "0 0"], ["100", "105 105"]],
  tahmin: { kod: "int main()\n{\n  int x, y;\n  int *p;\n  x = 10;\n  p = &x;\n  y = *p;\n  *p = *p * 2;\n  printf(\"%d %d\", x, y);\n  getch();\n}\n", degisen: "y eski değeri saklıyor, *p iki katına çıkarılıyor." },
});

ders("pointer", "ptr-gosterdigini-degistirme", {
  ad: "Pointer ile kopyalama ve sıfırlama",
  ne: "Tahtadaki sorunun çekirdeği: y = *p değeri kopyalar, *p = 0 ise x'i değiştirir.",
  anlat: [
    "<code>y = *p;</code> p'nin gösterdiği <b>değeri</b> y'ye kopyalar. y ayrı bir kutudur.",
    "<code>*p = 0;</code> p'nin gösterdiği kutuyu (x'i) sıfırlar. y'deki kopya değişmez.",
  ],
  adimlar: ["x ve y'yi oku.", "p = &x.", "y = *p.", "*p = 0.", "x ve y'yi yazdır."],
  girdi: "İki tam sayı.", cikti: "x ve y'nin son değerleri.", dikkat: "y = *p bağ kurmaz, yalnız kopyalar.",
  gorev: "x ve y'yi okuyun. p'ye x'in adresini verin, y = *p yapın, sonra *p = 0 yazın ve x ile y'yi yazdırın.\nÖrnek: 10 20 → 0 10",
  ipucu: "Satırların sırası önemli: önce kopyala, sonra sıfırla.",
  plan: [["*p = 0 hangi kutuyu değiştirir?", "p'nin gösterdiği x'i."]],
  kod: "int main()\n{\n  int x, y;\n  int *p;\n  scanf(\"%d %d\", &x, &y);\n  p = &x;\n  y = *p;\n  *p = 0;\n  printf(\"%d %d\", x, y);\n  getch();\n}\n",
  testler: [["10 20", "0 10"], ["7 3", "0 7"], ["-1 1", "0 -1"]],
  tahmin: { kod: "int main()\n{\n  int x, y, z;\n  int *p;\n  x = 10;\n  y = 20;\n  p = &x;\n  z = *p;\n  p = &y;\n  *p = z + 1;\n  printf(\"%d %d\", x, y);\n  getch();\n}\n", degisen: "p sonradan y'yi gösteriyor." },
});

ders("pointer", "ptr-dizi-gezme", {
  ad: "Pointer ile dizi gezme",
  ne: "*(p+i) ifadesi a[i] ile aynıdır.",
  anlat: [
    "Dizinin adı ilk elemanın adresidir: <code>p = a;</code> ile <code>p = &a[0];</code> aynıdır.",
    "<code>p + i</code> i eleman ilerideki adrestir; <code>*(p+i)</code> oradaki değerdir.",
  ],
  adimlar: ["5 sayıyı diziye oku.", "p = a.", "i 0'dan 4'e *(p+i) yazdır."],
  girdi: "5 tam sayı.", cikti: "Aynı sayılar, sırayla.", dikkat: "*p + i ile *(p+i) farklıdır: ilki değere i ekler.",
  gorev: "5 sayıyı diziye okuyun ve dizi elemanlarını p+i kullanarak sırayla yazdırın.\nÖrnek: 10 20 30 40 50 → 10 20 30 40 50",
  ipucu: "Yazdırırken a[i] yerine *(p+i) kullan.",
  plan: [["p neyi gösterir?", "Dizinin ilk elemanını."]],
  kod: "int main()\n{\n  int a[5], i;\n  int *p;\n  for (i = 0; i < 5; i++)\n    scanf(\"%d\", &a[i]);\n  p = a;\n  for (i = 0; i < 5; i++)\n    printf(\"%d \", *(p + i));\n  getch();\n}\n",
  testler: [["10 20 30 40 50", "10 20 30 40 50"], ["5 4 3 2 1", "5 4 3 2 1"]],
  tahmin: { kod: "int main()\n{\n  int girdiler[5] = {10, 20, 30, 40, 50};\n  int girdiSirasi = 0;\n  int a[5], i;\n  int *p;\n  for (i = 0; i < 5; i++)\n    a[i] = girdiler[girdiSirasi++];\n  p = &a[1];\n  for (i = 0; i < 3; i++)\n    printf(\"%d \", *(p + i) + i);\n  getch();\n}\n", degisen: "p ikinci elemandan başlıyor, her değere i ekleniyor." },
});

ders("pointer", "ptr-takas-fonksiyonu", {
  ad: "Fonksiyonla takas (pointer parametre)",
  ne: "takas fonksiyonu adres aldığı için main'deki x ve y gerçekten yer değiştirir.",
  anlat: [
    "Fonksiyona normal değer gönderirsen <b>kopyası</b> gider; main'deki değişken değişmez.",
    "Adres gönderirsen (<code>takas(&x, &y)</code>) fonksiyon <code>*a</code> ve <code>*b</code> ile asıl kutulara ulaşır.",
  ],
  adimlar: ["x ve y'yi oku.", "takas(&x, &y) çağır.", "Fonksiyonda t = *a; *a = *b; *b = t;", "x ve y'yi yazdır."],
  girdi: "İki tam sayı.", cikti: "Yer değiştirmiş hâlleri.", dikkat: "t olmadan ilk değer kaybolur.",
  gorev: "İki sayıyı pointer parametreli takas fonksiyonu ile yer değiştirin.\nÖrnek: 3 8 → 8 3",
  ipucu: "Fonksiyon void takas(int *a, int *b) biçiminde olmalı.",
  plan: [["Neden adres gönderiyoruz?", "Asıl değişkenler değişsin diye."], ["Kaç yardımcı değişken gerekir?", "Bir tane."]],
  kod: "void takas(int *a, int *b)\n{\n  int t;\n  t = *a;\n  *a = *b;\n  *b = t;\n}\n\nint main()\n{\n  int x, y;\n  scanf(\"%d %d\", &x, &y);\n  takas(&x, &y);\n  printf(\"%d %d\", x, y);\n  getch();\n}\n",
  testler: [["3 8", "8 3"], ["5 5", "5 5"], ["-2 9", "9 -2"]],
  tahmin: { kod: "void takas(int a, int *b)\n{\n  int t;\n  t = a;\n  a = *b;\n  *b = t;\n}\nint main()\n{\n  int x, y;\n  x = 3;\n  y = 8;\n  takas(x, &y);\n  printf(\"%d %d\", x, y);\n  getch();\n}\n", degisen: "İlk parametre adres değil, kopya." },
});

// ---------- Matrisler ----------
const OKU = "  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      scanf(\"%d\", &a[i][j]);\n";
const GIRDI = "Önce N, sonra N×N sayı (satır satır).";

ders("matris", "matris-yazdir-ve-topla", {
  ad: "Matrisi tablo olarak yazdırma",
  ne: "İç içe iki döngüyle matris okunur, tablo gibi yazdırılır ve toplanır.",
  anlat: [
    "Matris satır ve sütunlu dizidir: <code>a[i][j]</code> i. satır, j. sütun. İndisler 0'dan başlar.",
    "Dıştaki döngü satırı, içteki sütunu gezer. Her satır bitince <code>\\n</code> yazılır.",
  ],
  adimlar: ["N'yi ve matrisi oku.", "Satır satır yazdır.", "Gezerken T'ye ekle.", "T'yi yazdır."],
  girdi: GIRDI, cikti: "Tablo, altında toplam.", dikkat: "Satır sonu iç döngünün dışında yazılır.",
  gorev: "N×N matrisi okuyun, tablo biçiminde yazdırın; en alta bütün elemanların toplamını yazın.\nÖrnek: 2 1 2 3 4 → satırlar: 1 2 / 3 4, sonra 10",
  ipucu: "Toplam değişkeni döngüden önce 0 olmalı.",
  plan: [["Kaç döngü gerekir?", "İç içe iki."]],
  kod: "int main()\n{\n  int a[10][10], n, i, j, T = 0;\n" + OKU + "  for (i = 0; i < n; i++) {\n    for (j = 0; j < n; j++) {\n      printf(\"%d \", a[i][j]);\n      T = T + a[i][j];\n    }\n    printf(\"\\n\");\n  }\n  printf(\"%d\", T);\n  getch();\n}\n",
  testler: [["2 1 2 3 4", "1 2\n3 4\n10"], ["1 7", "7\n7"]],
  tahmin: { kod: "int main()\n{\n  int girdiler[9] = {1, 2, 3, 4, 5, 6, 7, 8, 9};\n  int girdiSirasi = 0;\n  int a[10][10], n, i, j, T = 0;\n  n = 3;\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      a[i][j] = girdiler[girdiSirasi++];\n  for (i = 0; i < n; i++)\n    T = T + a[i][0] + a[0][i];\n  printf(\"%d\", T);\n  getch();\n}\n", degisen: "Yalnız ilk sütun ve ilk satır toplanıyor." },
});

ders("matris", "matris-en-buyuk-ve-yeri", {
  ad: "Matriste en büyük eleman ve yeri",
  ne: "En büyük değer ile satır ve sütun numarası bulunur.",
  anlat: [
    "Rekoru <code>a[0][0]</code> ile başlat. Daha büyüğünü görünce değeri ve yerini birlikte güncelle.",
  ],
  adimlar: ["Matrisi oku.", "enb = a[0][0], yer 0,0.", "Gez; daha büyükse enb, satır ve sütunu güncelle.", "Üçünü yazdır."],
  girdi: GIRDI, cikti: "Değer, satır, sütun.", dikkat: "Rekoru 0'dan başlatırsan eksi sayılarda yanlış çıkar.",
  gorev: "N×N matrisin en büyük elemanını ve indislerini yazın (indisler 0'dan; aynı değerden birden çoksa ilk görülen).\nÖrnek: 2 3 9 1 9 → 9 0 1",
  ipucu: "> kullanırsan ilk görülen yer korunur.",
  plan: [["Kaç şeyi birlikte saklarız?", "Değer, satır, sütun."]],
  kod: "int main()\n{\n  int a[10][10], n, i, j, enb, bi = 0, bj = 0;\n" + OKU + "  enb = a[0][0];\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      if (a[i][j] > enb) {\n        enb = a[i][j];\n        bi = i;\n        bj = j;\n      }\n  printf(\"%d %d %d\", enb, bi, bj);\n  getch();\n}\n",
  testler: [["2 3 9 1 9", "9 0 1"], ["2 -5 -2 -9 -7", "-2 0 1"]],
  tahmin: { kod: "int main()\n{\n  int girdiler[4] = {4, 1, 7, 1};\n  int girdiSirasi = 0;\n  int a[10][10], n, i, j, enk, ki = 0, kj = 0;\n  n = 2;\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      a[i][j] = girdiler[girdiSirasi++];\n  enk = a[0][0];\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      if (a[i][j] <= enk) {\n        enk = a[i][j];\n        ki = i;\n        kj = j;\n      }\n  printf(\"%d %d %d\", enk, ki, kj);\n  getch();\n}\n", degisen: "En küçük aranıyor ve <= yüzünden son görülen yer kalıyor." },
});

ders("matris", "matris-kosegen-alti-ustu", {
  ad: "Köşegenin altı ve üstü",
  ne: "i > j köşegenin altı, j > i üstüdür.",
  anlat: [
    "Ana köşegende <code>i == j</code>. Altında satır büyüktür (<code>i > j</code>), üstünde sütun büyüktür (<code>j > i</code>).",
  ],
  adimlar: ["Matrisi oku.", "i > j ise T1'e ekle.", "j > i ise T2'ye ekle.", "İkisini yazdır."],
  girdi: GIRDI, cikti: "Alt toplam, üst toplam.", dikkat: "Köşegenin kendisi ikisine de girmez.",
  gorev: "N×N matriste ana köşegenin altındaki ve üstündeki sayıların toplamlarını yazın.\nÖrnek: 3 1 2 3 4 5 6 7 8 9 → 19 11",
  ipucu: "İki ayrı if yeter.",
  plan: [["(2,0) elemanı nerede?", "i > j olduğu için altta."]],
  kod: "int main()\n{\n  int a[10][10], n, i, j, T1 = 0, T2 = 0;\n" + OKU + "  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++) {\n      if (i > j) T1 = T1 + a[i][j];\n      if (j > i) T2 = T2 + a[i][j];\n    }\n  printf(\"%d %d\", T1, T2);\n  getch();\n}\n",
  testler: [["3 1 2 3 4 5 6 7 8 9", "19 11"], ["2 5 6 7 8", "7 6"]],
  tahmin: { kod: "int main()\n{\n  int girdiler[9] = {1, 2, 3, 4, 5, 6, 7, 8, 10};\n  int girdiSirasi = 0;\n  int a[10][10], n, i, j, T = 0;\n  n = 3;\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      a[i][j] = girdiler[girdiSirasi++];\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      if (i + j == n - 1) T = T + a[i][j];\n  printf(\"%d\", T);\n  getch();\n}\n", degisen: "Ters köşegen toplanıyor." },
});

ders("matris", "matris-devrik", {
  ad: "Matrisin devriği (transpoz)",
  ne: "B[i][j] = A[j][i]: satırlar sütun olur.",
  anlat: ["Devrikte satır ile sütun yer değiştirir: 1 2 / 3 4 matrisinin devriği 1 3 / 2 4'tür."],
  adimlar: ["Matrisi oku.", "b[i][j] = a[j][i].", "b'yi tablo olarak yazdır."],
  girdi: GIRDI, cikti: "Devrik tablo.", dikkat: "a'nın üstüne yazmaya çalışma, ayrı dizi kullan.",
  gorev: "N×N A matrisinin devriğini B matrisine alıp tablo biçiminde yazdırın.\nÖrnek: 2 1 2 3 4 → 1 3 / 2 4",
  ipucu: "İndisleri ters yaz.",
  plan: [["b[0][1] nereden gelir?", "a[1][0]'dan."]],
  kod: "int main()\n{\n  int a[10][10], b[10][10], n, i, j;\n" + OKU + "  for (i = 0; i < n; i++) {\n    for (j = 0; j < n; j++) {\n      b[i][j] = a[j][i];\n      printf(\"%d \", b[i][j]);\n    }\n    printf(\"\\n\");\n  }\n  getch();\n}\n",
  testler: [["2 1 2 3 4", "1 3\n2 4"], ["3 1 2 3 4 5 6 7 8 9", "1 4 7\n2 5 8\n3 6 9"]],
  tahmin: { kod: "int main()\n{\n  int girdiler[4] = {1, 2, 3, 4};\n  int girdiSirasi = 0;\n  int a[10][10], n, i, j;\n  n = 2;\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      a[i][j] = girdiler[girdiSirasi++];\n  for (i = 0; i < n; i++) {\n    for (j = n - 1; j >= 0; j--)\n      printf(\"%d \", a[i][j]);\n    printf(\"\\n\");\n  }\n  getch();\n}\n", degisen: "Devrik yerine her satır tersten yazılıyor." },
});

ders("matris", "matris-en-buyuk-satir-toplami", {
  ad: "Toplamı en büyük satır",
  ne: "Her satır ayrı toplanır, en büyüğü ve numarası saklanır.",
  anlat: [
    "Her satıra başlarken <code>T = 0</code>. Satır bitince rekorla karşılaştır.",
    "Tahtada rekor 0'dan başlıyordu; bütün sayılar eksiyse yanlış olur. İlk satırı rekor say.",
  ],
  adimlar: ["Matrisi oku.", "Her satırı topla.", "İlk satır ya da daha büyükse kaydet.", "Toplam ve satır numarasını yazdır."],
  girdi: GIRDI, cikti: "En büyük toplam ve satır numarası.", dikkat: "T her satırda sıfırlanır.",
  gorev: "N×N matriste toplamı en büyük satırı bulun; toplamı ve satır numarasını yazın (eşitlikte ilk satır).\nÖrnek: 2 1 2 3 4 → 7 1",
  ipucu: "if (i == 0 || T > enb)",
  plan: [["T ne zaman sıfırlanır?", "Her satırın başında."]],
  kod: "int main()\n{\n  int a[20][20], n, i, j, T, enb = 0, yer = 0;\n" + OKU + "  for (i = 0; i < n; i++) {\n    T = 0;\n    for (j = 0; j < n; j++)\n      T = T + a[i][j];\n    if (i == 0 || T > enb) {\n      enb = T;\n      yer = i;\n    }\n  }\n  printf(\"%d %d\", enb, yer);\n  getch();\n}\n",
  testler: [["2 1 2 3 4", "7 1"], ["2 -3 -4 -1 -2", "-3 1"], ["2 5 5 9 1", "10 0"]],
  tahmin: { kod: "int main()\n{\n  int girdiler[4] = {1, 2, 3, 4};\n  int girdiSirasi = 0;\n  int a[20][20], n, i, j, T = 0, enb = 0, yer = 0;\n  n = 2;\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      a[i][j] = girdiler[girdiSirasi++];\n  for (i = 0; i < n; i++) {\n    for (j = 0; j < n; j++)\n      T = T + a[j][i];\n    if (T > enb) {\n      enb = T;\n      yer = i;\n    }\n  }\n  printf(\"%d %d\", enb, yer);\n  getch();\n}\n", degisen: "Sütunlar toplanıyor ve T hiç sıfırlanmıyor." },
});

export const EK_PROGRAMLAR = programlar;

// Mini sınav soruları: [soru, şıklar, doğru şık, açıklama] ve konusu
const qz = [
  ["fonksiyon", "<code>return</code> ne yapar?", ["Ekrana yazar", "Fonksiyondan değeri geri verip çıkar", "Döngüyü tekrarlar", "Değişkeni siler"], 1, "return fonksiyonu bitirir ve değeri çağıran yere verir."],
  ["fonksiyon", "<code>int topla(int a, int b);</code> satırına ne denir?", ["Çağrı", "Gövde", "Prototip", "Dizi"], 2, "Gövdesi olmayan, fonksiyonu tanıtan satır prototiptir."],
  ["fonksiyon", "Fonksiyon içinde parametre değiştirilirse (pointer yoksa) main'deki değişken…", ["Değişir", "Değişmez", "Sıfırlanır", "Silinir"], 1, "Parametreye değerin kopyası gider."],
  ["fonksiyon", "Değer döndürmeyen fonksiyonun tipi hangisidir?", ["int", "float", "void", "char"], 2, "void fonksiyon değer döndürmez."],
  ["pointer", "<code>int x=10; int *p=&x; *p=0;</code> sonrası x kaçtır?", ["10", "0", "x'in adresi", "Belirsiz"], 1, "*p, x'in kendisidir."],
  ["pointer", "<code>&x</code> nedir?", ["x'in değeri", "x'in adresi", "x'in karesi", "x'in tipi"], 1, "& adres alma operatörüdür."],
  ["pointer", "<code>int a[]={10,20,30}; int *p=a;</code> ise <code>*(p+2)</code> kaçtır?", ["12", "20", "30", "10"], 2, "p+2 üçüncü elemanı gösterir."],
  ["pointer", "<code>x=10, y=20; p=&x; y=*p; *p=5;</code> sonrası y kaçtır?", ["5", "10", "20", "0"], 1, "y = *p o anki değeri kopyaladı."],
  ["matris", "<code>int a[3][4];</code> kaç eleman tutar?", ["7", "12", "34", "16"], 1, "3 satır × 4 sütun."],
  ["matris", "Ana köşegenin <b>altındaki</b> elemanlar için koşul hangisidir?", ["i == j", "i < j", "i > j", "i + j == 0"], 2, "Altta satır numarası sütundan büyüktür."],
  ["matris", "Devrik matris için hangisi doğrudur?", ["b[i][j]=a[i][j]", "b[i][j]=a[j][i]", "b[i][j]=a[i][i]", "b[j][j]=a[i][j]"], 1, "Satır ve sütun yer değiştirir."],
  ["matris", "10×5'lik A matrisinin devriği kaç satır, kaç sütundur?", ["10×5", "5×10", "10×10", "5×5"], 1, "Boyutlar da yer değiştirir."],
];
export const EK_QZ = qz.map(([, ...s]) => s);
export const EK_QZ_KONU = qz.map(([k]) => k);
