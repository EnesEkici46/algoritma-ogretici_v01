// Konular ve sabit program kimlikleri. Kimlikler BİR KEZ üretildi (2026-12-11) ve DEĞİŞTİRİLMEZ:
// öğrencinin kaydı (aa2:p:<id>) bunlara bağlı. Görünen ad içerikten gelir; ad değişse de kimlik aynı kalır.
// kaynak: "DERS" | "SINAV_Y" (icerik/dersler.js), sira: o dizideki indeks. eskiAnahtar: eski sitenin localStorage anahtarı.
// tur: ders → konu sayfasında program kartı; zor/cikmis → konunun Sınav adımında kod sorusu.
// renk: jetonlar.css renk adı (maketteki konu renkleri); ikon: ikon/ikonlar.js sembol adı (i- öneksiz).
export const KONULAR = [
  { id: "giris", ad: "Giriş ve işlemler", renk: "camgobegi", ikon: "giris" },
  { id: "if", ad: "if / else if", renk: "mavi", ikon: "dal" },
  { id: "switch", ad: "switch", renk: "yesil", ikon: "switch" },
  { id: "dongu", ad: "Döngüler", renk: "mor", ikon: "dongu" },
  { id: "ic-ice", ad: "İç içe döngüler", renk: "pembe", ikon: "icice" },
  { id: "dizi", ad: "Diziler", renk: "turuncu", ikon: "dizi" },
  { id: "bit", ad: "Bit işlemleri", renk: "sari", ikon: "bit" },
];

export const PROGRAMLAR = [
  { id: "x-y-z-karesi-if-else-if", kaynak: "DERS", sira: 0, tur: "ders", konu: "if", eskiAnahtar: "yaz-x, y, z karesi (if / else if)" },
  { id: "x-y-z-karesi-switch", kaynak: "DERS", sira: 1, tur: "ders", konu: "switch", eskiAnahtar: "yaz-x, y, z karesi (switch)" },
  { id: "parcali-f-x", kaynak: "DERS", sira: 2, tur: "ders", konu: "if", eskiAnahtar: "yaz-Parçalı f(x)" },
  { id: "ucgen-alani", kaynak: "DERS", sira: 3, tur: "ders", konu: "giris", eskiAnahtar: "yaz-Üçgen alanı" },
  { id: "x-y", kaynak: "DERS", sira: 4, tur: "ders", konu: "giris", eskiAnahtar: "yaz-x + y" },
  { id: "v-60-aralik-sayma", kaynak: "DERS", sira: 5, tur: "ders", konu: "dizi", eskiAnahtar: "yaz-v[60] aralık sayma" },
  { id: "a-20-dizisi-toplami", kaynak: "DERS", sira: 6, tur: "ders", konu: "dizi", eskiAnahtar: "yaz-a[20] dizisi toplamı" },
  { id: "5-sayi-topla-while", kaynak: "DERS", sira: 7, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-5 sayı topla (while)" },
  { id: "5-sayi-topla-do-while", kaynak: "DERS", sira: 8, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-5 sayı topla (do-while)" },
  { id: "5-sayi-topla-for", kaynak: "DERS", sira: 9, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-5 sayı topla (for)" },
  { id: "sifira-kadar-ortalama-do-while", kaynak: "DERS", sira: 10, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-Sıfıra kadar ortalama (do-while)" },
  { id: "sifira-kadar-ortalama-while", kaynak: "DERS", sira: 11, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-Sıfıra kadar ortalama (while)" },
  { id: "atama-ve-islem-onceligi", kaynak: "DERS", sira: 12, tur: "ders", konu: "giris", eskiAnahtar: "yaz-Atama ve işlem önceliği" },
  { id: "bit-islemleri", kaynak: "DERS", sira: 13, tur: "ders", konu: "bit", eskiAnahtar: "yaz-Bit işlemleri" },
  { id: "veri-tipleri-ve-bicim-belirtecleri", kaynak: "DERS", sira: 14, tur: "ders", konu: "giris", eskiAnahtar: "yaz-Veri tipleri ve biçim belirteçleri" },
  { id: "iki-sayinin-toplami-ve-carpimi", kaynak: "DERS", sira: 15, tur: "ders", konu: "giris", eskiAnahtar: "yaz-İki sayının toplamı ve çarpımı" },
  { id: "dairenin-alani-ve-cevresi", kaynak: "DERS", sira: 16, tur: "ders", konu: "giris", eskiAnahtar: "yaz-Dairenin alanı ve çevresi" },
  { id: "uc-sinav-notunun-ortalamasi", kaynak: "DERS", sira: 17, tur: "ders", konu: "giris", eskiAnahtar: "yaz-Üç sınav notunun ortalaması" },
  { id: "dakikayi-saat-ve-dakikaya-cevirme", kaynak: "DERS", sira: 18, tur: "ders", konu: "giris", eskiAnahtar: "yaz-Dakikayı saat ve dakikaya çevirme" },
  { id: "cift-mi-tek-mi", kaynak: "DERS", sira: 19, tur: "ders", konu: "if", eskiAnahtar: "yaz-Çift mi tek mi?" },
  { id: "uc-sayinin-en-buyugu", kaynak: "DERS", sira: 20, tur: "ders", konu: "if", eskiAnahtar: "yaz-Üç sayının en büyüğü" },
  { id: "puani-harf-notuna-cevirme", kaynak: "DERS", sira: 21, tur: "ders", konu: "if", eskiAnahtar: "yaz-Puanı harf notuna çevirme" },
  { id: "pozitif-negatif-veya-sifir", kaynak: "DERS", sira: 22, tur: "ders", konu: "if", eskiAnahtar: "yaz-Pozitif, negatif veya sıfır" },
  { id: "yas-grubu-belirleme", kaynak: "DERS", sira: 23, tur: "ders", konu: "if", eskiAnahtar: "yaz-Yaş grubu belirleme" },
  { id: "kosullarla-dort-islem-hesap-makinesi", kaynak: "DERS", sira: 24, tur: "ders", konu: "if", eskiAnahtar: "yaz-Koşullarla dört işlem hesap makinesi" },
  { id: "gun-numarasindan-gun-adi", kaynak: "DERS", sira: 25, tur: "ders", konu: "switch", eskiAnahtar: "yaz-Gün numarasından gün adı" },
  { id: "ay-numarasindan-gun-sayisi", kaynak: "DERS", sira: 26, tur: "ders", konu: "switch", eskiAnahtar: "yaz-Ay numarasından gün sayısı" },
  { id: "menuden-islem-secme", kaynak: "DERS", sira: 27, tur: "ders", konu: "switch", eskiAnahtar: "yaz-Menüden işlem seçme" },
  { id: "1-den-n-ye-kadar-sayilarin-toplami", kaynak: "DERS", sira: 28, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-1'den N'ye kadar sayıların toplamı" },
  { id: "faktoriyel-hesaplama", kaynak: "DERS", sira: 29, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-Faktöriyel hesaplama" },
  { id: "bir-sayinin-carpim-tablosu", kaynak: "DERS", sira: 30, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-Bir sayının çarpım tablosu" },
  { id: "asal-sayi-kontrolu", kaynak: "DERS", sira: 31, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-Asal sayı kontrolü" },
  { id: "sayinin-basamak-sayisini-bulma", kaynak: "DERS", sira: 32, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-Sayının basamak sayısını bulma" },
  { id: "sifir-girilene-kadar-sayilari-toplama", kaynak: "DERS", sira: 33, tur: "ders", konu: "dongu", eskiAnahtar: "yaz-Sıfır girilene kadar sayıları toplama" },
  { id: "dizideki-5-sayinin-en-buyugu", kaynak: "DERS", sira: 34, tur: "ders", konu: "dizi", eskiAnahtar: "yaz-Dizideki 5 sayının en büyüğü" },
  { id: "dizi-elemanlarinin-ortalamasi", kaynak: "DERS", sira: 35, tur: "ders", konu: "dizi", eskiAnahtar: "yaz-Dizi elemanlarının ortalaması" },
  { id: "aranan-sayinin-dizideki-tekrar-sayisi", kaynak: "DERS", sira: 36, tur: "ders", konu: "dizi", eskiAnahtar: "yaz-Aranan sayının dizideki tekrar sayısı" },
  { id: "diziyi-sondan-basa-dogru-yazdirma", kaynak: "DERS", sira: 37, tur: "ders", konu: "dizi", eskiAnahtar: "yaz-Diziyi sondan başa doğru yazdırma" },
  { id: "dizideki-cift-ve-tek-sayilari-sayma", kaynak: "DERS", sira: 38, tur: "ders", konu: "dizi", eskiAnahtar: "yaz-Dizideki çift ve tek sayıları sayma" },
  { id: "yildizlarla-dik-ucgen-cizimi", kaynak: "DERS", sira: 39, tur: "ders", konu: "ic-ice", eskiAnahtar: "yaz-Yıldızlarla dik üçgen çizimi" },
  { id: "5x5-carpim-tablosu-matrisi", kaynak: "DERS", sira: 40, tur: "ders", konu: "ic-ice", eskiAnahtar: "yaz-5x5 çarpım tablosu matrisi" },
  { id: "3x3-matrisin-esas-kosegen-toplami", kaynak: "DERS", sira: 41, tur: "ders", konu: "ic-ice", eskiAnahtar: "yaz-3x3 matrisin esas köşegen toplamı" },
  { id: "bit-duzeyinde-mantiksal-islemler-ve-sola", kaynak: "DERS", sira: 42, tur: "ders", konu: "bit", eskiAnahtar: "yaz-Bit düzeyinde mantıksal işlemler ve sola kaydırma" },
  { id: "zor-sise-dolum-hatti", kaynak: "DERS", sira: 43, tur: "zor", konu: "dongu", eskiAnahtar: "yaz-Zor · Şişe dolum hattı" },
  { id: "zor-asansor-hatirlayicisi", kaynak: "DERS", sira: 44, tur: "zor", konu: "dongu", eskiAnahtar: "yaz-Zor · Asansör hatırlayıcısı" },
  { id: "zor-kucuk-otopark", kaynak: "DERS", sira: 45, tur: "zor", konu: "dizi", eskiAnahtar: "yaz-Zor · Küçük otopark" },
  { id: "zor-sera-termostati", kaynak: "DERS", sira: 46, tur: "zor", konu: "dongu", eskiAnahtar: "yaz-Zor · Sera termostatı" },
  { id: "cikmis-dizi-siralama", kaynak: "SINAV_Y", sira: 0, tur: "cikmis", konu: "dizi", eskiAnahtar: "yaz-Çıkmış · Dizi sıralama" },
  { id: "cikmis-20x20-iki-boyutlu-dizi", kaynak: "SINAV_Y", sira: 1, tur: "cikmis", konu: "ic-ice", eskiAnahtar: "yaz-Çıkmış · 20x20 iki boyutlu dizi" },
  { id: "cikmis-yildizdan-baklava", kaynak: "SINAV_Y", sira: 2, tur: "cikmis", konu: "ic-ice", eskiAnahtar: "yaz-Çıkmış · Yıldızdan baklava" },
  { id: "cikmis-sayi-kadar-yazdir", kaynak: "SINAV_Y", sira: 3, tur: "cikmis", konu: "ic-ice", eskiAnahtar: "yaz-Çıkmış · Sayı kadar yazdır" },
  { id: "cikmis-kapi-sensoru-eve-kac-kisi-girdi", kaynak: "SINAV_Y", sira: 4, tur: "cikmis", konu: "dongu", eskiAnahtar: "yaz-Çıkmış · Kapı sensörü: eve kaç kişi girdi?" },
  { id: "cikmis-kasiyer-bandi", kaynak: "SINAV_Y", sira: 5, tur: "cikmis", konu: "dongu", eskiAnahtar: "yaz-Çıkmış · Kasiyer bandı" },
  { id: "cikmis-kargo-bandi-a-ve-b-kutulari", kaynak: "SINAV_Y", sira: 6, tur: "cikmis", konu: "dongu", eskiAnahtar: "yaz-Çıkmış · Kargo bandı: A ve B kutuları" },
  { id: "cikmis-zincir-atama-e-kac-olur", kaynak: "SINAV_Y", sira: 7, tur: "cikmis", konu: "giris", eskiAnahtar: "yaz-Çıkmış · Zincir atama: e kaç olur?" },
  { id: "cikmis-char-ile-harf-yazdirma", kaynak: "SINAV_Y", sira: 8, tur: "cikmis", konu: "giris", eskiAnahtar: "yaz-Çıkmış · char ile harf yazdırma" },
  { id: "cikmis-int-float-toplama", kaynak: "SINAV_Y", sira: 9, tur: "cikmis", konu: "giris", eskiAnahtar: "yaz-Çıkmış · int + float toplama" },
  { id: "cikmis-3-sayi-oku-ve-yazdir", kaynak: "SINAV_Y", sira: 10, tur: "cikmis", konu: "dizi", eskiAnahtar: "yaz-Çıkmış · 3 sayı oku ve yazdır" },
  { id: "cikmis-diziyi-tersten-yazdir", kaynak: "SINAV_Y", sira: 11, tur: "cikmis", konu: "dizi", eskiAnahtar: "yaz-Çıkmış · Diziyi tersten yazdır" },
  { id: "cikmis-diziyi-k-ile-carp-b-dizisi", kaynak: "SINAV_Y", sira: 12, tur: "cikmis", konu: "dizi", eskiAnahtar: "yaz-Çıkmış · Diziyi k ile çarp (B dizisi)" },
  { id: "cikmis-en-kucuk-ve-en-buyuk-deger-sirasi", kaynak: "SINAV_Y", sira: 13, tur: "cikmis", konu: "dizi", eskiAnahtar: "yaz-Çıkmış · En küçük ve en büyük değer + sırası" },
  { id: "cikmis-tek-ve-cift-sayilari-ayir-b-c-dizileri", kaynak: "SINAV_Y", sira: 14, tur: "cikmis", konu: "dizi", eskiAnahtar: "yaz-Çıkmış · Tek ve çift sayıları ayır (b, c dizileri)" },
  { id: "cikmis-ortalamadan-buyuk-notlar", kaynak: "SINAV_Y", sira: 15, tur: "cikmis", konu: "dizi", eskiAnahtar: "yaz-Çıkmış · Ortalamadan büyük notlar" },
];

export const SERBEST_ESKI_ANAHTAR = "yaz-Serbest deneme · kendi kodun";
export const SEMA_ESKI_ANAHTAR = "akis-tuval2";

// Mini sınav (QZ) sorularının konusu: QZ_KONU[i] = QZ[i]'nin konusu. ÖNERİ, onay bekliyor (2026-12-11).
// 15 ve 16 akış diyagramı sorusu: şekil sorusu olduğu için girdi→giris, döngü→dongu konusuna kondu.
export const QZ_KONU = [
  "giris", "giris", "giris", "giris", "giris", "giris", "giris", "giris", // 0-7 biçim belirteci, tür, scanf sırası, atama, ++
  "if", "if",                                                             // 8-9 else if, parçalı f(x)
  "giris",                                                                // 10 int bölmesi → float
  "switch",                                                               // 11 break
  "dongu", "dongu", "dongu",                                              // 12-14 while/do-while, for sayısı, toplam başlangıcı
  "giris", "dongu",                                                       // 15-16 akış diyagramı: giriş şekli, döngü şekli
  "bit", "bit", "bit", "bit", "bit",                                      // 17-21 & | ^ >> ikilik
  "dongu",                                                                // 22 do-while ortalama
];

// Görselli/3B soruların (eski "Sınava hazırlan → Görselli sorular", 20 adet) hepsi bir çıkmış ya da zor
// programın animasyonlu hâli; başlıklar aynı. Konuları o programdan gelir: GORSELLI[eski başlık] = program kimliği.
export const GORSELLI = {
  "Dizi sıralama": "cikmis-dizi-siralama",
  "20x20 iki boyutlu dizi": "cikmis-20x20-iki-boyutlu-dizi",
  "Yıldızdan baklava": "cikmis-yildizdan-baklava",
  "Sayı kadar yazdır": "cikmis-sayi-kadar-yazdir",
  "Kapı sensörü: eve kaç kişi girdi?": "cikmis-kapi-sensoru-eve-kac-kisi-girdi",
  "Kasiyer bandı": "cikmis-kasiyer-bandi",
  "Kargo bandı": "cikmis-kargo-bandi-a-ve-b-kutulari",
  "Zincir atama: e kaç olur?": "cikmis-zincir-atama-e-kac-olur",
  "char ile harf yazdırma": "cikmis-char-ile-harf-yazdirma",
  "int + float toplama": "cikmis-int-float-toplama",
  "3 sayı oku ve yazdır": "cikmis-3-sayi-oku-ve-yazdir",
  "Diziyi tersten yazdır": "cikmis-diziyi-tersten-yazdir",
  "Diziyi k ile çarp (B dizisi)": "cikmis-diziyi-k-ile-carp-b-dizisi",
  "En küçük ve en büyük değer + sırası": "cikmis-en-kucuk-ve-en-buyuk-deger-sirasi",
  "Tek ve çift sayıları ayır (b, c dizileri)": "cikmis-tek-ve-cift-sayilari-ayir-b-c-dizileri",
  "Ortalamadan büyük notlar": "cikmis-ortalamadan-buyuk-notlar",
  "Şişe dolum hattı": "zor-sise-dolum-hatti",
  "Asansör hatırlayıcısı": "zor-asansor-hatirlayicisi",
  "Küçük otopark": "zor-kucuk-otopark",
  "Sera termostatı": "zor-sera-termostati",
};
