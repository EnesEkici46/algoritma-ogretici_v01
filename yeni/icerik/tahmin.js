import { EK_TAHMIN } from "./ek.js";
// Tahmin et: ders programlarının değiştirilmiş halleri (2026-12-13, GPT/Codex ile; gerçek C'de sınandı). Anahtar: program kimliği.
export const TAHMIN = {
  "x-y-z-karesi-if-else-if": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int x, y, z, a;
  x = 3;
  y = 4;
  z = 5;
  a = 2;
  if (a == 1)
    printf("%d", x * x);
  else if (a == 2)
    printf("%d", (y - 1) * (y - 1));
  else if (a == 3)
    printf("%d", z * z);
  else
    printf("Hatali deger");
  getch();
}`,
    degisen: "İkinci seçimde y değerinin bir eksiğinin karesi alınıyor.",
  },
  "x-y-z-karesi-switch": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int x, y, z, a;
  x = 3;
  y = 4;
  z = 5;
  a = 3;
  switch (4 - a)
  {
    case 1:
      printf("%d", x * x);
      break;
    case 2:
      printf("%d", y * y);
      break;
    case 3:
      printf("%d", z * z);
      break;
    default:
      printf("Hatali deger");
  }
  getch();
}`,
    degisen: "Switch, dalı seçmek için 4 - a ifadesini kullanıyor.",
  },
  "parcali-f-x": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int x;
  float fx;
  x = 5;
  if (x > 5)
    fx = x + 7;
  else
    fx = (x + 2) / 5;
  printf("%f", fx);
  getch();
}`,
    degisen: "İlk dalın koşulu x > 5 olduğu için x değeri 5 olduğunda ikinci dal çalışıyor.",
  },
  "ucgen-alani": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int a = 5, h = 3;
  float alan;
  alan = (a * h) / 2.0;
  printf("%f", alan);
  getch();
}`,
    degisen: "Çarpım 2.0'a bölündüğü için alanın kesirli kısmı korunuyor.",
  },
  "x-y": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int x, y;
  x = 7;
  y = 5;
  printf("%d", x + y * 2);
  getch();
}`,
    degisen: "Toplama yapılmadan önce y ikiyle çarpılıyor.",
  },
  "v-60-aralik-sayma": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int v[60], i, S1 = 0, S2 = 0, S3 = 0;
  for (i = 0; i < 60; i += 5)
  {
    v[i] = 20 + i;
    if (v[i] >= 25 && v[i] <= 35)
      S1++;
    else if (v[i] >= 36 && v[i] <= 45)
      S2++;
    else if (v[i] >= 46 && v[i] < 50)
      S3++;
  }
  printf("%d %d %d", S1, S2, S3);
  getch();
}`,
    degisen: "Döngü indisi beşer arttığı için yalnızca 0, 5, 10 ve bu adımla ulaşılan diğer indisler işleniyor.",
  },
  "a-20-dizisi-toplami": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int girdiler[20] = {1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2};
  int girdiSirasi = 0;
  int i, a[20], T = 0;
  for (i = 0; i < 20; i++)
  {
    a[i] = girdiler[girdiSirasi++];
    if (i % 2 == 0)
      T = T + a[i];
  }
  printf("%d", T);
  getch();
}`,
    degisen: "Dizinin bütün elemanları okunuyor ve yalnızca çift indislerdekiler toplama katılıyor.",
  },
  "5-sayi-topla-while": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int girdiler[5] = {4, 2, 5, 1, 3};
  int girdiSirasi = 0;
  int x, T = 0, i = 0;
  while (i < 5)
  {
    x = girdiler[girdiSirasi++];
    if (i % 2 == 0)
      T = T + x;
    else
      T = T - x;
    i++;
  }
  printf("%d", T);
  getch();
}`,
    degisen: "Birinci, üçüncü ve beşinci sayılar eklenirken ikinci ve dördüncü sayılar çıkarılıyor.",
  },
  "5-sayi-topla-do-while": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int girdiler[5] = {4, 2, 5, 1, 3};
  int girdiSirasi = 0;
  int x, T = 0, i = 0;
  do
  {
    x = girdiler[girdiSirasi++];
    i++;
    if (i != 3)
      T = T + x;
  } while (i <= 4);
  printf("%d", T);
  getch();
}`,
    degisen: "Sayaç okumadan hemen sonra artırılıyor ve üçüncü girdi toplama katılmıyor.",
  },
  "5-sayi-topla-for": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int girdiler[5] = {4, 2, 5, 1, 3};
  int girdiSirasi = 0;
  int x, T = 0, i;
  for (i = 1; i <= 5; i++)
  {
    x = girdiler[girdiSirasi++];
    T = T + i * x;
  }
  printf("%d", T);
  getch();
}`,
    degisen: "Sayaç 1'den başlıyor ve her sayı kendi sıra numarasıyla çarpılıp toplama ekleniyor.",
  },
  "sifira-kadar-ortalama-do-while": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  float girdiler[4] = {4, 8, 6, 0};
  int girdiSirasi = 0;
  float x, T = 0;
  int S = 0;
  do
  {
    x = girdiler[girdiSirasi++];
    T = T + x;
    if (x != 0)
      S++;
  } while (x != 0);
  if (S > 0)
    printf("%f", T / S);
  else
    printf("Ortalama yok");
  getch();
}`,
    degisen: "Döngüyü bitiren sıfır ortalamanın paydasına katılmıyor.",
  },
  "sifira-kadar-ortalama-while": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  float girdiler[4] = {4, -2, 8, 0};
  int girdiSirasi = 0;
  float x = 1, T = 0;
  int S = 0;
  while (x != 0)
  {
    x = girdiler[girdiSirasi++];
    if (x > 0)
    {
      T = T + x;
      S++;
    }
  }
  if (S > 0)
    printf("%f", T / S);
  else
    printf("Ortalama yok");
  getch();
}`,
    degisen: "Sıfıra kadar okunan değerlerin yalnızca pozitif olanları ortalamaya katılıyor.",
  },
  "atama-ve-islem-onceligi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int a, b, c = 9, x;
  a = ++c;
  printf("%d %d\n", a, c);
  b = c++;
  printf("%d %d\n", b, c);
  x = (a = 15, a - 5);
  printf("%d %d", a, x);
  getch();
}`,
    degisen: "Ön ve son artırmanın yerleri değişiyor, virgül ifadesinin son işlemi de çıkarma oluyor.",
  },
  "bit-islemleri": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int a = 24, b = 12, c = 8;
  printf("%d %d %d\n%d %d", a & b, a | b, (a & b) ^ c, a >> 1, b << 1);
  getch();
}`,
    degisen: "XOR işleminde ilk operand a & b oluyor ve a sağa bir bit kaydırılıyor.",
  },
  "veri-tipleri-ve-bicim-belirtecleri": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int x = 5;
  float f = x / 2;
  char c = 'B';
  char ad[] = "Ahmet";
  printf("%d\n%.1f\n%c\n%s\n%o", x, f, c, ad, 26u);
  getch();
}`,
    degisen: "Ondalıklı değişkene tamsayı bölmesinin sonucu atanıyor, B harfi yazılıyor ve 26 sekizlik tabanda gösteriliyor.",
  },
  "iki-sayinin-toplami-ve-carpimi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int a, b;
  a = 3;
  b = 2;
  printf("%d\n", a + b);
  a = a + b;
  printf("%d", a * b);
  getch();
}`,
    degisen: "Toplam yazdırıldıktan sonra a'ya atanıyor ve çarpım bu yeni a değeriyle hesaplanıyor.",
  },
  "dairenin-alani-ve-cevresi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  float r, pi = 3.14f;
  r = 4;
  r = r / 2;
  printf("%.2f\n", pi * r * r);
  printf("%.2f", 2 * pi * r);
  getch();
}`,
    degisen: "Girilen değer çap kabul edilip ikiye bölünüyor ve sonuçlar iki ondalık basamakla yazılıyor.",
  },
  "uc-sinav-notunun-ortalamasi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  float not1, not2, not3;
  not1 = 60;
  not2 = 70;
  not3 = 85;
  printf("%.1f", (not1 + not2 + 2 * not3) / 4);
  getch();
}`,
    degisen: "Üçüncü sınav notu iki kat ağırlıkla ortalamaya giriyor ve sonuç bir ondalık basamakla yazılıyor.",
  },
  "dakikayi-saat-ve-dakikaya-cevirme": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int toplamDakika;
  toplamDakika = 145;
  toplamDakika = (toplamDakika / 15) * 15;
  printf("%d %d", toplamDakika / 60, toplamDakika % 60);
  getch();
}`,
    degisen: "Süre saat ve dakikaya ayrılmadan önce aşağıya doğru 15'in katına yuvarlanıyor.",
  },
  "cift-mi-tek-mi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int sayi;
  sayi = 7;
  if ((sayi + 1) % 2 == 0)
    printf("Cift");
  else
    printf("Tek");
  getch();
}`,
    degisen: "Teklik ve çiftlik denetimi girilen sayının bir fazlasına uygulanıyor.",
  },
  "uc-sayinin-en-buyugu": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int a, b, c;
  a = 4;
  b = 7;
  c = 2;
  if (b < a)
    a = b;
  if (c < a)
    a = c;
  printf("%d", a);
  getch();
}`,
    degisen: "Karşılaştırmalar küçüklük yönünde yapıldığı için en küçük sayı yazılıyor.",
  },
  "puani-harf-notuna-cevirme": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int puan;
  puan = 76;
  if (puan >= 90)
    printf("AA");
  else if (puan >= 75)
    printf("BA");
  else if (puan >= 70)
    printf("BB");
  else if (puan >= 60)
    printf("CC");
  else
    printf("FF");
  getch();
}`,
    degisen: "BA için gereken en düşük puan 80'den 75'e iniyor.",
  },
  "pozitif-negatif-veya-sifir": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int sayi;
  sayi = 5;
  sayi = sayi - 5;
  if (sayi > 0)
    printf("Pozitif");
  else if (sayi < 0)
    printf("Negatif");
  else
    printf("Sifir");
  getch();
}`,
    degisen: "İşaret belirlenmeden önce girilen sayıdan 5 çıkarılıyor.",
  },
  "yas-grubu-belirleme": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int yas;
  yas = 18;
  if (yas < 0)
    printf("Hatali yas");
  else if (yas < 13)
    printf("Cocuk");
  else if (yas < 18)
    printf("Genc");
  else
    printf("Yetiskin");
  getch();
}`,
    degisen: "Yetişkin grubunun alt sınırı 20'den 18'e iniyor.",
  },
  "kosullarla-dort-islem-hesap-makinesi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  float a, b;
  int secim;
  a = 8;
  b = 2;
  secim = 4;
  if (secim == 1)
    printf("%.2f", a + b);
  else if (secim == 2)
    printf("%.2f", a - b);
  else if (secim == 3)
    printf("%.2f", a * b);
  else if (secim == 4 && a != 0)
    printf("%.2f", b / a);
  else if (secim == 4)
    printf("Sifira bolme yapilamaz");
  else
    printf("Gecersiz islem kodu");
  getch();
}`,
    degisen: "Bölmede b, a'ya bölünüyor ve sıfır kontrolü a için yapılıyor.",
  },
  "gun-numarasindan-gun-adi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int gun;
  gun = 3;
  switch (gun)
  {
    case 1:
      printf("Pazar");
      break;
    case 2:
      printf("Pazartesi");
      break;
    case 3:
      printf("Sali");
      break;
    case 4:
      printf("Carsamba");
      break;
    case 5:
      printf("Persembe");
      break;
    case 6:
      printf("Cuma");
      break;
    case 7:
      printf("Cumartesi");
      break;
    default:
      printf("Hatali gun numarasi");
  }
  getch();
}`,
    degisen: "Gün numaraları pazar gününden başlayarak eşleştiriliyor.",
  },
  "ay-numarasindan-gun-sayisi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int ay, yil = 2024;
  ay = 2;
  switch (ay)
  {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      printf("31");
      break;
    case 4:
    case 6:
    case 9:
    case 11:
      printf("30");
      break;
    case 2:
      if (yil % 400 == 0 || (yil % 4 == 0 && yil % 100 != 0))
        printf("29");
      else
        printf("28");
      break;
    default:
      printf("Hatali ay numarasi");
  }
  getch();
}`,
    degisen: "Şubat'ın gün sayısı 2024 için yapılan artık yıl denetimine göre belirleniyor.",
  },
  "menuden-islem-secme": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int s1, s2, kod;
  s1 = 5;
  s2 = 2;
  kod = 2;
  switch (kod)
  {
    case 1:
      printf("%d", s1 + s2);
      break;
    case 2:
      printf("%d\n", s1 - s2);
    case 3:
      printf("%d", s1 * s2);
      break;
    default:
      printf("Hatali secim");
  }
  getch();
}`,
    degisen: "İkinci dalda break kaldırıldığı için farkın ardından çarpım da yazılıyor.",
  },
  "1-den-n-ye-kadar-sayilarin-toplami": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int n, i, toplam = 0;
  n = 7;
  for (i = 1; i <= n; i += 2)
    toplam += i;
  printf("%d", toplam);
  getch();
}`,
    degisen: "Döngü sayacı ikişer arttığı için 1'den N'ye kadar olan tek sayılar toplanıyor.",
  },
  "faktoriyel-hesaplama": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int n, i, faktoriyel = 1;
  n = 5;
  for (i = 1; i < n; i++)
    faktoriyel *= i;
  printf("%d", faktoriyel);
  getch();
}`,
    degisen: "Döngü i < n koşuluyla çalıştığı için son çarpan n - 1 oluyor.",
  },
  "bir-sayinin-carpim-tablosu": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int sayi, i;
  sayi = 3;
  for (i = 6; i >= 2; i -= 2)
    printf("%d\n", sayi * i);
  getch();
}`,
    degisen: "Çarpanlar 6'dan 2'ye doğru ikişer azalıyor ve her satırda çarpım yazılıyor.",
  },
  "asal-sayi-kontrolu": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int sayi, i, bolenSayisi = 0;
  sayi = 7;
  sayi = sayi + 1;
  for (i = 1; i <= sayi; i++)
    if (sayi % i == 0)
      bolenSayisi++;
  if (bolenSayisi == 2)
    printf("Asal");
  else
    printf("Asal degil");
  getch();
}`,
    degisen: "Bölenler sayılmadan önce girilen sayı bir artırılıyor.",
  },
  "sayinin-basamak-sayisini-bulma": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int sayi, basamak = 0;
  sayi = 13;
  do
  {
    sayi = sayi / 2;
    basamak++;
  } while (sayi != 0);
  printf("%d", basamak);
  getch();
}`,
    degisen: "Her turda ikiye bölündüğü için sayının ikilik tabandaki basamak sayısı bulunuyor.",
  },
  "sifir-girilene-kadar-sayilari-toplama": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int girdiler[5] = {2, 5, 4, 3, 0};
  int girdiSirasi = 0;
  int sayi, toplam = 0;
  do
  {
    sayi = girdiler[girdiSirasi++];
    if (sayi % 2 != 0)
      toplam = toplam + sayi;
  } while (sayi != 0);
  printf("%d", toplam);
  getch();
}`,
    degisen: "Sıfır girilene kadar okunan sayıların yalnızca tek olanları toplanıyor.",
  },
  "dizideki-5-sayinin-en-buyugu": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int girdiler[5] = {4, 9, 2, 8, 5};
  int girdiSirasi = 0;
  int dizi[5], i, enBuyuk = 0;
  for (i = 0; i < 5; i++)
  {
    dizi[i] = girdiler[girdiSirasi++];
    if (i == 0 || (i % 2 == 0 && dizi[i] > enBuyuk))
      enBuyuk = dizi[i];
  }
  printf("%d", enBuyuk);
  getch();
}`,
    degisen: "En büyük eleman yalnızca çift indislerde aranıyor.",
  },
  "dizi-elemanlarinin-ortalamasi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  float girdiler[5] = {2, 4, 6, 8, 15};
  int girdiSirasi = 0;
  float a[5], toplam = 0;
  int i;
  for (i = 0; i < 5; i++)
  {
    a[i] = girdiler[girdiSirasi++];
    if (i > 0 && i < 4)
      toplam = toplam + a[i];
  }
  printf("%.1f", toplam / 3);
  getch();
}`,
    degisen: "Ortalama dizinin ortasındaki üç eleman üzerinden hesaplanıyor.",
  },
  "aranan-sayinin-dizideki-tekrar-sayisi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int girdiler[6] = {4, 8, 4, 5, 4, 2};
  int girdiSirasi = 0;
  int sayilar[6], i, aranan, sayac = 0;
  for (i = 0; i < 6; i++)
    sayilar[i] = girdiler[girdiSirasi++];
  aranan = 4;
  for (i = 0; i < 6; i++)
    if (sayilar[i] == aranan)
    {
      sayac++;
      break;
    }
  printf("%d", sayac);
  getch();
}`,
    degisen: "İlk eşleşmede döngü bittiği için sayaç sayının dizide bulunup bulunmadığını gösteriyor.",
  },
  "diziyi-sondan-basa-dogru-yazdirma": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int girdiler[5] = {1, 2, 3, 4, 5};
  int girdiSirasi = 0;
  int dizi[5], i;
  for (i = 0; i < 5; i++)
    dizi[i] = girdiler[girdiSirasi++];
  for (i = 4; i >= 0; i -= 2)
    printf("%d\n", dizi[i]);
  getch();
}`,
    degisen: "Dizi sondan taranırken indis ikişer azaldığı için yalnızca 4, 2 ve 0 indisli elemanlar yazılıyor.",
  },
  "dizideki-cift-ve-tek-sayilari-sayma": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int girdiler[6] = {2, -3, 0, 4, 5, 7};
  int girdiSirasi = 0;
  int a[6], i, ciftAdet = 0, tekAdet = 0;
  for (i = 0; i < 6; i++)
  {
    a[i] = girdiler[girdiSirasi++];
    if (a[i] > 0 && a[i] % 2 == 0)
      ciftAdet++;
    else if (a[i] > 0)
      tekAdet++;
  }
  printf("%d %d", ciftAdet, tekAdet);
  getch();
}`,
    degisen: "Çift ve tek sayaçlarına yalnızca pozitif elemanlar katılıyor.",
  },
  "yildizlarla-dik-ucgen-cizimi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int n, satir, sutun;
  n = 4;
  for (satir = 1; satir <= n; satir++)
  {
    for (sutun = satir; sutun <= n; sutun++)
      printf("*");
    printf("\n");
  }
  getch();
}`,
    degisen: "İç döngü satır numarasından n'ye kadar ilerlediği için yıldız sayısı her satırda azalıyor.",
  },
  "5x5-carpim-tablosu-matrisi": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int i, j;
  for (i = 1; i <= 5; i++)
  {
    for (j = 3; j >= 1; j--)
    {
      if (j < 3)
        printf(" ");
      printf("%d", i * j);
    }
    printf("\n");
  }
  getch();
}`,
    degisen: "Çarpım tablosu beş satırda kalıyor ve sütun çarpanları 3'ten 1'e doğru sıralanıyor.",
  },
  "3x3-matrisin-esas-kosegen-toplami": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int girdiler[9] = {1, 2, 4, 3, 5, 6, 8, 7, 9};
  int girdiSirasi = 0;
  int i, j, toplam = 0;
  for (i = 0; i < 9; i++)
  {
    j = girdiler[girdiSirasi++];
    if (i / 3 + i % 3 == 2)
      toplam += j;
  }
  printf("%d", toplam);
  getch();
}`,
    degisen: "Satır ve sütun indislerinin toplamı 2 olduğunda yan köşegenin elemanı toplama ekleniyor.",
  },
  "bit-duzeyinde-mantiksal-islemler-ve-sola": {
    kod: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int a, b;
  a = 6;
  b = 3;
  printf("%d\n%d\n%d\n%d\n%d", a & b, a | b, a ^ b, (a & b) << 1, (a ^ b) << 2);
  getch();
}`,
    degisen: "Birinci sola kaydırma VE sonucuna, ikinci sola kaydırma XOR sonucuna uygulanıyor.",
  },
};
Object.assign(TAHMIN, EK_TAHMIN); // fonksiyon, pointer, matris
