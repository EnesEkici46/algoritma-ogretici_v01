// Yeni başlayan için sade anlatım (2026-12-14). index.js bunu programların eski metninin üstüne koyar.
export const ANLATIM = {
 "x-y-z-karesi-if-else-if": {
  "not": "<h3>Sayı Karesi Hesaplama</h3><p>Üç sayı ve bir seçim numarası girersin. Program seçtiğin sayının karesini ekrana yazar. Geçersiz bir numara girersen uyarı verir.</p><p>Kod, <code>if</code> ve <code>else if</code> ile <code>a</code> değişkeninin 1, 2 veya 3 olup olmadığını sırayla kontrol eder. Bu karar yapısına <b>koşul</b> denir.</p><p>Örneğin <code>a==2</code> doğruysa <code>y*y</code> hesaplanır ve ekrana basılır. Hiçbiri uymazsa <code>else</code> çalışır ve <code>Hatali deger</code> yazar.</p>",
  "detay": {
   "ozet": "Üç tam sayı ve bir seçim alıp seçilen sayının karesini ekrana yazdırırsın.",
   "girdi": "Önce x, y, z tam sayıları, sonra 1, 2 veya 3 olan seçim (a).",
   "adimlar": [
    "x, y, z ve a tam sayılarını tanımla.",
    "scanf ile üç sayıyı ve ardından a seçimini oku.",
    "if ve else if ile a değerini 1, 2 ve 3 ile karşılaştır.",
    "Seçilen sayının karesini, geçersizse Hatali deger yazdır."
   ],
   "cikti": "Yalnız kare sonucu (örneğin 16) ya da geçersiz seçimde Hatali deger.",
   "ornek": "Girdi: 3 4 5 2 → Ekran: 16",
   "dikkat": "Eşitlik kontrolünde tek = değil, çift == kullan."
  }
 },
 "x-y-z-karesi-switch": {
  "not": "<h3>Kare Hesaplama</h3><p>Üç sayı ve bir seçim numarası girersin. Program seçimine göre ilgili sayının karesini hesaplar. Otomatta bir tuşa basınca yalnız o ürünün gelmesi gibi, seçilen numaraya karşılık gelen kod çalışır.</p><p><code>switch(a)</code> satırı, <code>a</code> değişkeninin değerine göre doğru <code>case</code> bloğuna atlar. Bu çoklu seçim yapısına <b>switch-case</b> denir.</p><p>Her seçeneğin sonundaki <code>break</code> komutu, iş bitince yapıdan çıkmayı sağlar. <code>default</code> ise 1, 2 veya 3 dışındaki değerlerde <code>Hatali deger</code> yazar.</p>",
  "detay": {
   "ozet": "Üç tam sayı ve bir seçim alıp switch yapısıyla seçilen sayının karesini yazdırırsın.",
   "girdi": "Önce x, y, z tam sayıları, sonra 1, 2 veya 3 olan seçim (a).",
   "adimlar": [
    "x, y, z ve a tam sayılarını tanımla ve oku.",
    "switch(a) yapısını aç.",
    "case 1, case 2 ve case 3 içinde ilgili kareyi yazdır.",
    "Her case sonuna break ekle.",
    "default bölümünde Hatali deger yazdır."
   ],
   "cikti": "Yalnız kare sonucu (örneğin 25) ya da geçersiz seçimde Hatali deger.",
   "ornek": "Girdi: 3 4 5 3 → Ekran: 25",
   "dikkat": "break yazmayı unutursan alttaki case satırları da çalışır."
  }
 },
 "parcali-f-x": {
  "not": "<h3>Parçalı Fonksiyon</h3><p>Bir tam sayı girersin ve program bu sayının büyüklüğüne göre iki farklı formülden birini seçer. Kargo ücretinin ağırlığa göre değişmesi gibi, girilen sayıya göre farklı bir hesap yapılır.</p><p><code>if(x>=5)</code> satırı, sayının 5 veya daha büyük olup olmadığını kontrol eder. Doğruysa <code>fx=x+7;</code> çalışır, değilse <code>else</code> kolundaki <code>fx=(x+2)/5;</code> çalışır.</p><p>Sonuç ondalıklı sayı tutan <code>float</code> türündeki <code>fx</code> değişkeninde saklanır ve <code>%f</code> ile ekrana yazılır.</p>",
  "detay": {
   "ozet": "Girilen x tam sayısının 5'ten büyük veya küçük olmasına göre iki formülden birini uygularsın.",
   "girdi": "Tek bir tam sayı (x).",
   "adimlar": [
    "int türünde x ve float türünde fx tanımla.",
    "scanf ile x değerini oku.",
    "x >= 5 ise fx = x + 7, değilse fx = (x + 2) / 5 hesapla.",
    "fx sonucunu %f ile yazdır."
   ],
   "cikti": "Ondalıklı biçimde tek sayı (örneğin 15.000000).",
   "ornek": "Girdi: 8 (x) → Ekran: 15.000000",
   "dikkat": "x ve 5 tam sayı olduğu için (x+2)/5 işleminde küsurat atılır."
  }
 },
 "ucgen-alani": {
  "not": "<h3>Üçgen Alanı Hesabı</h3><p>Üçgenin tabanını ve yüksekliğini girersin. Program bunları çarpıp 2'ye bölerek alanı bulur.</p><p><code>a</code> ve <code>h</code> tam sayıdır, <code>alan</code> ise ondalıklı sayı (<b>float</b>) olarak tanımlanır. <code>alan=(a*h)/2;</code> satırı hesabı yapar.</p><p>Burada <code>a</code>, <code>h</code> ve <code>2</code> tam sayı olduğu için bölme işlemi küsuratı atar (buna <b>tam sayı bölmesi</b> denir). Sonuç <code>%f</code> ile yazıldığı için ekranda virgülden sonra sıfırlar görünür.</p>",
  "detay": {
   "ozet": "Taban (a) ve yükseklik (h) tam sayılarını alıp üçgenin alanını hesaplayarak yazdırırsın.",
   "girdi": "Önce taban (a), sonra yükseklik (h) tam sayısı.",
   "adimlar": [
    "int türünde a, h ve float türünde alan tanımla.",
    "scanf ile a ve h değerlerini oku.",
    "(a * h) / 2 sonucunu alan değişkenine ata.",
    "alan değerini %f ile yazdır."
   ],
   "cikti": "Ondalıklı biçimde alan değeri (örneğin 12.000000).",
   "ornek": "Girdi: 6 4 → Ekran: 12.000000",
   "dikkat": "Tam sayıların bölünmesi küsuratı atar; buçuklu sonuç için 2 yerine 2.0 gerekir."
  }
 },
 "x-y": {
  "not": "<h3>Sayı Toplama</h3><p>Klavyeden iki tam sayı girersin. Program bu iki sayıyı toplayıp sonucu ekrana yazar.</p><p><code>int x,y;</code> satırı iki tam sayı saklamak için bellek alanı (<b>değişken</b>) açar. <code>scanf</code> komutu girdiğin sayıları <code>x</code> ve <code>y</code> içine yerleştirir.</p><p>Toplama işlemi ayrı bir değişkene atılmadan doğrudan <code>printf</code> içinde <code>x+y</code> olarak hesaplanır. <code>%d</code> yerine bu toplam yazılır.</p>",
  "detay": {
   "ozet": "Klavyeden iki tam sayı okuyup toplamını ekrana yazdırırsın.",
   "girdi": "Önce x, sonra y olmak üzere iki tam sayı.",
   "adimlar": [
    "x ve y tam sayı değişkenlerini tanımla.",
    "scanf ile x ve y değerlerini oku.",
    "printf içinde x + y toplamını z=x+y=%d biçiminde yazdır."
   ],
   "cikti": "z=x+y= metni ve hemen yanında toplam (örneğin z=x+y=12).",
   "ornek": "Girdi: 7 5 → Ekran: z=x+y=12",
   "dikkat": "scanf içinde değişkenlerin başına & işaretini koymayı unutma."
  }
 },
 "v-60-aralik-sayma": {
  "not": "<h3>Aralık Sayma</h3><p>Program 20'den 79'a kadar 60 sayı üretir. Bu sayıların kaç tanesinin belirlenen üç aralıkta olduğunu ayrı ayrı sayar.</p><p>Sayılar <code>v[60]</code> içinde tutulur; aynı türden verileri yan yana saklayan bu yapıya <b>dizi</b> denir. <code>for</code> ile 0'dan 59'a kadar her sıraya <code>20+i</code> yazılır.</p><p>Aynı turda <code>if</code> ve <code>else if</code> ile sayının 25-35, 36-45 veya 46-49 arasında olup olmadığına bakılır. Uyan aralığın sayacı (<code>S1</code>, <code>S2</code> veya <code>S3</code>) bir artırılır.</p>",
  "detay": {
   "ozet": "60 elemanlı diziye 20'den 79'a kadar sayıları yerleştirip üç farklı aralıktaki adetleri sayarsın.",
   "girdi": "Klavyeden girdi yok.",
   "adimlar": [
    "v[60] dizisini, i değişkenini ve sıfırdan başlayan S1, S2, S3 sayaçlarını tanımla.",
    "for döngüsüyle her v[i] elemanına 20 + i değerini ata.",
    "if ve else if koşullarıyla sayının hangi aralıkta olduğunu bulup ilgili sayacı artır.",
    "S1, S2 ve S3 değerlerini aralarında boşlukla yazdır."
   ],
   "cikti": "Aralarında tek boşluk olan üç tam sayı (11 10 4).",
   "ornek": "Girdi yok → Ekran: 11 10 4",
   "dikkat": "Üçüncü aralık v[i]<50 olduğu için 50 sayısını sayaca katma."
  }
 },
 "a-20-dizisi-toplami": {
  "not": "<h3>Dizi Toplamı</h3><p>Klavyeden 20 tam sayı girersin. Program hepsini saklar ve toplamlarını ekrana yazar. Yan yana duran numaralı dolaplar gibi, 20 sayıyı tek bir ad altında sırayla saklarsın.</p><p><code>a[20]</code> bir <b>dizi</b>, köşeli parantez içindeki <code>i</code> ise sıra numarasıdır (buna <b>indis</b> denir). C dilinde sıra numaraları 0'dan başlar ve 19'da biter.</p><p>Tek bir <code>for</code> döngüsü içinde her sayı <code>scanf</code> ile okunur ve hemen <code>T=T+a[i];</code> satırıyla toplama eklenir.</p>",
  "detay": {
   "ozet": "20 tam sayıyı diziye okuyup aynı döngü içinde toplamlarını hesaplayarak yazdırırsın.",
   "girdi": "Ardışık 20 tam sayı.",
   "adimlar": [
    "i değişkenini, a[20] dizisini ve T = 0 toplam değişkenini tanımla.",
    "for döngüsünü i = 0 ile i < 20 arasında kur.",
    "Her turda a[i] değerini oku ve T = T + a[i] ile toplama ekle.",
    "Döngü bitince T değerini yazdır."
   ],
   "cikti": "Yalnız toplam değeri (örneğin 210).",
   "ornek": "Girdi: 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 → Ekran: 210",
   "dikkat": "T değişkenine başta 0 vermezsen bellekten rastgele sayı gelir."
  }
 },
 "5-sayi-topla-while": {
  "not": "<h3>While Döngüsü</h3><p>Beş tam sayı girersin ve program bunların toplamını bulur. Kovayı dolana kadar suyla doldurmak gibi, koşul bozulana kadar aynı işlem sürer.</p><p><code>while(i&lt;5)</code> satırı, <code>i</code> değeri 5'ten küçük olduğu sürece süslü parantez içindeki kodları tekrarlar. Bu tekrar yapısına <b>döngü</b> denir.</p><p>Her turda yeni bir <code>x</code> okunur, <code>T</code> toplamına eklenir ve <code>i++</code> ile <b>sayaç</b> bir artırılır. <code>i</code> değeri 5 olunca döngü biter ve sonuç yazılır.</p>",
  "detay": {
   "ozet": "while döngüsü kullanarak 5 tam sayıyı okuyup toplamını ekrana yazdırırsın.",
   "girdi": "Sırasıyla 5 tam sayı.",
   "adimlar": [
    "x değişkenini tanımla, T ve i değerlerini 0 yap.",
    "while(i < 5) döngüsünü başlat.",
    "Her turda x sayısını oku, T üzerine ekle ve i değerini 1 artır.",
    "Döngü bitince toplam sonucu=%d biçiminde T değerini yazdır."
   ],
   "cikti": "toplam sonucu= metni ve yanında toplam (örneğin toplam sonucu=66).",
   "ornek": "Girdi: 4 8 15 16 23 → Ekran: toplam sonucu=66",
   "dikkat": "Döngü içinde i++ yazmayı unutursan program sonsuz döngüye girer."
  }
 },
 "5-sayi-topla-do-while": {
  "not": "<h3>5 sayı toplayan program</h3><p>Beş tam sayı girersin ve program toplamlarını ekrana yazar. İşlem önce yapılır, devam edip etmeyeceğine en sonda bakılır.</p><p><code>do { ... } while(i&lt;=4);</code> yapısı, kod bloğunu en az bir kez çalıştıran bir <b>döngü</b> türüdür. <code>i</code> sıfırdan başlar ve 0, 1, 2, 3, 4 değerleri için 5 kez döner.</p><p>Her turda girilen <code>x</code> sayısı <code>T</code> toplamına eklenir ve <code>i++</code> ile sayaç artar. <code>i</code> 5 olduğunda koşul bozulur ve toplam yazdırılır.</p>",
  "detay": {
   "ozet": "do-while döngüsüyle 5 tam sayıyı okuyup toplamını ekrana yazdırırsın.",
   "girdi": "Sırasıyla 5 tam sayı.",
   "adimlar": [
    "x değişkenini tanımla, T ve i değerlerini 0 yap.",
    "do-while(i <= 4) döngüsünü kur.",
    "Her turda x değerini oku, T toplamına ekle ve i değerini 1 artır.",
    "Döngü bitince toplam sonucu=%d biçiminde sonucu yazdır."
   ],
   "cikti": "toplam sonucu= metni ve yanında toplam (örneğin toplam sonucu=66).",
   "ornek": "Girdi: 4 8 15 16 23 → Ekran: toplam sonucu=66",
   "dikkat": "while(i<=4); satırının sonuna noktalı virgül (;) koymayı unutma."
  }
 },
 "5-sayi-topla-for": {
  "not": "<h3>Sayı Toplama</h3><p>Beş tam sayı girersin ve program bunları toplar. Kaç kez tekrar yapılacağı baştan belliyse en düzenli yol bu yapıdır.</p><p><code>for(i=0;i&lt;5;i++)</code> satırı başlangıcı, bitiş koşulunu ve artışı tek yerde toplar. Buna <b>for döngüsü</b> denir.</p><p>Her turda <code>scanf</code> ile okunan <code>x</code> sayısı <code>T</code> üzerine eklenir. Beş tur bitince <code>printf</code> toplamı ekrana yazar.</p>",
  "detay": {
   "ozet": "for döngüsüyle 5 tam sayıyı okuyup toplamını ekrana yazdırırsın.",
   "girdi": "Sırasıyla 5 tam sayı.",
   "adimlar": [
    "x, i değişkenlerini ve T = 0 toplamını tanımla.",
    "for(i = 0; i < 5; i++) döngüsünü başlat.",
    "Her turda x sayısını oku ve T = T + x ile topla.",
    "Döngü bitince toplam sonucu=%d biçiminde T değerini yazdır."
   ],
   "cikti": "toplam sonucu= metni ve yanında toplam (örneğin toplam sonucu=66).",
   "ornek": "Girdi: 4 8 15 16 23 → Ekran: toplam sonucu=66",
   "dikkat": "T = 0 atamasını döngünün içinde yaparsan her turda toplam sıfırlanır."
  }
 },
 "sifira-kadar-ortalama-do-while": {
  "not": "<h3>Do-While İle Ortalama</h3><p>İstediğin kadar sayı girersin, 0 girdiğinde program durur ve ortalamayı yazar. Kaç sayı gireceğin baştan belli değildir.</p><p><code>do-while</code> döngüsü <code>x!=0</code> koşulu doğru olduğu sürece devam eder. Her turda girilen <code>x</code> sayısı <code>T</code> toplamına eklenir ve <code>S++</code> ile adet sayılır.</p><p>Son girdiğin 0 değeri de <code>S</code> sayacını bir artırır. Döngü bitince <code>T/S</code> hesaplanır ve <code>%f</code> ile ondalıklı olarak yazılır.</p>",
  "detay": {
   "ozet": "0 girilene kadar sayıları okuyup tüm girilenlerin ortalamasını ekrana yazdırırsın.",
   "girdi": "İstediğin kadar ondalıklı veya tam sayı, en sonda bitirmek için 0.",
   "adimlar": [
    "float türünde x ve T = 0, int türünde S = 0 tanımla.",
    "do-while(x != 0) döngüsünü başlat.",
    "Her turda x değerini oku, T üzerine ekle ve S sayacını 1 artır.",
    "Döngü bitince T / S sonucunu %f ile yazdır."
   ],
   "cikti": "Ondalıklı biçimde ortalama (örneğin 4.500000).",
   "ornek": "Girdi: 4 8 6 0 → Ekran: 4.500000",
   "dikkat": "T değişkenini float yapmazsan T / S bölmesi küsuratı atar."
  }
 },
 "sifira-kadar-ortalama-while": {
  "not": "<h3>Bayrak Değişkeni</h3><p>0 girene kadar sayılar yazarsın, ardından program ortalamayı ekrana basar. <code>while</code> döngüsü koşula en başta baktığı için içeri girebilmek üzere bir başlangıç değeri gerekir.</p><p>Bu yüzden <code>x</code> değişkenine başta <code>1</code> verilir. <code>while(x!=0)</code> koşulu böylece ilk turda doğru çıkar ve döngü başlar.</p><p>Her turda yeni <code>x</code> okunur, <code>T</code> toplamına eklenir ve <code>S</code> bir artar. 0 girdiğinde o da <code>S</code> sayacına eklenir, sonra döngü durur ve <code>T/S</code> yazdırılır.</p>",
  "detay": {
   "ozet": "x değişkenini 1 ile başlatarak 0 girilene kadar sayıları okur ve ortalamasını yazdırırsın.",
   "girdi": "İstediğin kadar sayı ve bitirmek için en sonda 0.",
   "adimlar": [
    "float x = 1, T = 0 ve int S = 0 değişkenlerini tanımla.",
    "while(x != 0) döngüsünü başlat.",
    "Her turda x sayısını oku, T üzerine ekle ve S sayacını 1 artır.",
    "Döngü bitince T / S sonucunu %f ile yazdır."
   ],
   "cikti": "Ondalıklı biçimde ortalama (örneğin 4.500000).",
   "ornek": "Girdi: 4 8 6 0 → Ekran: 4.500000",
   "dikkat": "x değişkenine başta 0 verirsen while döngüsü hiç çalışmaz."
  }
 },
 "atama-ve-islem-onceligi": {
  "not": "<h3>Atama ve İşlem Önceliği</h3><p>Bir sayıyı 1 artıran <code>++</code> işaretinin yeri sonucu değiştirir. Etiketi okuyup sonra zam yapmak ile önce zam yapıp sonra okumak arasındaki fark gibidir.</p><p><code>a=c++;</code> satırında önce <code>c</code> değeri (9) <code>a</code> değişkenine verilir, sonra <code>c</code> 10 olur. <code>b=++c;</code> satırında ise önce <code>c</code> 11 yapılır, sonra <code>b</code> değişkenine atanır.</p><p><code>x=(a=15,a+5);</code> satırında virgül sol taraftaki <code>a=15</code> işini bitirir, sonra sağdaki <code>a+5</code> sonucunu (20) <code>x</code> değişkenine verir. Bu çalışma sırasına <b>işlem önceliği</b> denir.</p>",
  "detay": {
   "ozet": "Sondan artırma, önden artırma ve virgül işleminin değişken değerlerini nasıl değiştirdiğini ekrana yazdırırsın.",
   "girdi": "Klavyeden girdi yok.",
   "adimlar": [
    "a, b, c = 9 ve x tam sayılarını tanımla.",
    "a = c++ işlemini yapıp a ve c değerlerini yazdır.",
    "b = ++c işlemini yapıp b ve c değerlerini yazdır.",
    "x = (a = 15, a + 5) işlemini yapıp a ve x değerlerini yazdır."
   ],
   "cikti": "Üç satırda degisken=deger biçiminde sonuçlar.",
   "ornek": "Girdi yok → Ekran: a=9 c=10\nb=11 c=11\na=15 x=20",
   "dikkat": "c++ önce eski değeri kullanır, ++c ise önce artırır."
  }
 },
 "bit-islemleri": {
  "not": "<h3>Bit Operatörleri</h3><p>Bilgisayar tüm sayıları 0 ve 1 olarak saklar. Bu program sayıları doğrudan 0 ve 1 basamakları (<b>bit</b>) üzerinden işler. Yan yana duran elektrik anahtarlarını tek tek açıp kapatmak gibidir.</p><p><code>&</code> (VE), <code>|</code> (VEYA) ve <code>^</code> (ÖZEL VEYA) işaretleri iki sayının aynı sıradaki bitlerini karşılaştırır. <code>24 & 12</code> sonucu 8, <code>24 | 12</code> sonucu 28, <code>12 ^ 8</code> sonucu 4 çıkar.</p><p><code>a>>2</code> bitleri 2 basamak sağa kaydırır ve 24 sayısını 6 yapar. <code>b&lt;&lt;1</code> bitleri 1 basamak sola kaydırır ve 12 sayısını 24 yapar.</p>",
  "detay": {
   "ozet": "a, b ve c sayıları üzerinde bit düzeyinde mantık ve kaydırma işlemleri yapıp sonuçları yazdırırsın.",
   "girdi": "Klavyeden girdi yok.",
   "adimlar": [
    "a = 24, b = 12 ve c = 8 tam sayılarını tanımla.",
    "a & b, a | b ve b ^ c işlemlerini hesapla.",
    "a >> 2 ve b << 1 kaydırma işlemlerini hesapla.",
    "İlk üç sonucu üst satıra, son iki sonucu alt satıra yazdır."
   ],
   "cikti": "İlk satırda 8 28 4, ikinci satırda 6 24.",
   "ornek": "Girdi yok → Ekran: 8 28 4\n6 24",
   "dikkat": "Bit operatörleri tek işaretlidir (&, |); koşul işaretleriyle (&&, ||) karıştırma."
  }
 },
 "veri-tipleri-ve-bicim-belirtecleri": {
  "not": "<h3>Veri Tipleri</h3><p>Tam sayı, ondalıklı sayı, tek harf ve kelime bellekte farklı türlerde saklanır. Sıvıyı şişeye, kitabı rafa koymak gibi, her veri türü (<b>veri tipi</b>) kendi kutusunda saklanır.</p><p>Kodda tam sayı için <code>int</code>, ondalıklı sayı için <code>float</code>, tek harf için <code>char</code> ve metin için <code>char ad[]</code> kullanılır.</p><p><code>printf</code> içinde her türün özel bir kodu (<b>biçim belirteci</b>) vardır: tam sayı <code>%d</code>, ondalıklı <code>%f</code>, harf <code>%c</code>, metin <code>%s</code> ve onaltılık taban <code>%x</code> ile yazılır.</p>",
  "detay": {
   "ozet": "Farklı veri tiplerindeki değişkenleri ve 26 sayısının onaltılık karşılığını uygun biçim belirteçleriyle yazdırırsın.",
   "girdi": "Klavyeden girdi yok.",
   "adimlar": [
    "x = 5, f = 3.16, c = 'A' ve ad[] = \"Ahmet\" değişkenlerini tanımla.",
    "Her değişken için sırasıyla %d, %f, %c, %s ve 26 için %x kullan.",
    "Aralarına \\n koyarak her sonucu yeni satıra yazdır."
   ],
   "cikti": "Alt alta 5 satır: 5, 3.160000, A, Ahmet, 1a.",
   "ornek": "Girdi yok → Ekran:\n5\n3.160000\nA\nAhmet\n1a",
   "dikkat": "Tek karakter için tek tırnak ('A'), metin için çift tırnak (\"Ahmet\") ve [] kullan."
  }
 },
 "iki-sayinin-toplami-ve-carpimi": {
  "not": "<h3>Sayı İşlemleri</h3><p>Klavyeden iki tam sayı girersin. Program bu iki sayının hem toplamını hem de çarpımını ayrı satırlarda ekrana yazar.</p><p><code>scanf(\"%d %d\", &a, &b);</code> satırı aralarında boşlukla girilen iki sayıyı <code>a</code> ve <code>b</code> değişkenlerine kaydeder.</p><p><code>printf</code> içinde <code>a + b</code> ve <code>a * b</code> hesaplanır. Metindeki <code>\\n</code> işareti bir alt satıra geçmeyi sağlar.</p>",
  "detay": {
   "ozet": "Klavyeden iki tam sayı alıp toplamını ve çarpımını alt alta ekrana yazdırırsın.",
   "girdi": "Aralarında boşluk olan iki tam sayı (a ve b).",
   "adimlar": [
    "a ve b tam sayılarını tanımla.",
    "scanf ile a ve b değerlerini oku.",
    "Toplam: %d ve alt satırda Carpim: %d biçiminde a + b ile a * b sonuçlarını yazdır."
   ],
   "cikti": "İlk satırda Toplam: sonuc, ikinci satırda Carpim: sonuc.",
   "ornek": "Girdi: 12 5 → Ekran: Toplam: 17\nCarpim: 60",
   "dikkat": "Çarpma işlemi için x değil, yıldız (*) işaretini kullan."
  }
 },
 "dairenin-alani-ve-cevresi": {
  "not": "<h3>Daire Hesaplama</h3><p>Dairenin yarıçapını girersin. Program bu yarıçapla dairenin alanını ve çevresini hesaplayıp alt alta yazar.</p><p>Yarıçap ve pi sayısı küsuratlı olabileceği için <code>r</code> ve <code>pi</code> değişkenleri ondalıklı sayı (<b>float</b>) olarak tanımlanır. <code>pi</code> değerine <code>3.14</code> atanır.</p><p>Alan için <code>pi * r * r</code>, çevre için <code>2 * pi * r</code> hesaplanır ve her ikisi <code>%f</code> ile ekrana basılır.</p>",
  "detay": {
   "ozet": "Girilen yarıçap değeriyle dairenin alanını ve çevresini hesaplayıp yazdırırsın.",
   "girdi": "Tek bir ondalıklı sayı (yarıçap r).",
   "adimlar": [
    "float türünde r ve pi tanımla, pi = 3.14 ata.",
    "scanf ile r değerini %f olarak oku.",
    "pi * r * r formülüyle alanı yazdır.",
    "2 * pi * r formülüyle çevreyi alt satıra yazdır."
   ],
   "cikti": "İlk satırda Dairenin alani: sonuc, ikinci satırda Dairenin cevresi: sonuc.",
   "ornek": "Girdi: 4.5 → Ekran: Dairenin alani: 63.584999\nDairenin cevresi: 28.260000",
   "dikkat": "float bir değişkeni okurken %d değil, %f kullan."
  }
 },
 "uc-sinav-notunun-ortalamasi": {
  "not": "<h3>Ortalama Hesaplama</h3><p>Üç sınav notu girersin. Program bu üç notu toplayıp 3'e bölerek ortalamanı ekrana yazar.</p><p>Notlar ve sonuç küsuratlı olabileceği için <code>not1</code>, <code>not2</code> ve <code>not3</code> değişkenleri <b>float</b> türünde tanımlanır.</p><p><code>(not1 + not2 + not3) / 3</code> ifadesinde parantez, önce toplamanın sonra bölmenin yapılmasını sağlar.</p>",
  "detay": {
   "ozet": "Üç sınav notunu okuyup ortalamasını ondalıklı olarak ekrana yazdırırsın.",
   "girdi": "Sırasıyla üç sınav notu (not1, not2, not3).",
   "adimlar": [
    "float türünde not1, not2 ve not3 değişkenlerini tanımla.",
    "scanf ile üç notu %f %f %f olarak oku.",
    "(not1 + not2 + not3) / 3 sonucunu Not ortalamasi: %f biçiminde yazdır."
   ],
   "cikti": "Not ortalamasi: metni ve yanında ondalıklı ortalama.",
   "ornek": "Girdi: 70 85 90 → Ekran: Not ortalamasi: 81.666664",
   "dikkat": "Parantez koymazsan önce yalnız not3 üçe bölünür ve sonuç yanlış çıkar."
  }
 },
 "dakikayi-saat-ve-dakikaya-cevirme": {
  "not": "<h3>Zaman Dönüştürme</h3><p>Toplam dakika süresini girersin. Program bu sürenin kaç saat ve kaç dakika ettiğini bulup ekrana yazar.</p><p><code>toplamDakika / 60</code> işlemi tam saat sayısını verir. İki tam sayı bölündüğünde küsurat atılır (<b>tam sayı bölmesi</b>).</p><p><code>toplamDakika % 60</code> ise 60'a bölünce artan dakikayı verir. Bölmeden kalanı bulan bu <code>%</code> işaretine <b>mod</b> denir.</p>",
  "detay": {
   "ozet": "Girilen toplam dakikayı tam sayı bölmesi ve mod işlemiyle saat ve dakikaya çevirirsin.",
   "girdi": "Toplam süreyi gösteren tek bir tam sayı (toplamDakika).",
   "adimlar": [
    "toplamDakika tam sayısını tanımla ve scanf ile oku.",
    "toplamDakika / 60 ile saat sayısını bul.",
    "toplamDakika % 60 ile kalan dakikayı bul.",
    "Sonucu %d saat ve %d dakika biçiminde yazdır."
   ],
   "cikti": "X saat ve Y dakika biçiminde tek satır (örneğin 2 saat ve 25 dakika).",
   "ornek": "Girdi: 145 → Ekran: 2 saat ve 25 dakika",
   "dikkat": "Kalan dakikayı bulmak için / değil, % işaretini kullan."
  }
 },
 "cift-mi-tek-mi": {
  "not": "<h3>Sayı Kontrolü</h3><p>Bir tam sayı girersin. Program bu sayının çift mi yoksa tek mi olduğunu ekrana yazar.</p><p>Bir sayının 2'ye bölümünden kalan 0 ise o sayı çifttir. Kalanı bulmak için <code>%</code> işareti (<b>mod</b>) kullanılır.</p><p><code>if (sayi % 2 == 0)</code> koşulu doğruysa <code>Cift sayi</code>, yanlışsa <code>else</code> çalışır ve <code>Tek sayi</code> yazılır.</p>",
  "detay": {
   "ozet": "Girilen tam sayının 2'ye bölümünden kalana bakarak çift mi tek mi olduğunu yazdırırsın.",
   "girdi": "Tek bir tam sayı (sayi).",
   "adimlar": [
    "sayi tam sayısını tanımla ve scanf ile oku.",
    "if (sayi % 2 == 0) koşulunu kontrol et.",
    "Kalan 0 ise Cift sayi, değilse Tek sayi yazdır."
   ],
   "cikti": "Yalnız Cift sayi veya Tek sayi.",
   "ornek": "Girdi: 27 → Ekran: Tek sayi",
   "dikkat": "Kalanın 0 olduğunu kontrol ederken = değil, == yaz."
  }
 },
 "uc-sayinin-en-buyugu": {
  "not": "<h3>En Büyük Sayıyı Bulma</h3><p>Üç sayıdan en büyüğünü bulmak için hepsini sırayla karşılaştırırsın. İlk sayı <code>a</code> değişkeninde tutulur ve diğer ikisiyle kıyaslanır.</p><p><code>if (b &gt; a)</code> satırı, <code>b</code> daha büyükse <code>a = b;</code> ile yeni en büyüğü <code>a</code> içine yazar. Buna <b>koşul</b> (şart sağlandığında çalışan komut) denir.</p><p>Aynı kontrol <code>c</code> için de yapılır: <code>if (c &gt; a) a = c;</code>. İki koşul birbirinden bağımsız olduğu için ikisi de ayrı <code>if</code> ile yazılır.</p><p>Sonunda en büyük değer <code>a</code> içinde kalır ve <code>%d</code> ile ekrana yazdırılır.</p>",
  "detay": {
   "ozet": "Klavyeden üç tam sayı okuyup aralarındaki en büyük sayıyı ekrana yazdırırsın.",
   "girdi": "Aralarında boşluk olan 3 tam sayı (a, b, c).",
   "adimlar": [
    "a, b ve c adında üç tam sayı değişkeni tanımla.",
    "scanf ile üç sayıyı %d %d %d biçiminde oku.",
    "b değeri a'dan büyükse a'ya b'yi ata.",
    "c değeri a'dan büyükse a'ya c'yi ata.",
    "a değerini ekrana yazdır."
   ],
   "cikti": "En buyuk sayi: X",
   "ornek": "Girdi: 18 42 29 → Ekran: En buyuk sayi: 42",
   "dikkat": "İkinci if yerine else if yazarsan b > a doğru olduğunda c hiç kontrol edilmez."
  }
 },
 "puani-harf-notuna-cevirme": {
  "not": "<h3>Not Hesaplama</h3><p>Bir sınav puanını harf notuna çevirmek için puanı sırayla sınırlara göre kontrol edersin. İlk tutan aralıkta harf notu yazılır ve kalanlara bakılmaz.</p><p><code>if (puan &gt;= 90)</code> doğruysa AA yazılır. Değilse <code>else if</code> ile 80, 70 ve 60 sınırları sırayla denenir.</p><p>Hiçbir koşul tutmazsa en alttaki <code>else</code> çalışır ve FF yazdırılır.</p><p>Kontrolü büyükten küçüğe yapmak gerekir. Aksi halde 95 puanı bile önce 60'tan büyük olduğu için CC alır.</p>",
  "detay": {
   "ozet": "Girilen sınav puanına göre AA, BA, BB, CC veya FF harf notunu yazdırırsın.",
   "girdi": "0 ile 100 arasında 1 tam sayı (puan).",
   "adimlar": [
    "puan adında bir tam sayı değişkeni tanımla.",
    "scanf ile puanı oku.",
    "if ve else if ile 90, 80, 70 ve 60 sınırlarını sırayla kontrol et.",
    "60'tan küçük puanlar için else ile FF yazdır."
   ],
   "cikti": "Harf notu: AA (veya BA, BB, CC, FF)",
   "ornek": "Girdi: 76 → Ekran: Harf notu: BB",
   "dikkat": "Aralıkları küçükten büyüğe yazarsan yüksek puanlar ilk düşük sınırda yakalanır."
  }
 },
 "pozitif-negatif-veya-sifir": {
  "not": "<h3>Sayı İşaret Kontrolü</h3><p>Bir sayının artı mı, eksi mi yoksa sıfır mı olduğunu anlamak için onu 0 ile karşılaştırırsın. Üç ihtimalden her zaman yalnızca biri geçerlidir.</p><p><code>if (sayi &gt; 0)</code> sıfırdan büyük sayıları yakalar. <code>else if (sayi &lt; 0)</code> sıfırdan küçük olanları ayırır.</p><p>Sayı ne büyük ne de küçükse geriye tek ihtimal kalır. Bu yüzden <code>else</code> doğrudan sayının sıfır olduğunu yazar.</p>",
  "detay": {
   "ozet": "Girilen tam sayının pozitif, negatif veya sıfır olduğunu ekrana yazdırırsın.",
   "girdi": "1 tam sayı (sayi).",
   "adimlar": [
    "sayi adında bir tam sayı değişkeni tanımla.",
    "scanf ile sayıyı oku.",
    "sayi > 0 ise pozitif mesajını yazdır.",
    "sayi < 0 ise negatif, değilse sıfır mesajını yazdır."
   ],
   "cikti": "Pozitif sayi, Negatif sayi veya Sayi sifirdir",
   "ornek": "Girdi: -15 → Ekran: Negatif sayi",
   "dikkat": "else if yerine ayrı if kullanırsan else yalnızca son if'e bağlanır ve yanlış mesaj yazdırır."
  }
 },
 "yas-grubu-belirleme": {
  "not": "<h3>Yaş Grubu Belirleme</h3><p>Girilen yaşa göre kişiyi çocuk, genç veya yetişkin grubuna ayırırsın. Önce geçersiz olan negatif değerler elenir.</p><p><code>if (yas &lt; 0)</code> hatalı girişi yakalar. Ardından <code>else if (yas &lt; 13)</code> çocukları, <code>else if (yas &lt; 20)</code> gençleri seçer.</p><p>20 ve üzeri tüm yaşlar <code>else</code> bloğuna düşer ve yetişkin yazdırılır.</p><p>Koşullar küçükten büyüğe sıralandığı için her basamak bir öncekinin üst sınırından devam eder.</p>",
  "detay": {
   "ozet": "Girilen yaş değerine göre hatalı girişi veya yaş kategorisini ekrana yazdırırsın.",
   "girdi": "1 tam sayı (yas).",
   "adimlar": [
    "yas adında bir tam sayı değişkeni tanımla.",
    "scanf ile yaşı oku.",
    "yas < 0 ise hata mesajı yazdır.",
    "yas < 13, yas < 20 ve else ile uygun kategoriyi yazdır."
   ],
   "cikti": "Kategori: Cocuk / Genc / Yetiskin veya Hatali yas girisi",
   "ornek": "Girdi: 16 → Ekran: Kategori: Genc",
   "dikkat": "yas < 20 kontrolünü yas < 13'ten önce yazarsan çocuklar da genç grubuna girer."
  }
 },
 "kosullarla-dort-islem-hesap-makinesi": {
  "not": "<h3>Hesap Makinesi Yapımı</h3><p>İki ondalıklı sayıyı seçilen işleme göre toplar, çıkarır, çarpar veya bölersin. Sayılar küsuratlı olabileceği için <code>float</code> türü kullanılır.</p><p><code>secim == 1</code> yazarken çift eşittir kullanılır. Tek <code>=</code> değer atar, <code>==</code> eşit mi diye sorar (buna <b>karşılaştırma operatörü</b> denir).</p><p>Bölme işleminde <code>secim == 4 &amp;&amp; b != 0</code> iki şartı birlikte ister. <code>&amp;&amp;</code> ve, <code>!=</code> eşit değil demektir.</p><p><code>b</code> sıfırsa bir sonraki <code>else if (secim == 4)</code> çalışır ve uyarı verir. Sonuç <code>%f</code> ile ondalıklı yazdırılır.</p>",
  "detay": {
   "ozet": "İki ondalıklı sayı ve bir işlem kodu alarak dört işlemden birini yaparsın.",
   "girdi": "2 ondalıklı sayı (a, b) ve ardından 1 işlem kodu (secim: 1, 2, 3 veya 4).",
   "adimlar": [
    "float türünden a ve b ile int türünden secim değişkenlerini tanımla.",
    "a ve b'yi %f %f, secim'i %d ile oku.",
    "secim 1, 2 veya 3 ise ilgili işlemi %f ile yazdır.",
    "secim 4 ve b != 0 ise bölümü, b sıfırsa uyarı mesajını yazdır.",
    "Diğer kodlar için geçersiz işlem mesajı yazdır."
   ],
   "cikti": "Sonuc: X.XXXXXX, Sifira bolme yapilamaz veya Gecersiz islem kodu",
   "ornek": "Girdi: 20 4 4 → Ekran: Sonuc: 5.000000",
   "dikkat": "Karşılaştırma yaparken == yerine tek = yazarsan secim değişir ve hep ilk koşul çalışır."
  }
 },
 "gun-numarasindan-gun-adi": {
  "not": "<h3>Sayıyı Güne Çevirme</h3><p>Bir sayıyı 1 ile 7 arasındaki gün adlarından birine çevirmek için çoklu seçim yaparsın. Çok sayıda <code>else if</code> yerine tek değişkeni seçen <code>switch</code> kullanılır.</p><p>Her olasılık bir <code>case</code> satırıyla yazılır. <code>break</code> komutu, doğru gün yazılınca yapıdan çıkmanı sağlar.</p><p>Asansörde 3. kata bastığında sadece 3. katta durmak istersin; <code>break</code> olmazsa aşağıdaki tüm katlara da uğrarsın.</p><p>1 ile 7 dışında bir sayı girilirse en alttaki <code>default</code> çalışır ve hata mesajı yazdırır.</p>",
  "detay": {
   "ozet": "1 ile 7 arasında girilen sayıya karşılık gelen haftanın gününü yazdırırsın.",
   "girdi": "1 ile 7 arasında 1 tam sayı (gun).",
   "adimlar": [
    "gun değişkenini tanımla ve scanf ile oku.",
    "switch (gun) yapısını aç.",
    "1'den 7'ye kadar her case içine gün adını ve break komutunu yaz.",
    "Geçersiz sayılar için default kısmına hata mesajı ekle."
   ],
   "cikti": "Gün adı (örneğin Carsamba) veya Hatali gun numarasi",
   "ornek": "Girdi: 3 → Ekran: Carsamba",
   "dikkat": "case sonuna break yazmayı unutursan alttaki günler de sırayla ekrana yazılır."
  }
 },
 "ay-numarasindan-gun-sayisi": {
  "not": "<h3>Ay Gün Sayısı</h3><p>Girilen ay numarasının kaç gün sürdüğünü bulursun. Aynı gün sayısına sahip aylar için aynı kodu tekrar yazmak gerekmez.</p><p><code>switch (ay)</code> içinde 1, 3, 5, 7, 8, 10 ve 12 numaralı <code>case</code> satırları alt alta yazılır. Hepsi tek bir <code>printf</code> ve <code>break</code> paylaşır.</p><p>4, 6, 9 ve 11 için 30 gün, 2 için 28 gün yazdırılır. 1 ile 12 dışındaki sayıları <code>default</code> yakalar.</p>",
  "detay": {
   "ozet": "Girilen ay numarasına göre o ayın kaç gün sürdüğünü ekrana yazdırırsın.",
   "girdi": "1 ile 12 arasında 1 tam sayı (ay).",
   "adimlar": [
    "ay değişkenini tanımla ve scanf ile oku.",
    "31 gün süren ayların case satırlarını tek grupta birleştir.",
    "30 gün süren ayları ikinci grupta birleştir.",
    "2. ay için 28 gün, diğer sayılar için default ile hata mesajı yazdır."
   ],
   "cikti": "Bu ay X gundur veya Hatali ay numarasi",
   "ornek": "Girdi: 4 → Ekran: Bu ay 30 gundur",
   "dikkat": "Bir grubun sonuna break koymazsan bir sonraki grubun çıktısı da ekrana basılır."
  }
 },
 "menuden-islem-secme": {
  "not": "<h3>Menü Yönetimi</h3><p>İki tam sayı alıp menüdeki koda göre toplama, çıkarma veya çarpma yaparsın. Seçilen kod <code>kod</code> değişkeninde tutulur.</p><p><code>switch (kod)</code> bloğu 1 için <code>s1 + s2</code>, 2 için <code>s1 - s2</code>, 3 için <code>s1 * s2</code> sonucunu yazdırır.</p><p>Her işlemden sonra <code>break</code> ile çıkılır. 1, 2 ve 3 dışındaki tüm girişlerde <code>default</code> hata mesajı gösterir.</p>",
  "detay": {
   "ozet": "İki tam sayı ve bir menü kodu alarak seçilen işlemi ekrana yazdırırsın.",
   "girdi": "2 tam sayı (s1, s2) ve ardından 1 işlem kodu (kod: 1, 2 veya 3).",
   "adimlar": [
    "s1, s2 ve kod değişkenlerini tanımla.",
    "Önce iki sayıyı, sonra menü kodunu scanf ile oku.",
    "switch (kod) içinde 1, 2 ve 3 için sonuçları yazdırıp break ekle.",
    "Diğer değerler için default ile hata mesajı yazdır."
   ],
   "cikti": "Toplam: X, Fark: X, Carpim: X veya Hatali secim yaptiniz",
   "ornek": "Girdi: 15 6 3 → Ekran: Carpim: 90",
   "dikkat": "Önce iki sayıyı, sonra işlem kodunu okumalısın; sırayı karıştırırsan yanlış işlem seçilir."
  }
 },
 "1-den-n-ye-kadar-sayilarin-toplami": {
  "not": "<h3>Sayı Toplama</h3><p>1'den girdiğin <code>n</code> sayısına kadar tüm tam sayıları tek tek toplarsın. Aynı ekleme işini tekrar eden yapıya <b>döngü</b> denir.</p><p>Bu iş, kumbaraya ilk gün 1 lira, ikinci gün 2 lira diye her gün artırarak para atıp biriktirmeye benzer.</p><p><code>for (i = 1; i &lt;= n; i++)</code> satırı <code>i</code> değerini 1'den başlatır, <code>n</code> olana kadar birer artırır. <code>toplam += i;</code> her adımda <code>i</code> sayısını <code>toplam</code> üzerine ekler.</p><p><code>toplam = 0</code> başlangıcı şarttır. Sıfırlamazsan bellekte kalan eski rastgele değer sonuca karışır.</p>",
  "detay": {
   "ozet": "1'den girilen n sayısına kadar olan tam sayıların toplamını ekrana yazdırırsın.",
   "girdi": "1 pozitif tam sayı (n).",
   "adimlar": [
    "n, i ve başlangıç değeri 0 olan toplam değişkenini tanımla.",
    "scanf ile n değerini oku.",
    "for döngüsüyle i'yi 1'den n'ye kadar birer artır.",
    "Her adımda toplam += i işlemini yap.",
    "Sonucu ekrana yazdır."
   ],
   "cikti": "1 den N sayisina kadar toplam: X",
   "ornek": "Girdi: 10 → Ekran: 1 den 10 sayisina kadar toplam: 55",
   "dikkat": "toplam değişkenine başta 0 vermezsen sonuç yanlış çıkar."
  }
 },
 "faktoriyel-hesaplama": {
  "not": "<h3>Faktöriyel Hesaplama</h3><p>1'den girdiğin <code>n</code> sayısına kadar tüm tam sayıları birbiriyle çarparsın. Bu çarpıma matematikte faktöriyel denir.</p><p><code>for (i = 1; i &lt;= n; i++)</code> <b>döngü</b> yapısı <code>i</code> sayısını 1'den <code>n</code>'ye kadar döndürür. Her turda <code>faktoriyel *= i;</code> ile çarpım büyür.</p><p><code>faktoriyel</code> değişkeni 1 ile başlatılır çünkü çarpmanın etkisiz elemanı 1'dir. Sonuç çok hızlı büyüdüğü için en çok 10 girilmesi istenir.</p>",
  "detay": {
   "ozet": "Girilen tam sayının faktöriyelini for döngüsüyle hesaplayıp yazdırırsın.",
   "girdi": "1 tam sayı (n, en çok 10).",
   "adimlar": [
    "n, i ve başlangıç değeri 1 olan faktoriyel değişkenini tanımla.",
    "scanf ile n değerini oku.",
    "for döngüsüyle i'yi 1'den n'ye kadar artırıp faktoriyel *= i yap.",
    "n ve faktoriyel değerini ekrana yazdır."
   ],
   "cikti": "N faktoriyel: X",
   "ornek": "Girdi: 6 → Ekran: 6 faktoriyel: 720",
   "dikkat": "faktoriyel değişkenini 1 yerine 0 ile başlatırsan çarpım hep 0 kalır."
  }
 },
 "bir-sayinin-carpim-tablosu": {
  "not": "<h3>Çarpım Tablosu</h3><p>Girdiğin bir sayıyı 1'den 10'a kadar olan sayılarla çarpıp alt alta yazdırırsın. On tane ayrı <code>printf</code> yazmak yerine tek bir <b>döngü</b> kullanırsın.</p><p><code>for (i = 1; i &lt;= 10; i++)</code> satırı <code>i</code> değerini 1'den 10'a kadar sırayla değiştirir.</p><p>Her turda <code>printf(\"%d x %d = %d\\n\", sayi, i, sayi * i);</code> çalışır. Üç <code>%d</code> yerine sırasıyla sayı, çarpan ve çarpım gelir.</p>",
  "detay": {
   "ozet": "Girilen tam sayının 1'den 10'a kadar çarpım tablosunu alt alta yazdırırsın.",
   "girdi": "1 tam sayı (sayi).",
   "adimlar": [
    "sayi ve i değişkenlerini tanımla.",
    "scanf ile sayıyı oku.",
    "i'yi 1'den 10'a kadar artıran for döngüsü kur.",
    "Her adımda sayi, i ve sayi * i değerlerini yazdır."
   ],
   "cikti": "10 satır halinde: sayi x i = sonuc",
   "ornek": "Girdi: 7 → Ekran: 7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70",
   "dikkat": "Döngü koşulunu i < 10 yazarsan 10 ile çarpım satırı ekrana yazılmaz."
  }
 },
 "asal-sayi-kontrolu": {
  "not": "<h3>Asal Sayı Kontrolü</h3><p>Bir sayının asal olup olmadığını anlamak için onu 1'den kendisine kadar tüm sayılara bölersin. Yalnızca 2 tam böleni varsa sayı asaldır.</p><p><code>sayi % i == 0</code> ifadesi, bölme işleminden kalanın 0 olup olmadığına bakar. Kalanı veren <code>%</code> işaretine <b>mod</b> operatörü denir.</p><p>Bu kontrol, 17 elmayı arkadaşlara hiç artmadan eşit paylaştırıp paylaştıramadığını tek tek denemeye benzer.</p><p>Her tam bölende <code>bolenSayisi++</code> sayacı 1 artırılır. Döngü bitince <code>bolenSayisi == 2</code> ise sayı asaldır.</p>",
  "detay": {
   "ozet": "Girilen pozitif tam sayının tam bölenlerini sayarak asal olup olmadığını belirlersin.",
   "girdi": "1 pozitif tam sayı (sayi).",
   "adimlar": [
    "sayi, i ve 0 ile başlayan bolenSayisi değişkenlerini tanımla.",
    "scanf ile sayıyı oku.",
    "1'den sayi'ya kadar dönüp sayi % i == 0 ise bolenSayisi'ni artır.",
    "bolenSayisi == 2 ise asal, değilse asal değil mesajını yazdır."
   ],
   "cikti": "X asal sayidir veya X asal sayi degildir",
   "ornek": "Girdi: 17 → Ekran: 17 asal sayidir",
   "dikkat": "bolenSayisi değişkenini 0 ile başlatmazsan sayaç yanlış değerden başlar."
  }
 },
 "sayinin-basamak-sayisini-bulma": {
  "not": "<h3>Basamak Sayısı Bulma</h3><p>Bir tam sayının kaç basamaklı olduğunu bulmak için onu sıfır olana kadar 10'a bölersin. Tam sayı bölmesinde <code>sayi / 10</code> her adımda son rakamı atar.</p><p>Her bölmede <code>basamak++</code> ile sayaç 1 artar. İşlem <code>sayi != 0</code> koşulu sağlandığı sürece devam eder.</p><p>Burada önce işi yapıp sonra koşula bakan <code>do-while</code> <b>döngü</b> yapısı kullanılır. Bu sayede kullanıcı 0 girse bile döngü bir kez çalışır ve 1 basamak sonucu çıkar.</p><p>Negatif sayılar da 10'a bölüne bölüne 0'a ulaşır, bu yüzden ayrı bir kontrol gerekmez.</p>",
  "detay": {
   "ozet": "Girilen tam sayıyı sıfır olana kadar 10'a bölerek basamak sayısını bulursun.",
   "girdi": "1 tam sayı (sayi).",
   "adimlar": [
    "sayi ve 0 ile başlayan basamak değişkenlerini tanımla.",
    "scanf ile sayıyı oku.",
    "do-while döngüsünde sayi = sayi / 10 yap ve basamak'ı 1 artır.",
    "sayi != 0 olduğu sürece döngüyü sürdür.",
    "basamak değerini ekrana yazdır."
   ],
   "cikti": "Basamak sayisi: X",
   "ornek": "Girdi: 48205 → Ekran: Basamak sayisi: 5",
   "dikkat": "do-while yerine while kullanırsan kullanıcı 0 girdiğinde sonuç 1 yerine 0 çıkar."
  }
 },
 "sifir-girilene-kadar-sayilari-toplama": {
  "not": "<h3>Sıfır ile Toplama</h3><p>Kaç sayı girileceği baştan belli değilse kullanıcı dur diyene kadar okuma yaparsın. Burada dur işareti 0 sayısıdır.</p><p>Bu yapı, market kasasında kasiyer ürünleri tek tek okutup bitiş tuşuna basana kadar toplamı tutmasına benzer.</p><p><code>do-while</code> <b>döngü</b> gövdesi önce en az bir kez çalışır, sayıyı okur ve <code>toplam = toplam + sayi;</code> ile ekler.</p><p>Sonra <code>while (sayi != 0);</code> koşuluna bakılır. 0 girilince döngü biter ve toplam yazdırılır.</p>",
  "detay": {
   "ozet": "Kullanıcı 0 girene kadar okunan tüm tam sayıları toplayıp ekrana yazdırırsın.",
   "girdi": "Ardışık tam sayılar ve bitirmek için son olarak 0.",
   "adimlar": [
    "sayi ve 0 ile başlayan toplam değişkenlerini tanımla.",
    "do-while döngüsü içinde kullanıcıdan bir sayı oku.",
    "Okunan sayıyı toplam değişkenine ekle.",
    "sayi != 0 olduğu sürece döngüyü tekrarla.",
    "Döngü bitince toplamı ekrana yazdır."
   ],
   "cikti": "Girilen sayilarin toplami: X",
   "ornek": "Girdi: 10 25 8 0 → Ekran: Girilen sayilarin toplami: 43",
   "dikkat": "while (sayi != 0) sonundaki noktalı virgülü unutursan kod derlenmez."
  }
 },
 "dizideki-5-sayinin-en-buyugu": {
  "not": "<h3>En Büyük Sayıyı Bulma</h3><p>Beş tam sayıyı tek bir ad altında saklamak için <code>int dizi[5]</code> tanımlarsın. Aynı türden verileri sıralı tutan bu yapıya <b>dizi</b> denir.</p><p>Bunu, yan yana duran 0'dan 4'e kadar numaralı 5 dolaba birer sayı yerleştirmek gibi düşünebilirsin. Her dolabın sıra numarasına <b>indis</b> denir.</p><p>Tek bir <code>for</code> döngüsü hem sayıyı <code>dizi[i]</code> kutusuna okur hem de en büyüğü günceller.</p><p><code>if (i == 0 || dizi[i] &gt; enBuyuk)</code> ilk sayıyı doğrudan <code>enBuyuk</code> yapar. <code>||</code> işareti veya demektir.</p>",
  "detay": {
   "ozet": "Beş tam sayıyı bir diziye okuyup aynı döngü içinde en büyüğünü bulursun.",
   "girdi": "5 tam sayı (dizi[0] ile dizi[4] arası).",
   "adimlar": [
    "5 elemanlı dizi, i ve enBuyuk değişkenlerini tanımla.",
    "0'dan 4'e kadar dönen bir for döngüsü kur.",
    "Her adımda dizi[i] elemanını scanf ile oku.",
    "i == 0 veya dizi[i] > enBuyuk ise enBuyuk değerini güncelle.",
    "enBuyuk değerini ekrana yazdır."
   ],
   "cikti": "Dizideki en buyuk eleman: X",
   "ornek": "Girdi: 14 67 23 89 41 → Ekran: Dizideki en buyuk eleman: 89",
   "dikkat": "enBuyuk değişkenini başta 0 yaparsan tüm sayılar negatif girildiğinde sonuç yanlışlıkla 0 çıkar."
  }
 },
 "dizi-elemanlarinin-ortalamasi": {
  "not": "<h3>Dizi Ortalaması</h3><p>Beş ondalıklı sayıyı saklayıp ortalamasını hesaplarsın. Küsuratlı değerler için <code>float a[5]</code> <b>dizi</b> yapısı kullanılır.</p><p><code>for (i = 0; i &lt; 5; i++)</code> döngüsü 0'dan 4'e kadar tüm <b>indis</b> numaralarını gezer. Her adımda <code>scanf(\"%f\", &amp;a[i]);</code> ile sayı okunur ve <code>toplam</code> üzerine eklenir.</p><p>Döngü bitince <code>toplam / 5.0</code> hesaplanır ve <code>%f</code> ile ekrana yazdırılır.</p>",
  "detay": {
   "ozet": "Beş ondalıklı sayıyı bir diziye okuyup ortalamasını ekrana yazdırırsın.",
   "girdi": "5 ondalıklı sayı (a[0] ile a[4] arası).",
   "adimlar": [
    "5 elemanlı float a dizisini, 0 ile başlayan toplam ve int i değişkenlerini tanımla.",
    "0'dan 4'e kadar dönen for döngüsü kur.",
    "Her adımda a[i] değerini %f ile oku ve toplam'a ekle.",
    "toplam / 5.0 sonucunu %f ile ekrana yazdır."
   ],
   "cikti": "Elemanlarin ortalamasi: X.XXXXXX",
   "ornek": "Girdi: 10 20 30 40 50 → Ekran: Elemanlarin ortalamasi: 30.000000",
   "dikkat": "scanf içinde %d yerine %f kullanmalısın; float diziye %d ile okuma yaparsan değerler bozulur."
  }
 },
 "aranan-sayinin-dizideki-tekrar-sayisi": {
  "not": "<h3>Sayı Sayma</h3><p>Altı sayıdan oluşan bir listede seçtiğin sayının kaç kez geçtiğini sayarsın. Sayılar <code>int sayilar[6]</code> adlı bir <b>dizi</b> içinde tutulur.</p><p>İlk <code>for</code> döngüsü 6 sayıyı sırayla diziye yerleştirir. Ardından aranacak sayı <code>aranan</code> değişkenine okunur.</p><p>İkinci <code>for</code> döngüsü tüm elemanları gezer. <code>sayilar[i] == aranan</code> tuttuğunda <code>sayac++</code> ile adet 1 artar.</p>",
  "detay": {
   "ozet": "Altı elemanlı bir dizide aranan tam sayının kaç kez geçtiğini ekrana yazdırırsın.",
   "girdi": "Önce 6 tam sayı (sayilar), ardından aranacak 1 tam sayı (aranan).",
   "adimlar": [
    "6 elemanlı sayilar dizisini, i, aranan ve 0 ile başlayan sayac değişkenlerini tanımla.",
    "İlk for döngüsüyle 6 sayıyı diziye oku.",
    "aranan sayıyı scanf ile oku.",
    "İkinci for döngüsünde sayilar[i] == aranan ise sayac'ı artır.",
    "aranan ve sayac değerlerini ekrana yazdır."
   ],
   "cikti": "X sayisi dizide Y kez geciyor",
   "ornek": "Girdi: 4 8 4 15 4 23 4 → Ekran: 4 sayisi dizide 3 kez geciyor",
   "dikkat": "Döngüyü i <= 6 yaparsan dizinin 6. indisi olmadığı için sınır dışına taşarsın."
  }
 },
 "diziyi-sondan-basa-dogru-yazdirma": {
  "not": "<h3>Ters Yazdırma</h3><p>Girdiğin 5 tam sayıyı son girilenden ilk girilene doğru yazdırırsın. Sayıları ters çevirebilmek için önce hepsini <code>int dizi[5]</code> içine kaydetmen gerekir.</p><p>İlk <code>for</code> döngüsü 0'dan 4'e kadar ileri giderek <b>dizi</b> elemanlarını okur.</p><p>İkinci döngü <code>for (i = 4; i &gt;= 0; i--)</code> ile son <b>indis</b> olan 4'ten başlar. Her adımda <code>i--</code> ile 1 geri giderek sayıları aralarında boşlukla yazdırır.</p>",
  "detay": {
   "ozet": "Beş tam sayıyı bir diziye okuyup sondan başa doğru ekrana yazdırırsın.",
   "girdi": "5 tam sayı (dizi[0] ile dizi[4] arası).",
   "adimlar": [
    "5 elemanlı dizi ve i değişkenini tanımla.",
    "0'dan 4'e kadar dönen döngüyle 5 sayıyı oku.",
    "4'ten 0'a kadar geri giden ikinci döngüyle dizi[i] elemanlarını yazdır."
   ],
   "cikti": "Dizinin tersi: s5 s4 s3 s2 s1",
   "ornek": "Girdi: 11 22 33 44 55 → Ekran: Dizinin tersi: 55 44 33 22 11",
   "dikkat": "İkinci döngüyü 5'ten başlatırsan dizinin dışındaki rastgele bir değeri yazdırırsın."
  }
 },
 "dizideki-cift-ve-tek-sayilari-sayma": {
  "not": "<h3>Sayı Sayma</h3><p>Altı tam sayıdan kaçının çift, kaçının tek olduğunu bulursun. Bir sayı 2'ye bölündüğünde kalan 0 ise çifttir.</p><p>Tek bir <code>for</code> döngüsü her sayıyı <code>a[i]</code> içine okur ve hemen <code>a[i] % 2 == 0</code> ile kontrol eder. Kalanı bulan <code>%</code> işaretine <b>mod</b> operatörü denir.</p><p>Sayı çiftse <code>ciftAdet++</code> çalışır. Toplam 6 sayı olduğu için tek sayıların adedi ikinci bir sayaç olmadan <code>6 - ciftAdet</code> ile bulunur.</p>",
  "detay": {
   "ozet": "Altı tam sayıyı diziye okuyup çift ve tek sayı adetlerini ekrana yazdırırsın.",
   "girdi": "6 tam sayı (a[0] ile a[5] arası).",
   "adimlar": [
    "6 elemanlı a dizisini, i ve 0 ile başlayan ciftAdet değişkenini tanımla.",
    "0'dan 5'e kadar dönen for döngüsüyle a[i] değerlerini oku.",
    "Aynı döngüde a[i] % 2 == 0 ise ciftAdet'i 1 artır.",
    "ciftAdet ve 6 - ciftAdet değerlerini alt alta yazdır."
   ],
   "cikti": "Cift sayi adedi: X\nTek sayi adedi: Y",
   "ornek": "Girdi: 12 7 9 24 18 3 → Ekran: Cift sayi adedi: 3\nTek sayi adedi: 3",
   "dikkat": "a[i] % 2 == 0 yerine a[i] / 2 == 0 yazarsan bölümü kontrol edersin ve çift sayıları yanlış sayarsın."
  }
 },
 "yildizlarla-dik-ucgen-cizimi": {
  "not": "<h3>Üçgen Çizimi</h3><p>Girdiğin satır sayısı kadar yıldızlardan dik üçgen çizersin. Birinci satırda 1, ikinci satırda 2 yıldız olur ve böyle artar.</p><p>Bunu bir defterde satır satır aşağı inerken her satırda soldan sağa yazı yazmaya benzetebilirsin.</p><p>Burada bir <b>döngü</b> içinde başka bir döngü çalışır. Dıştaki <code>satir</code> döngüsü 1'den <code>n</code>'ye kadar satırları sayar.</p><p>İçteki <code>sutun</code> döngüsü <code>satir</code> sayısı kadar <code>*</code> basar. İç döngü bitince <code>printf(\"\\n\");</code> bir alt satıra geçer.</p>",
  "detay": {
   "ozet": "İç içe iki for döngüsü kullanarak girilen satır sayısında yıldızlı dik üçgen çizersin.",
   "girdi": "Üçgenin satır sayısını belirten 1 tam sayı (n).",
   "adimlar": [
    "n, satir ve sutun değişkenlerini tanımla.",
    "scanf ile n değerini oku.",
    "satir değişkenini 1'den n'ye kadar artıran dış döngüyü kur.",
    "İç döngüde sutun 1'den satir'a kadar * yazdır.",
    "Her satırın sonunda \\n ile alt satıra geç."
   ],
   "cikti": "Her satırda bir artan sayıda * karakteri",
   "ornek": "Girdi: 5 → Ekran: *\n**\n***\n****\n*****",
   "dikkat": "İç döngünün üst sınırını satir yerine n yazarsan üçgen değil kare çizilir."
  }
 },
 "5x5-carpim-tablosu-matrisi": {
  "not": "<h3>5x5 Çarpım Tablosu</h3><p>Birden beşe kadar sayıları çarpıp tablo halinde ekrana yazdırabilirsin. Bunun için bir tekrarın içine başka bir tekrar koyarsın (buna <b>iç içe döngü</b> denir).</p><p>Dıştaki <code>for (i = 1; i &lt;= 5; i++)</code> satırları sayar. İçteki <code>for (j = 1; j &lt;= 5; j++)</code> her satırdaki sütunları gezer.</p><p><code>printf(\"%d\\t\", i * j);</code> çarpımı yazar ve araya yatay boşluk (<b>sekme</b>) bırakır. Satır bitince <code>printf(\"\\n\");</code> ile alt satıra geçersin.</p>",
  "detay": {
   "ozet": "İç içe iki döngü kullanarak 1'den 5'e kadar sayıların çarpım tablosunu ekrana yazdırırsın.",
   "girdi": "Klavyeden girdi yok.",
   "adimlar": [
    "Önce 5x5 Carpim Tablosu: başlığını yazdır.",
    "Satırlar için i değişkenini 1'den 5'e kadar döndür.",
    "Her satırda j değişkenini 1'den 5'e kadar döndür.",
    "i * j sonucunu yanına \\t koyarak yazdır.",
    "İç döngü bitince \\n ile alt satıra geç."
   ],
   "cikti": "Başlık ve altında 5 satırlık, sekme ile hizalanmış çarpım tablosu.",
   "ornek": "Girdi: (girdi yok) → Ekran: 5x5 Carpim Tablosu:\n1 2 3 4 5\n2 4 6 8 10\n3 6 9 12 15\n4 8 12 16 20\n5 10 15 20 25",
   "dikkat": "Alt satıra geçme komutunu iç döngünün dışına yazmazsan tablo düzeni bozulur."
  }
 },
 "3x3-matrisin-esas-kosegen-toplami": {
  "not": "<h3>Matris Köşegen Toplamı</h3><p>3x3 bir tablonun 9 sayısını sırayla okuyup sadece sol üstten sağ alta giden çaprazdaki sayıları toplayabilirsin. Bu çapraza <b>esas köşegen</b> denir.</p><p>Kod ayrı bir tablo dizisi kurmaz; <code>for (i = 0; i &lt; 9; i++)</code> tek döngüyle 9 sayıyı tek tek <code>j</code> değişkenine okur.</p><p>3x3 tabloda köşegen elemanları 0, 4 ve 8. sırada gelir. <code>if (i % 4 == 0)</code> kalan alma (<b>mod</b>) işlemiyle yalnız bu sayıları <code>toplam</code> içine ekler.</p>",
  "detay": {
   "ozet": "Girilen 9 tam sayıdan 3x3 matrisin esas köşegenine denk gelenleri tek döngüyle toplarsın.",
   "girdi": "9 adet tam sayı.",
   "adimlar": [
    "toplam değişkenini 0 ile başlat.",
    "i sayacını 0'dan 8'e kadar döndür.",
    "Her turda bir sayıyı j değişkenine oku.",
    "i % 4 == 0 ise j değerini toplam'a ekle.",
    "Döngü bitince toplam değerini yazdır."
   ],
   "cikti": "Kosegen elemanlarinin toplami: ardından hesaplanan toplam.",
   "ornek": "Girdi: 1 2 3 4 5 6 7 8 9 → Ekran: Kosegen elemanlarinin toplami: 15",
   "dikkat": "toplam değişkenine başta 0 vermezsen sonuç yanlış çıkar."
  }
 },
 "bit-duzeyinde-mantiksal-islemler-ve-sola": {
  "not": "<h3>Bit İşlemleri</h3><p>Bilgisayar sayıları ikili tabanda 0 ve 1 olarak saklar. Elektrik düğmelerinin açık ve kapalı konumları gibi, her basamak tek bir ikili değer (<b>bit</b>) taşır.</p><p><code>a & b</code> her basamakta ikisi de 1 ise 1 verir. <code>a | b</code> en az biri 1 ise 1 verir, <code>a ^ b</code> ise basamaklar farklıysa 1 verir.</p><p><code>a &lt;&lt; 1</code> ve <code>a &lt;&lt; 2</code> sayının bitlerini sola kaydırır. Her 1 adım sola kaydırma sayıyı 2 ile çarpar.</p><p>Bu işaretlere <b>bit düzeyinde operatör</b> denir.</p>",
  "detay": {
   "ozet": "İki pozitif tam sayı üzerinde bit düzeyinde VE, VEYA, XOR ve sola kaydırma işlemlerini yaparsın.",
   "girdi": "İki pozitif tam sayı (a ve b).",
   "adimlar": [
    "a ve b tam sayılarını tanımla.",
    "scanf ile iki sayıyı oku.",
    "a & b, a | b ve a ^ b sonuçlarını hesapla.",
    "a << 1 ve a << 2 ile sola kaydırma yap.",
    "Beş sonucu açıklamalarıyla alt alta yazdır."
   ],
   "cikti": "Her satırda işlem açıklaması ve sonucu olmak üzere 5 satır.",
   "ornek": "Girdi: 6 3 → Ekran: a & b (Bit VE): 2\na | b (Bit VEYA): 7\na ^ b (Bit XOR): 5\na << 1 (1 bit sola): 12\na << 2 (2 bit sola): 24",
   "dikkat": "Tekli & ve | işaretlerini mantıksal && ve || ile karıştırma."
  }
 },
 "fonk-iki-sayiyi-toplama": {
  "not": "<h3>İki sayıyı toplayan fonksiyon</h3><p>Bir işi yapan kod parçasına ad verebilirsin. Sonra o adı yazınca iş yapılır (buna <b>fonksiyon</b> denir).</p><p><code>z = topla(x, y);</code> yazınca <code>x</code> ve <code>y</code> fonksiyona giriş değeri (<b>parametre</b>) olarak kopyalanır. Toplamları hesaplanır ve <code>z</code> içine yazılır.</p><p><code>return(c);</code> komutu sonucu çağıran yere geri gönderir.</p><p>En üstteki <code>int topla(int a, int b);</code> satırı, aşağıda bu adda bir fonksiyon olduğunu önceden haber verir (buna <b>prototip</b> denir).</p>",
  "detay": {
   "ozet": "topla fonksiyonu iki tam sayıyı alır ve toplamlarını geri döndürür.",
   "adimlar": [
    "main öncesinde topla prototipini yaz.",
    "x ve y sayılarını klavyeden oku.",
    "topla(x, y) çağırıp sonucu z'ye ata.",
    "z değerini ekrana yazdır."
   ],
   "girdi": "İki tam sayı (x ve y).",
   "cikti": "İki sayının toplamı.",
   "dikkat": "Fonksiyondaki a ve b, main'deki x ve y'nin kopyasıdır; onları değiştirmek x ve y'yi değiştirmez."
  }
 },
 "fonk-mutlak-deger": {
  "not": "<h3>Mutlak değer fonksiyonu</h3><p>Bir sayının sıfıra olan uzaklığını bulmak için eksi işaretini kaldırırsın. Sayı sıfırdan küçükse işaretini tersine çevirirsin, değilse dokunmazsın.</p><p><code>mutlak(int x)</code> fonksiyonu <code>if (x &lt; 0)</code> koşuluna bakar. Koşul doğruysa <code>x = -x;</code> ile sayıyı artıya çevirir ve <code>return(x);</code> ile geri verir.</p><p><code>main</code> içinde sayı <code>a</code> değişkenine okunur ve <code>mutlak(a)</code> sonucu ekrana yazdırılır. Hazır <code>abs</code> fonksiyonuyla çakışmaması için ad olarak <code>mutlak</code> seçilmiştir.</p>",
  "detay": {
   "ozet": "mutlak fonksiyonu aldığı tam sayının işaretsiz değerini geri döndürür.",
   "adimlar": [
    "a tam sayısını klavyeden oku.",
    "a değerini mutlak fonksiyonuna gönder.",
    "Fonksiyonda x < 0 ise x = -x yap.",
    "Dönen sonucu ekrana yazdır."
   ],
   "girdi": "Bir tam sayı (a).",
   "cikti": "Sayının mutlak değeri.",
   "dikkat": "if koşulunu yazmadan doğrudan x = -x yaparsan artı sayılar eksiye döner."
  }
 },
 "fonk-us-alma": {
  "not": "<h3>Üs alma fonksiyonu</h3><p>Bir sayının kuvvetini bulmak için tabanı üs kadar kendisiyle çarparsın. Örneğin 2 üzeri 3 için 2'yi üç kez çarparsın.</p><p><code>us(int x, int y)</code> fonksiyonu sonucu tutan <code>s</code> değişkenini <b>1</b> ile başlatır. <code>for (i = 0; i &lt; y; i++)</code> döngüsü <code>y</code> kez döner ve her turda <code>s = s * x;</code> işlemini yapar.</p><p>Döngü bitince <code>return(s);</code> sonucu geri verir. <code>y</code> sıfırsa döngü hiç çalışmaz ve sonuç doğrudan 1 döner.</p>",
  "detay": {
   "ozet": "us fonksiyonu bir tam sayının negatif olmayan tam sayı kuvvetini döngüyle hesaplar.",
   "adimlar": [
    "x ve y sayılarını klavyeden oku.",
    "us fonksiyonunda s = 1 yap.",
    "Döngüyü y kez çalıştırıp her turda s = s * x yap.",
    "Dönen s değerini ekrana yazdır."
   ],
   "girdi": "İki tam sayı (x ve negatif olmayan y).",
   "cikti": "x üzeri y sonucu.",
   "dikkat": "Çarpma biriktiren s değişkenini 0 ile başlatırsan sonuç her zaman 0 çıkar."
  }
 },
 "fonk-faktoriyel": {
  "not": "<h3>Faktöriyel fonksiyonu</h3><p>Bir sayının faktöriyelini bulmak için 1'den o sayıya kadar tüm tam sayıları çarparsın. 0 faktöriyel matematikte 1 kabul edilir.</p><p><code>fakt(int n)</code> fonksiyonu <code>f = 1</code> ile başlar. <code>for (i = 2; i &lt;= n; i++)</code> döngüsü <code>i</code> değerini 2'den <code>n</code>'ye kadar artırıp her turda <code>f = f * i;</code> ile çarpar.</p><p><code>n</code> değeri 0 veya 1 ise döngü hiç dönmez ve <code>return(f);</code> doğrudan 1 döndürür.</p>",
  "detay": {
   "ozet": "fakt fonksiyonu girilen tam sayının faktöriyelini hesaplayıp geri döndürür.",
   "adimlar": [
    "n tam sayısını klavyeden oku.",
    "fakt fonksiyonunda f = 1 yap.",
    "i değişkenini 2'den n'ye kadar döndürüp f = f * i yap.",
    "Dönen f değerini ekrana yazdır."
   ],
   "girdi": "0 ile 12 arası bir tam sayı (n).",
   "cikti": "n faktöriyel değeri.",
   "dikkat": "13 ve üzerindeki faktöriyeller int sınırına sığmadığı için yanlış sonuç verir."
  }
 },
 "fonk-basamak-sayisi": {
  "not": "<h3>Basamak sayısı fonksiyonu</h3><p>Bir tam sayının kaç basamaklı olduğunu bulmak için son basamağını tek tek silip kaç kez sildiğini sayarsın.</p><p>C dilinde tam sayıyı 10'a bölmek son basamağı atar. <code>x = x / 10;</code> işlemi 345'i önce 34, sonra 3, sonra 0 yapar.</p><p><code>bassayi(int x)</code> fonksiyonu <code>sayac = 0</code> ile başlar ve en az bir kez çalışan <b>do-while döngüsü</b> kullanır. Böylece sayı 0 girilse bile döngü bir kez döner ve 1 basamak sonucu verir.</p>",
  "detay": {
   "ozet": "bassayi fonksiyonu negatif olmayan bir tam sayının basamak sayısını döndürür.",
   "adimlar": [
    "x tam sayısını klavyeden oku.",
    "Fonksiyonda sayac = 0 yap.",
    "do-while döngüsünde x = x / 10 yapıp sayac'ı 1 artır.",
    "x > 0 olduğu sürece devam et ve sayac'ı döndür."
   ],
   "girdi": "Negatif olmayan bir tam sayı (x).",
   "cikti": "Sayının basamak sayısı.",
   "dikkat": "sayac değişkenine başta 0 vermezsen sonuç rastgele bir sayının üzerine eklenir."
  }
 },
 "ptr-adres-ve-deger": {
  "not": "<h3>Adres ve değer (& ve *)</h3><p>Her değişken bilgisayar belleğinde bir kutuda durur ve her kutunun bir <b>adresi</b> vardır. Bir evin adresini kağıda yazıp o kağıtla eve gitmek gibi, bu adresi başka bir değişkende saklayabilirsin.</p><p><code>int *p;</code> adres tutan bir değişkendir (buna <b>işaretçi</b> veya <b>pointer</b> denir). <code>p = &x;</code> satırı <code>x</code> kutusunun adresini <code>p</code> içine yazar.</p><p><code>*p</code> ifadesi <code>p</code>'nin gösterdiği kutunun içindeki değere ulaşır. <code>*p = *p + 5;</code> yazınca aslında <code>x</code>'in değeri 5 artar, bu yüzden <code>x</code> ve <code>*p</code> aynı sayıyı yazdırır.</p>",
  "detay": {
   "ozet": "Pointer kullanarak x değişkeninin adresini tutar ve bu adres üzerinden x'in değerini 5 artırırsın.",
   "adimlar": [
    "x tam sayısını klavyeden oku.",
    "p = &x ile x'in adresini p'ye ata.",
    "*p = *p + 5 ile gösterilen değeri 5 artır.",
    "x ve *p değerlerini yan yana yazdır."
   ],
   "girdi": "Bir tam sayı (x).",
   "cikti": "5 artırılmış x ve *p değerleri (ikisi aynı).",
   "dikkat": "p değişkenine geçerli bir adres atamadan *p kullanırsan program çöker."
  }
 },
 "ptr-gosterdigini-degistirme": {
  "not": "<h3>Pointer ile kopyalama ve sıfırlama</h3><p>Bir kutudaki değeri başka bir kutuya kopyalamak ile o kutunun kendisini değiştirmek farklı şeylerdir.</p><p><code>p = &x;</code> ile <code>p</code> işaretçisi <code>x</code>'i gösterir. Sonraki <code>y = *p;</code> satırı <code>x</code>'in içindeki sayıyı alıp <code>y</code> kutusuna kopyalar.</p><p><code>*p = 0;</code> satırı <code>p</code>'nin gösterdiği <code>x</code> kutusunu sıfırlar. <code>y</code> ayrı bir kutu olduğu için içindeki kopya değişmez.</p>",
  "detay": {
   "ozet": "Pointer üzerinden x'in değerini y'ye kopyalayıp ardından x'i sıfırlarsın.",
   "adimlar": [
    "x ve y tam sayılarını klavyeden oku.",
    "p = &x ile p'yi x'in adresine bağla.",
    "y = *p ile x'in değerini y'ye kopyala.",
    "*p = 0 ile x'i sıfırla.",
    "x ve y'nin son değerlerini yazdır."
   ],
   "girdi": "İki tam sayı (x ve y).",
   "cikti": "Sıfırlanan x ve eski x değerini tutan y.",
   "dikkat": "y = *p satırı y ile x arasında bir bağ kurmaz, yalnız o anki değeri kopyalar."
  }
 },
 "ptr-dizi-gezme": {
  "not": "<h3>Pointer ile dizi gezme</h3><p>Bellekte yan yana duran sayı listesini (<b>dizi</b>) köşeli parantez yerine adresle de gezebilirsin. Yan yana duran posta kutularında ilkinin yerini bilince adım sayarak diğerlerine geçmek gibidir.</p><p>Dizinin adı ilk elemanın adresini verir; yani <code>p = a;</code> yazmak <code>p = &a[0];</code> yazmakla aynıdır.</p><p><code>p + i</code> ifadesi <code>i</code> adım ilerideki elemanın adresine gider. <code>*(p + i)</code> ise o adresteki sayıyı okur ve <code>a[i]</code> ile aynı sonucu verir.</p>",
  "detay": {
   "ozet": "5 elemanlı bir diziyi pointer aritmetiği kullanarak *(p + i) ifadesiyle yazdırırsın.",
   "adimlar": [
    "İlk döngüyle 5 tam sayıyı a dizisine oku.",
    "p = a ile dizinin başlangıç adresini p'ye ver.",
    "i sayacını 0'dan 4'e kadar döndür.",
    "Her turda *(p + i) değerini ekrana yazdır."
   ],
   "girdi": "5 adet tam sayı.",
   "cikti": "Girilen 5 sayı aynı sırayla.",
   "dikkat": "Parantezi unutur *p + i yazarsan sıradaki elemana gitmez, ilk elemanın değerine i eklersin."
  }
 },
 "ptr-takas-fonksiyonu": {
  "not": "<h3>Fonksiyonla takas (pointer parametre)</h3><p>Bir fonksiyona normal değişken gönderirsen sadece kopyası gider, asıl değişken değişmez. Asıl değişkenleri değiştirmek için onların adreslerini göndermen gerekir.</p><p><code>takas(&x, &y);</code> çağrısı <code>x</code> ve <code>y</code>'nin adreslerini fonksiyona iletir. Fonksiyon <code>int *a, int *b</code> pointer parametreleriyle bu adresleri alır.</p><p>İki bardağın içindeki suyu yer değiştirmek için üçüncü boş bir bardak kullanmaya benzer; <code>t</code> değişkeni geçici olarak <code>*a</code> değerini tutar. Sonra <code>*a = *b;</code> ve <code>*b = t;</code> ile asıl kutular yer değiştirir.</p>",
  "detay": {
   "ozet": "takas fonksiyonuna adres göndererek main içindeki x ve y değişkenlerinin değerlerini yer değiştirirsin.",
   "adimlar": [
    "x ve y tam sayılarını klavyeden oku.",
    "takas(&x, &y) ile değişkenlerin adreslerini gönder.",
    "Fonksiyonda t = *a; *a = *b; *b = t; ile takası yap.",
    "main içinde yer değiştirmiş x ve y değerlerini yazdır."
   ],
   "girdi": "İki tam sayı (x ve y).",
   "cikti": "Yer değiştirmiş x ve y değerleri.",
   "dikkat": "Geçici t değişkeni olmadan *a = *b yaparsan *a'nın eski değeri kaybolur."
  }
 },
 "matris-yazdir-ve-topla": {
  "not": "<h3>Matrisi tablo olarak yazdırma</h3><p>Satır ve sütunlardan oluşan iki boyutlu sayı tablosuna <b>matris</b> denir. <code>a[i][j]</code> ifadesi <code>i</code>. satır ve <code>j</code>. sütundaki elemanı verir; sıra numaraları (<b>indis</b>) 0'dan başlar.</p><p>İlk iç içe döngü <code>n</code> boyutundaki kare tabloyu klavyeden okur. İkinci iç içe döngü ise her satırı yan yana yazdırırken <code>T = T + a[i][j];</code> ile toplamı biriktirir.</p><p>Her satır bitince <code>printf(\"\\n\");</code> ile alt satıra geçilir ve en sonda <code>T</code> ekrana basılır.</p>",
  "detay": {
   "ozet": "nxn boyutunda bir matrisi okuyup tablo halinde yazdırır ve tüm elemanlarının toplamını bulursun.",
   "adimlar": [
    "Önce n boyutunu, sonra iç içe döngüyle n×n elemanı a matrisine oku.",
    "İkinci iç içe döngüde her a[i][j] değerini yazdır.",
    "Yazdırırken her elemanı T toplamına ekle.",
    "Her satırın sonunda \\n ile alt satıra geç.",
    "En sonda T toplamını yazdır."
   ],
   "girdi": "Önce n, sonra satır satır n×n tam sayı.",
   "cikti": "Matris tablosu ve altında tüm elemanların toplamı.",
   "dikkat": "Alt satıra geçme komutunu iç döngünün içine koyarsan sayılar tablo değil tek sütun olur."
  }
 },
 "matris-en-buyuk-ve-yeri": {
  "not": "<h3>Matriste en büyük eleman ve yeri</h3><p>Bir sayı tablosundaki en büyük sayıyı ve tam yerini bulmak için ilk elemanı şimdiki rekor sayarsın.</p><p>Kod matrisi okuduktan sonra <code>enb = a[0][0];</code> yapar ve yer bilgisini <code>bi = 0, bj = 0</code> olarak tutar.</p><p>İç içe döngü tüm hücreleri gezer. <code>a[i][j] > enb</code> olduğunda hem yeni rekoru <code>enb</code>'ye hem de satır ve sütun indisini <code>bi</code> ile <code>bj</code>'ye kaydeder.</p>",
  "detay": {
   "ozet": "nxn matristeki en büyük elemanı ve bu elemanın satır ile sütun indisini bulursun.",
   "adimlar": [
    "n değerini ve matrisin tüm elemanlarını oku.",
    "enb = a[0][0], bi = 0 ve bj = 0 olarak başlat.",
    "Matrisi gez; a[i][j] > enb ise enb, bi ve bj değerlerini güncelle.",
    "enb, bi ve bj değerlerini yan yana yazdır."
   ],
   "girdi": "Önce n, sonra satır satır n×n tam sayı.",
   "cikti": "En büyük değer, satır indisi ve sütun indisi.",
   "dikkat": "enb değişkenini 0 ile başlatırsan bütün sayılar negatif olduğunda yanlış sonuç çıkar."
  }
 },
 "matris-kosegen-alti-ustu": {
  "not": "<h3>Köşegenin altı ve üstü</h3><p>Kare bir matriste sol üstten sağ alta uzanan çapraza <b>ana köşegen</b> denir ve burada satır ile sütun eşittir (<code>i == j</code>).</p><p>Köşegenin altındaki hücrelerde satır indisi sütundan büyüktür (<code>i > j</code>). Üstündeki hücrelerde ise sütun indisi satırdan büyüktür (<code>j > i</code>).</p><p>Kod tüm matrisi gezerken <code>i > j</code> olanları <code>T1</code>'e, <code>j > i</code> olanları <code>T2</code>'ye ekler ve ikisini yazdırır.</p>",
  "detay": {
   "ozet": "Kare matriste ana köşegenin altında ve üstünde kalan elemanların toplamlarını ayrı ayrı hesaplarsın.",
   "adimlar": [
    "n değerini ve matris elemanlarını oku.",
    "Matrisi iç içe döngüyle gez.",
    "i > j ise a[i][j] değerini T1 toplamına ekle.",
    "j > i ise a[i][j] değerini T2 toplamına ekle.",
    "T1 ve T2 değerlerini yan yana yazdır."
   ],
   "girdi": "Önce n, sonra satır satır n×n tam sayı.",
   "cikti": "Önce köşegen altı toplamı (T1), sonra üstü toplamı (T2).",
   "dikkat": "i >= j veya j >= i yazarsan ana köşegenin kendisi de toplama dahil olur."
  }
 },
 "matris-devrik": {
  "not": "<h3>Matrisin devriği (transpoz)</h3><p>Bir tablonun satırlarını sütun, sütunlarını satır yapmak istediğinde satır ve sütun indislerini yer değiştirirsin. Bu yeni tabloya matrisin <b>devriği</b> (<b>transpoz</b>) denir.</p><p>Kod önce <code>a</code> matrisini okur. Ardından <code>b[i][j] = a[j][i];</code> atamasıyla her elemanı yeni <code>b</code> matrisine aktarır.</p><p>Atama yapılırken aynı döngü içinde <code>b[i][j]</code> ekrana tablo halinde yazdırılır.</p>",
  "detay": {
   "ozet": "a matrisinin satırlarını sütun yaparak b matrisine kopyalar ve tablo halinde yazdırırsın.",
   "adimlar": [
    "n değerini ve a matrisinin elemanlarını oku.",
    "İç içe döngüyle b[i][j] = a[j][i] atamasını yap.",
    "Her b[i][j] değerini ekrana yazdır.",
    "Her satırın sonunda \\n ile alt satıra geç."
   ],
   "girdi": "Önce n, sonra satır satır n×n tam sayı.",
   "cikti": "Devrik matrisin tablo görünümü.",
   "dikkat": "Ayrı bir b dizisi yerine doğrudan a[i][j] = a[j][i] yazarsan eski verilerin üzerine yazarsın."
  }
 },
 "matris-en-buyuk-satir-toplami": {
  "not": "<h3>Toplamı en büyük satır</h3><p>Bir matriste hangi satırın toplamı en büyükse onu bulmak için her satırı ayrı ayrı toplar ve en yüksek toplamı akılda tutarsın.</p><p>Dıştaki döngü her satıra geçerken <code>T = 0;</code> ile satır toplamını sıfırlar. İçteki döngü o satırdaki tüm sütunları <code>T</code> içinde toplar.</p><p><code>if (i == 0 || T > enb)</code> koşulu ilk satırı doğrudan rekor yapar, sonraki satırlarda daha büyük toplam gelirse <code>enb</code> ve satır indisi <code>yer</code> güncellenir.</p>",
  "detay": {
   "ozet": "nxn matrisin her satırını ayrı toplayarak en büyük toplamı ve o satırın indisini bulursun.",
   "adimlar": [
    "n değerini ve matris elemanlarını oku.",
    "Her satırın başında T = 0 yapıp satırdaki elemanları topla.",
    "İlk satırsa (i == 0) veya T > enb ise enb ve yer değerlerini güncelle.",
    "Döngü bitince enb ve yer değerlerini yazdır."
   ],
   "girdi": "Önce n, sonra satır satır n×n tam sayı.",
   "cikti": "En büyük satır toplamı ve satır indisi.",
   "dikkat": "T değişkenini her yeni satırın başında sıfırlamazsan önceki satırların toplamı üstüne eklenir."
  }
 },
 "zor-sise-dolum-hatti": {
  "not": "<h3>Zor · Şişe dolum hattı</h3><p>Sensörden gelen verilerle şişe geçişini takip edip her şişeyi eksik, tam ya da taşan diye ayırırsın. Bir fabrikada peş peşe iki az dolmuş şişe görünce arıza var deyip bandı durdurmak gibidir.</p><p><code>bant == 0</code> iken şişe sensörün önündedir; kod ölçüm sayısını (<code>say</code>) artırır ve en yüksek <code>seviye</code> değerini <code>mx</code> içinde tutar.</p><p><code>bant</code> 0'dan farklı olunca şişe bitmiş sayılır. En az 3 ölçüm varsa (<code>say >= 3</code>) <code>mx</code> değerine göre sınıflandırma yapılır; <code>mx &lt; 90</code> ise <code>eksik</code> ve art arda eksik sayacı <code>ard</code> artar, değilse <code>ard = 0</code> olur.</p><p>Şişe bitiminde <code>say</code> ve <code>mx</code> sıfırlanır. <code>ard == 2</code> olunca döngü durur, ekrana <code>HAT DURDU</code> ve sayaçlar yazılır.</p>",
  "detay": {
   "ozet": "Sensör verilerini okuyarak her şişenin doluluk sınıfını sayar ve üst üste iki eksik şişede hattı durdurursun.",
   "girdi": "bant ve seviye tam sayı çiftleri; bitiş için -1 -1.",
   "adimlar": [
    "bant != -1 ve ard < 2 olduğu sürece bant ve seviye çiftlerini oku.",
    "bant == 0 ise say sayacını artır ve seviye > mx ise mx'i güncelle.",
    "bant != 0 ve say >= 3 ise mx değerine göre eksik, tam veya tasan sayacını ve enCok değerini güncelle.",
    "Eksik şişede ard'ı artır, tam veya taşan şişede ard = 0 yap.",
    "Şişe bittiğinde say ve mx değerlerini sıfırla.",
    "Döngü bitince ard == 2 ise HAT DURDU yaz, ardından tüm sayaçları yazdır."
   ],
   "cikti": "Hat durduysa HAT DURDU, ardından eksik, tam, tasan ve enCok değerleri.",
   "ornek": "Girdi: 1 0 0 40 0 80 0 95 0 90 1 0 -1 -1 → Ekran: eksik=0 tam=1 tasan=0 enCok=0",
   "dikkat": "Her şişe bitiminde say ve mx değerlerini sıfırlamazsan önceki şişenin ölçümleri yeni şişeye karışır."
  }
 },
 "zor-asansor-hatirlayicisi": {
  "not": "<h3>Zor · Asansör hatırlayıcısı</h3><p>0 ile 9 arası katları olan bir asansörün kaç kat yol gittiğini ve kaç kez yön değiştirdiğini takip edersin. Hatalı katlar ve bulunulan kata basılan düğmeler hareket oluşturmaz.</p><p><code>hedef > 9</code> ise <code>hata</code>, <code>hedef == kat</code> ise <code>bosa</code> sayacı artar. Geçerli ve farklı bir kat geldiğinde hareket hesaplanır.</p><p>Yeni hareket <code>hedef - kat</code> farkıyla bulunur. Önceki <code>yon</code> ile bu farkın çarpımı sıfırdan küçükse (<code>yon * (hedef - kat) &lt; 0</code>) asansör ters yöne dönmüştür ve <code>deg</code> artar.</p><p>Sonra <code>yon</code> ve <code>kat</code> güncellenir, adımın işaretsiz değeri <code>yol</code> toplamına eklenir ve en uzun yolculuk <code>enUzun</code> içinde saklanır.</p>",
  "detay": {
   "ozet": "Girilen kat isteklerine göre asansörün toplam yolunu, yön değişimlerini, hatalı ve boşa basımları hesaplarsın.",
   "girdi": "Hedef kat numaraları; bitiş için -1.",
   "adimlar": [
    "hedef değerini -1 olana kadar döngüyle oku.",
    "hedef > 9 ise hata'yı, hedef == kat ise bosa'yı artır.",
    "Geçerli harekette yon * (hedef - kat) < 0 ise deg sayacını artır.",
    "yon = hedef - kat yap, mutlak değerini adim olarak yol ve enUzun'a işle, kat'ı güncelle.",
    "Döngü bitince yol, deg, bosa, hata, enUzun ve kat değerlerini yazdır."
   ],
   "cikti": "yol, deg, bosa, hata, enUzun ve kat değerleri tek satırda.",
   "ornek": "Girdi: 5 5 9 2 12 2 3 0 7 -1 → Ekran: yol=27 deg=4 bosa=2 hata=1 enUzun=7 kat=7",
   "dikkat": "Hatalı veya boşa isteklerde asansör kıpırdamadığı için yon değişkenini güncelleme."
  }
 },
 "zor-kucuk-otopark": {
  "not": "<h3>Zor · Küçük otopark</h3><p>Dört araçlık bir otoparkın giriş, çıkış ve ücret hesabını iki ayrı diziyle yönetirsin. Otopark görevlisinin dört bölmeli bir tahtaya giren aracın plakasını ve saatini yazıp çıkarken silmesi gibidir.</p><p><code>plaka[4]</code> başlangıçta sıfırlarla doludur; 0 o bölmenin boş olduğunu gösterir. <code>giris[4]</code> ise araçların giriş anındaki <code>zaman</code> değerini saklar.</p><p>Pozitif <code>x</code> giriş, negatif <code>x</code> çıkış demektir. Döngü her olayda <code>zaman</code> sayacını 1 artırır, aracın içeride olup olmadığını <code>var</code> ile ve boş bölme olup olmadığını <code>k</code> ile bulur.</p><p>Geçerli girişte <code>giren</code> ve <code>icerde</code> artar. Geçerli çıkışta <code>(zaman - giris[var]) * 5</code> ücreti <code>gelir</code>'e eklenir, <code>plaka[var] = 0</code> yapılır ve <code>icerde</code> azalır.</p>",
  "detay": {
   "ozet": "4 bölmeli otoparkta paralel iki diziyle araç giriş çıkışlarını, hataları ve toplam geliri takip edersin.",
   "girdi": "Pozitif plaka (giriş), negatif plaka (çıkış); bitiş için 0.",
   "adimlar": [
    "plaka dizisini 0 ile başlat ve x != 0 olduğu sürece sayıları oku.",
    "Her olayda zaman'ı 1 artır, diziyi tarayarak aracın yerini (var) ve boş yeri (k) bul.",
    "x > 0 ise içerideyse muk'u, yer yoksa dolu'yu artır; boş yer varsa plaka[k] ve giris[k] yazıp giren ile icerde'yi artır.",
    "x < 0 ise araç yoksa hata'yı artır; varsa ücreti gelir'e ekleyip plaka[var] = 0 yap ve icerde'yi azalt.",
    "Döngü bitince giren, dolu, muk, hata, gelir ve icerde değerlerini yazdır."
   ],
   "cikti": "giren, dolu, muk, hata, gelir ve icerde değerleri tek satırda.",
   "ornek": "Girdi: 11 12 11 13 14 15 -12 15 -99 16 -11 17 0 → Ekran: giren=6 dolu=2 muk=1 hata=1 gelir=75 icerde=4",
   "dikkat": "Çıkış girdisi negatif geldiği için dizide plaka ararken -x değerini de kontrol etmeyi unutma."
  }
 },
 "zor-sera-termostati": {
  "not": "<h3>Zor · Sera termostatı</h3><p>Isıtıcının sürekli açılıp kapanmasını önlemek için iki ayrı sınır kullanırsın. Sıcaklık 18 derecenin altına inince ısıtıcı açılır, 22 dereceye çıkınca kapanır. Evdeki kombinin 18 derecede yanıp 22 dereceye ulaşana kadar sönmemesi de aynı mantıkla çalışır.</p><p><code>while(scanf(\"%d\",&t) && t!=-999)</code> satırı, sen <code>-999</code> girene kadar sıcaklıkları tekrar tekrar okur (buna <b>döngü</b> denir). Isıtıcı kapalıyken <code>t&lt;18</code> olursa <code>acik=1</code> yapılır ve <code>acilma</code> bir artar. <code>t>=22</code> olunca <code>acik=0</code> yapılır.</p><p>Her adımda <code>acikDk+=acik;</code> satırı açık geçen dakikayı sayar. Sıcaklık 5 derecenin altında kaldıkça <code>ard</code> artar ve tam <code>3</code> olduğunda <code>don</code> bir artar.</p><p><code>en</code> en düşük, <code>ust</code> en yüksek sıcaklığı tutar. Döngü bitince beş sonuç tek satırda yazdırılır.</p>",
  "detay": {
   "ozet": "Sıcaklık 18'in altına inince ısıtıcıyı açar, 22 ve üstüne çıkınca kapatır, açık süreyi, don alarmlarını ve uç sıcaklıkları hesaplar.",
   "girdi": "Tam sayı sıcaklıklar, bitirmek için -999.",
   "adimlar": [
    "t değerini oku ve -999 olmadığı sürece döngüyü sürdür.",
    "acik 0 ve t<18 ise acik değerini 1 yapıp acilma sayacını artır, t>=22 ise acik değerini 0 yap.",
    "acikDk değerine acik değerini ekle.",
    "t<5 ise ard sayacını artırıp 3 olduğunda don sayacını 1 artır, değilse ard değerini sıfırla.",
    "en ve ust değerlerini güncelle, döngü bitince tüm sonuçları yazdır."
   ],
   "cikti": "acilma=a acikDk=b don=c en=d ust=e",
   "ornek": "Girdi: 20 17 16 19 21 22 21 17 4 3 2 3 20 22 19 -999 → Ekran: acilma=2 acikDk=10 don=1 en=2 ust=22",
   "dikkat": "Don sayacını ard>=3 yerine yalnız ard==3 iken artır, yoksa aynı soğuk seride birden fazla kez sayılır."
  }
 },
 "cikmis-dizi-siralama": {
  "not": "<h3>Çıkmış · Dizi sıralama</h3><p>Girdiğin sayıları küçükten büyüğe sıralamak için önce onları yan yana kutularda tutarsın (buna <b>dizi</b> denir). Burada sayılar okunduğu anda yerine yerleştirilir.</p><p>Dış <code>for</code> döngüsü <code>a[i]</code> kutusuna yeni sayıyı okur. Hemen ardından iç <code>for(j=0;j&lt;i;j++)</code> döngüsü bu yeni sayıyı önceki tüm sayılarla karşılaştırır.</p><p>Önceki <code>a[j]</code> sayısı <code>a[i]</code> sayısından büyükse iki sayının yeri değişir. Yer değiştirirken değer kaybolmasın diye geçici <code>t</code> değişkeni kullanılır (buna <b>takas</b> denir).</p><p>Son <code>for</code> döngüsü, sıralanmış <code>a</code> dizisini baştan sona boşlukla ekrana yazar.</p>",
  "detay": {
   "ozet": "Klavyeden okunan her sayıyı önceki elemanlarla karşılaştırıp yer değiştirerek diziyi küçükten büyüğe sıralar.",
   "girdi": "Önce eleman sayısı n (en çok 20), sonra n adet tam sayı.",
   "adimlar": [
    "Eleman sayısını n değişkenine oku.",
    "Dış döngüde her a[i] değerini klavyeden al.",
    "İç döngüde j=0'dan i-1'e kadar a[j]>a[i] ise t yardımıyla iki elemanın yerini değiştir.",
    "Sıralanan a dizisini baştan sona ekrana yazdır."
   ],
   "cikti": "Küçükten büyüğe sıralanmış sayılar.",
   "ornek": "Girdi: 3 10 5 2 → Ekran: 2 5 10",
   "dikkat": "İki sayının yerini değiştirirken geçici t değişkeni kullanmazsan ilk değer silinir."
  }
 },
 "cikmis-20x20-iki-boyutlu-dizi": {
  "not": "<h3>Çıkmış · 20x20 iki boyutlu dizi</h3><p>Sayılardan oluşan bir tablo kurmak için satır ve sütunlu bir yapı kullanırsın (buna <b>iki boyutlu dizi</b> denir). Sinema salonundaki koltukları sıra ve koltuk numarasıyla bulmak gibi düşünebilirsin.</p><p><code>int a[20][20];</code> satırı 20 satır ve 20 sütundan oluşan 400 kutu açar. İlk iç içe <b>döngü</b>, her kutuya satır ve sütun sıra numaralarının (<b>indis</b>) toplamı olan <code>i+j</code> değerini yazar.</p><p>İkinci iç içe döngü bu tabloyu ekrana basar. <code>printf(\"%3d\",a[i][j]);</code> her sayıyı 3 karakterlik alana hizalar.</p><p>Her satır bittiğinde <code>printf(\"\\n\");</code> çalışır ve bir alt satıra geçilir.</p>",
  "detay": {
   "ozet": "20x20 boyutundaki tabloyu satır ve sütun sıra numaralarının toplamıyla doldurup düzenli biçimde ekrana yazar.",
   "girdi": "Yok.",
   "adimlar": [
    "20x20 boyutunda a[20][20] dizisini tanımla.",
    "İlk iç içe döngüyle her a[i][j] kutusuna i+j değerini yaz.",
    "İkinci iç içe döngüyle her elemanı %3d biçimiyle yan yana yazdır.",
    "Her satırın sonunda \\n ile alt satıra geç."
   ],
   "cikti": "20 satırlık hizalı sayı tablosu.",
   "ornek": "Girdi: Yok → Ekran: 0 1 2... / ... / 19 20 21...",
   "dikkat": "Alt satıra geçme komutunu iç döngünün içine değil, iç döngü bittikten hemen sonraya yaz."
  }
 },
 "cikmis-yildizdan-baklava": {
  "not": "<h3>Çıkmış · Yıldızdan baklava</h3><p>Yıldızlarla simetrik bir baklava dilimi çizmek için her satırda önce boşluk, sonra yıldız basarsın. Bu kod tüm şekli tek bir dış <b>döngü</b> ile çizer.</p><p><code>for(i=1-n;i&lt;n;i++)</code> döngüsü negatiften başlar, sıfırdan geçer ve pozitife çıkar. Örneğin <code>n</code> 3 ise <code>i</code> sırasıyla -2, -1, 0, 1 ve 2 olur.</p><p>İlk iç döngü <code>j&lt;=i || j&lt;=-i</code> koşuluyla <code>i</code> değerinin sıfıra uzaklığı kadar boşluk basar. İkinci iç döngü kaldığı <code>j</code> değerinden devam eder ve <code>j&lt;2*n-i && j&lt;2*n+i</code> koşuluyla yıldızları yazar.</p><p>Her satır bitince <code>printf(\"\\n\");</code> ile alt satıra geçilir ve simetrik şekil tamamlanır.</p>",
  "detay": {
   "ozet": "Girilen n değerine göre i sayacını 1-n'den n-1'e yürüterek tek dış döngüyle simetrik yıldız baklava çizer.",
   "girdi": "Baklavanın yarı yüksekliği olan tam sayı n.",
   "adimlar": [
    "Kullanıcıdan n değerini oku.",
    "Dış döngüyü i=1-n değerinden i<n olana kadar çalıştır.",
    "İlk iç döngüde j<=i || j<=-i koşuluyla satır başı boşluklarını yazdır.",
    "İkinci iç döngüde j kaldığı yerden devam ederek j<2*n-i && j<2*n+i koşuluyla yıldızları bas.",
    "Her satır sonunda \\n ile alt satıra geç."
   ],
   "cikti": "Yıldızlardan oluşan simetrik baklava şekli.",
   "ornek": "Girdi: 3 → Ekran:\n  *\n ***\n*****\n ***\n  *",
   "dikkat": "İkinci iç döngüde j değerini sıfırlama, boşluk döngüsünün bıraktığı yerden devam etmesi gerekir."
  }
 },
 "cikmis-sayi-kadar-yazdir": {
  "not": "<h3>Çıkmış · Sayı kadar yazdır</h3><p>Listedeki her sayıyı kendi değeri kadar art arda yazdırmak için iç içe iki <b>döngü</b> kurarsın. <code>int a[4]={1,3,5,7};</code> satırı dört sayılık hazır bir <b>dizi</b> oluşturur.</p><p>Dış <code>for(i=0;i&lt;4;i++)</code> döngüsü dizideki kutuları sırayla seçer. İç <code>for(j=0;j&lt;a[i];j++)</code> döngüsü ise o kutudaki sayı kaçsa o kadar kez döner.</p><p>İç döngüde <code>printf(\"%d\",a[i]);</code> boşluk bırakmadan sayıyı yazar. Böylece 1 bir kez, 3 üç kez, 5 beş kez ve 7 yedi kez basılır.</p>",
  "detay": {
   "ozet": "Hazır {1, 3, 5, 7} dizisindeki her sayıyı kendi değeri kadar tekrar ederek bitişik yazdırır.",
   "girdi": "Yok (kod içinde sabit {1, 3, 5, 7} dizisi var).",
   "adimlar": [
    "1, 3, 5, 7 değerleriyle a[4] dizisini tanımla.",
    "Dış döngüde i=0'dan 3'e kadar dizinin elemanlarını sırayla seç.",
    "İç döngüde j=0'dan a[i]-1'e kadar dönerek a[i] değerini ekrana yazdır."
   ],
   "cikti": "1333555557777777",
   "ornek": "Dizi: {1, 3, 5, 7} → Ekran: 1333555557777777",
   "dikkat": "İç döngünün sınırını sıra numarası olan i değil, elemanın değeri olan a[i] yap."
  }
 },
 "cikmis-kapi-sensoru-eve-kac-kisi-girdi": {
  "not": "<h3>Çıkmış · Kapı sensörü: eve kaç kişi girdi?</h3><p>İki sensörden hangisinin önce kesildiğine bakarak bir kişinin içeri mi girdiğini yoksa dışarı mı çıktığını anlarsın. Mağaza kapılarındaki karşılıklı ışık sensörleri de geçiş yönünü bu yolla ayırır.</p><p><code>while(s1!=-1)</code> döngüsü <code>s1</code> değeri <code>-1</code> olana kadar sensör çiftlerini okur. Geçişin hangi aşamada olduğu <code>durum</code> değişkeninde tutulur.</p><p>Önce <code>s1</code> kesilip (<code>0 1</code>) ardından ikisi de kesilirse (<code>0 0</code>) <code>durum</code> 2 olur; tekrar <code>1 1</code> gelince <code>giren</code> bir artar. Tersi sırada önce <code>s2</code> kesilip (<code>1 0</code>) geçiş tamamlanırsa <code>cikan</code> bir artar.</p><p>Kişi ortadan geri dönerse <code>durum</code> sıfırlanır. Döngü bitince giren, çıkan ve <code>giren-cikan</code> ile evdeki kişi sayısı yazdırılır.</p>",
  "detay": {
   "ozet": "İki kapı sensöründen gelen 0 ve 1 çiftlerinin sırasını takip ederek eve giren, çıkan ve içeride kalan kişi sayısını bulur.",
   "girdi": "s1 ve s2 tam sayı çiftleri, bitirmek için s1 yerine -1.",
   "adimlar": [
    "durum, giren ve cikan değişkenlerini 0 yapıp ilk s1, s2 çiftini oku.",
    "s1 değeri -1 olmadığı sürece döngüyü çalıştır.",
    "Sensör çiftlerine göre durum değerini 0 ile 4 arasında güncelle.",
    "durum 2 iken 1 1 gelirse giren sayacını, durum 4 iken 1 1 gelirse cikan sayacını artırıp durum değerini 0 yap.",
    "Döngü bitince giren, cikan ve giren-cikan değerlerini ekrana yazdır."
   ],
   "cikti": "giren=X cikan=Y evde=Z",
   "ornek": "Girdi: 0 1, 0 0, 1 1, 1 0, 0 0, 1 1, -1 0 → Ekran: giren=1 cikan=1 evde=0",
   "dikkat": "Kişi ikinci sensörü kesmeden 1 1 ile geri dönerse durumu 0 yapıp yarım geçişi iptal et."
  }
 },
 "cikmis-kasiyer-bandi": {
  "not": "<h3>Çıkmış · Kasiyer bandı</h3><p>Kasiyer bandından geçen bir ürün sensörün önündeyken arka arkaya birçok kez <code>0</code> üretir. Aynı ürünü tek kez saymak için yalnız boşluktan ürüne geçiş anını yakalarsın.</p><p>Kod bir önceki okumayı <code>onceki</code> değişkeninde saklar ve başlangıçta <code>1</code> yapar. <code>while(s!=-1)</code> döngüsü <code>-1</code> gelene kadar yeni <code>s</code> değerlerini okur.</p><p><code>if(onceki==1 && s==0)</code> koşulu, değerin 1'den 0'a döndüğü ilk anı yakalar ve <code>sayi</code> sayacını bir artırır. Her adımın sonunda <code>onceki=s;</code> ile son değer saklanır ve döngü bitince toplam yazdırılır.</p>",
  "detay": {
   "ozet": "Bant sensöründen gelen 1 ve 0 verilerinde yalnız 1'den 0'a geçiş anlarını sayarak toplam ürün adedini bulur.",
   "girdi": "1 ve 0 değerleri, bitirmek için -1.",
   "adimlar": [
    "onceki=1 ve sayi=0 olarak tanımla, ilk s değerini oku.",
    "s değeri -1 olmadığı sürece döngüyü sürdür.",
    "onceki 1 ve s 0 ise sayi değerini 1 artır.",
    "onceki değişkenine s değerini yaz ve yeni s değerini oku.",
    "Döngü bitince urun sayisi=X biçiminde sonucu yazdır."
   ],
   "cikti": "urun sayisi=X",
   "ornek": "Girdi: 1 1 0 0 1 0 -1 → Ekran: urun sayisi=2",
   "dikkat": "Her 0 değerinde sayacı artırırsan uzun bir ürünü birden fazla kez sayarsın, yalnız 1'den 0'a geçişi say."
  }
 },
 "cikmis-kargo-bandi-a-ve-b-kutulari": {
  "not": "<h3>Çıkmış · Kargo bandı: A ve B kutuları</h3><p>Banttan geçen kısa A kutusu yalnız alt sensörü keser, uzun B kutusu ise hem alt hem üst sensörü keser. Kutuyu hangi türden sayacağına, kutu sensörün önünden tamamen çekilince karar verirsin.</p><p><code>alt==0</code> olduğunda kutu geçiyor demektir ve <code>kutu=1</code> yapılır. Bu sırada <code>ust==0</code> görülürse kutunun uzun olduğunu hatırlamak için <code>ustvar=1</code> işaretlenir.</p><p><code>alt</code> tekrar <code>1</code> olduğunda <code>kutu==1</code> ise geçiş bitmiştir. <code>ustvar==1</code> ise <code>b</code>, değilse <code>a</code> bir artırılır ve iki işaret de sıfırlanır.</p><p><code>alt</code> değeri <code>-1</code> olunca döngü biter ve <code>A=%d B=%d</code> biçimiyle sonuç yazdırılır.</p>",
  "detay": {
   "ozet": "Alt ve üst sensör verilerine bakarak banttan geçen kutuları kısa (A) ve uzun (B) olarak ayırıp sayar.",
   "girdi": "alt ve ust tam sayı çiftleri, bitirmek için -1 -1.",
   "adimlar": [
    "kutu, ustvar, a ve b değişkenlerini 0 yap, ilk alt ve ust değerlerini oku.",
    "alt değeri -1 olmadığı sürece döngüyü çalıştır.",
    "alt 0 ise kutu=1 yap, bu sırada ust de 0 ise ustvar=1 yap.",
    "alt 0 değilken kutu 1 ise ustvar durumuna göre b veya a sayacını artırıp kutu ve ustvar değerlerini sıfırla.",
    "Yeni çifti oku, döngü bitince A ve B sayılarını yazdır."
   ],
   "cikti": "A=x B=y",
   "ornek": "Girdi: 1 1 0 1 0 1 1 1 0 0 0 0 1 1 -1 -1 → Ekran: A=1 B=1",
   "dikkat": "Kutuyu ilk gördüğün anda değil, alt sensör tekrar 1 olup kutu tamamen geçince say."
  }
 },
 "cikmis-zincir-atama-e-kac-olur": {
  "not": "<h3>Çıkmış · Zincir atama: e kaç olur?</h3><p>Aynı değeri tek satırda birden çok değişkene verebilirsin. C dilinde <code>a=b=c=8;</code> gibi ardışık atamalar sağdan sola doğru çalışır (buna <b>zincir atama</b> denir).</p><p>Önce <code>e=2;</code> ile <code>e</code> kutusuna 2 konur. Sonra <code>a=b=c=8;</code> satırı <code>c</code>, <code>b</code> ve <code>a</code> değişkenlerinin üçüne de 8 verir.</p><p><code>d=a-7;</code> satırı <code>d</code> değerini 1 yapar. Ardından <code>e=c+3;</code> satırı <code>e</code> kutusuna 11 yazar ve eski 2 değeri silinir. Rehberde bir kişinin numarasını değiştirince eskisinin silinip yenisinin kalması gibi düşünebilirsin.</p><p>Son satırdaki <code>printf(\"e=%d\\n\",e);</code> ekrana <code>e=11</code> yazar.</p>",
  "detay": {
   "ozet": "Değişkenlere zincir atama ve aritmetik işlemlerle değer verip e değişkeninin son değerini ekrana yazar.",
   "girdi": "Yok.",
   "adimlar": [
    "int türünde a, b, c, d ve e değişkenlerini tanımla.",
    "e=2 ve a=b=c=8 atamalarını yap.",
    "d=a-7 ve e=c+3 işlemlerini sırayla uygula.",
    "e değişkeninin son değerini ekrana yazdır."
   ],
   "cikti": "e=11",
   "ornek": "Girdi: Yok → Ekran: e=11",
   "dikkat": "Bir değişkene yeni değer atadığında önceki değer tamamen silinir."
  }
 },
 "cikmis-char-ile-harf-yazdirma": {
  "not": "<h3>Çıkmış · char ile harf yazdırma</h3><p>Tek bir harfi saklamak için <b>karakter</b> türü olan <code>char</code> kullanılır. Her harf bellekte ayrı bir kutuda durur ve tek tırnak içine yazılır.</p><p><code>char a='E',b='L',c='A',d='Z',e='I',f='G';</code> satırı altı kutu açıp harfleri yerleştirir.</p><p><code>printf(\"\\n %c%c%c%c%c%c\\n\",a,b,c,d,e,f);</code> satırındaki her <code>%c</code>, sıradaki harfin yerini tutar (buna <b>biçim belirleyici</b> denir). Böylece ekranda bir boşlukla birlikte <code>ELAZIG</code> yazar.</p>",
  "detay": {
   "ozet": "Altı char değişkenine tek tek atanan ELAZIG harflerini %c ile yan yana ekrana yazdırır.",
   "girdi": "Yok.",
   "adimlar": [
    "char türünde a, b, c, d, e, f değişkenlerini oluşturup E, L, A, Z, I, G harflerini ata.",
    "printf içinde altı tane %c kullanarak harfleri sırayla yan yana yazdır.",
    "getch ile ekranı beklet."
   ],
   "cikti": "ELAZIG",
   "ornek": "Girdi: Yok → Ekran: ELAZIG",
   "dikkat": "Tek karakter atarken çift tırnak yerine tek tırnak ('E') kullan."
  }
 },
 "cikmis-int-float-toplama": {
  "not": "<h3>Çıkmış · int + float toplama</h3><p>Bir tam sayı ile ondalıklı sayıyı topladığında sonuç ondalıklı çıkar. Bu yüzden sonucu ekrana basarken ondalıklı biçimi seçersin.</p><p>Kod <code>int a;</code> ile tam sayı, <code>float b;</code> ile ondalıklı sayı kutusu açar. <code>scanf(\"%d\",&a);</code> ilk sayıyı, <code>scanf(\"%f\",&b);</code> ikinci sayıyı okur.</p><p>Ayrı bir toplam değişkeni tanımlanmaz. <code>printf(\"Toplama isleminin sonucu=%f\",a+b);</code> satırı <code>a+b</code> toplamını doğrudan hesaplayıp <code>%f</code> ile ondalıklı olarak yazdırır.</p>",
  "detay": {
   "ozet": "Klavyeden bir tam sayı ile bir ondalıklı sayı okuyup toplamlarını doğrudan ondalıklı olarak ekrana yazar.",
   "girdi": "Önce bir tam sayı (a), sonra bir ondalıklı sayı (b).",
   "adimlar": [
    "int a ve float b değişkenlerini tanımla.",
    "scanf ile %d kullanarak a tam sayısını, %f kullanarak b ondalıklı sayısını oku.",
    "a+b toplamını printf içinde %f biçimiyle ekrana yazdır."
   ],
   "cikti": "Toplama isleminin sonucu=X.XXXXXX",
   "ornek": "Girdi: 3 2.5 → Ekran: Toplama isleminin sonucu=5.500000",
   "dikkat": "Ondalıklı sonucu yazdırırken %d kullanırsan yanlış değer çıkar, mutlaka %f kullan."
  }
 },
 "cikmis-3-sayi-oku-ve-yazdir": {
  "not": "<h3>Çıkmış · 3 sayı oku ve yazdır</h3><p>Aynı türden birden çok sayıyı tek ad altında toplamak için <b>dizi</b> kullanırsın. Apartmandaki numaralı posta kutularına sırayla mektup bırakıp sonra tek tek açmak gibi düşünebilirsin.</p><p><code>int k,b[3];</code> satırı üç kutuluk <code>b</code> dizisini açar. Kutuların sıra numaraları (<b>indis</b>) 0, 1 ve 2 olur.</p><p>İlk <code>for(k=0;k&lt;3;k++)</code> döngüsü klavyeden üç sayı okuyup <code>b[k]</code> kutularına yazar. İkinci <code>for</code> döngüsü ise her kutuyu <code>b[0]=...</code> biçiminde alt alta ekrana basar.</p>",
  "detay": {
   "ozet": "Klavyeden girilen üç tam sayıyı b[3] dizisine kaydedip sıra numaralarıyla birlikte alt alta yazdırır.",
   "girdi": "3 adet tam sayı.",
   "adimlar": [
    "k sayacını ve 3 elemanlı b[3] dizisini tanımla.",
    "İlk for döngüsüyle 3 sayıyı sırayla b[k] kutularına oku.",
    "İkinci for döngüsüyle her elemanı b[k]=değer biçiminde alt alta yazdır."
   ],
   "cikti": "b[0], b[1] ve b[2] değerleri alt alta.",
   "ornek": "Girdi: 5 8 2 → Ekran: b[0]=5\\nb[1]=8\\nb[2]=2",
   "dikkat": "Dizilerde ilk sıra numarası 1 değil 0 olduğu için 3 elemanlı dizide son sıra 2 olur."
  }
 },
 "cikmis-diziyi-tersten-yazdir": {
  "not": "<h3>Çıkmış · Diziyi tersten yazdır</h3><p>Bir diziyi sondan başa yazdırmak için sayacı son kutudan başlatıp sıfıra kadar birer azaltırsın. <code>int a[]={3,7,6,8,9,23};</code> satırı altı sayılık hazır bir <b>dizi</b> oluşturur.</p><p>Altı elemanlı dizinin sıra numaraları (<b>indis</b>) 0 ile 5 arasındadır. Bu yüzden <code>for(k=5;k>=0;k--)</code> döngüsü 5'ten başlar ve <code>k--</code> ile her adımda bir geriye gider.</p><p><code>printf(\"b[%d]=%d\\n\",k,a[k]);</code> satırı <code>a</code> dizisinin elemanlarını ekrana <code>b[5]=23</code> biçiminde <code>b[0]=3</code> değerine kadar yazar.</p>",
  "detay": {
   "ozet": "Hazır altı elemanlı a dizisini 5. sıradan 0. sıraya doğru geriye gezerek ekrana alt alta yazdırır.",
   "girdi": "Yok (dizi kod içinde tanımlı).",
   "adimlar": [
    "k sayacını ve 6 elemanlı a dizisini tanımla.",
    "for döngüsünü k=5'ten başlatıp k>=0 oldukça birer azalt.",
    "Her adımda a[k] değerini b[k]=değer biçiminde ekrana yazdır."
   ],
   "cikti": "b[5]=23 satırından b[0]=3 satırına kadar liste.",
   "ornek": "Girdi: Yok → Ekran: b[5]=23 ... b[0]=3",
   "dikkat": "Altı elemanlı dizinin son sıra numarası 6 değil 5 olduğu için döngüyü 5'ten başlat."
  }
 },
 "cikmis-diziyi-k-ile-carp-b-dizisi": {
  "not": "<h3>Çıkmış · Diziyi k ile çarp (B dizisi)</h3><p>Bir listedeki tüm sayıları aynı katsayıyla çarpmak için önce sayıları bir <b>dizi</b> içine alırsın. Burada <code>A[100]</code> en çok 100 tam sayı tutabilir.</p><p>Kod önce eleman sayısı <code>N</code> ve katsayı <code>k</code> değerlerini okur. İlk <code>for(i=0;i&lt;N;i++)</code> döngüsü <code>N</code> sayıyı <code>A[i]</code> kutularına kaydeder.</p><p>Kodda ayrı bir <code>B</code> dizisi tanımlanmaz. İkinci <code>for</code> döngüsü her adımında <code>k*A[i]</code> işlemini doğrudan hesaplar ve <code>B[i]=...</code> etiketiyle ekrana yazar.</p>",
  "detay": {
   "ozet": "A dizisine okunan N tam sayıyı k katsayısıyla çarpıp sonuçları B[i] etiketiyle ekrana yazdırır.",
   "girdi": "Sırasıyla eleman sayısı N (<100), katsayı k ve N adet tam sayı.",
   "adimlar": [
    "Eleman sayısı N ve katsayı k değerlerini oku.",
    "İlk döngüde N adet sayıyı A[i] dizisine kaydet.",
    "İkinci döngüde her eleman için k*A[i] sonucunu B[i]=değer biçiminde ekrana yazdır."
   ],
   "cikti": "Her satırda B[i]=sonuc biçiminde liste.",
   "ornek": "Girdi: 4 3 2 5 1 6 → Ekran: B[0]=6, B[1]=15, B[2]=3, B[3]=18",
   "dikkat": "A dizisi 100 elemanlık açıldığı için N değerini 100'den büyük girme."
  }
 },
 "cikmis-en-kucuk-ve-en-buyuk-deger-sirasi": {
  "not": "<h3>Çıkmış · En küçük ve en büyük değer + sırası</h3><p>Bir listedeki en küçük ve en büyük sayıyı bulmak için sayının kendisi yerine yalnız sıra numarasını (<b>indis</b>) saklaman yeterlidir. <code>enkyer=0</code> ve <code>enbyer=0</code> başlangıçta ilk kutuyu gösterir.</p><p>Tek bir <code>for(i=0;i&lt;N;i++)</code> döngüsü her <code>A[i]</code> sayısını okur ve hemen karşılaştırır. Yeni sayı <code>A[enkyer]</code> değerinden küçükse <code>enkyer=i</code>, <code>A[enbyer]</code> değerinden büyükse <code>enbyer=i</code> yapılır.</p><p>Döngü bitince en küçük değer <code>A[enkyer]</code>, en büyük değer <code>A[enbyer]</code> ile bulunup sıra numaralarıyla birlikte ekrana yazdırılır.</p>",
  "detay": {
   "ozet": "Klavyeden okunan A dizisindeki en küçük ve en büyük elemanın sıra numaralarını tek döngüde bulup değerleriyle yazdırır.",
   "girdi": "Önce dizi boyutu N, sonra N adet tam sayı.",
   "adimlar": [
    "enkyer ve enbyer değişkenlerini 0 yapıp N değerini oku.",
    "for döngüsünde her A[i] sayısını klavyeden al.",
    "A[i]<A[enkyer] ise enkyer=i, A[i]>A[enbyer] ise enbyer=i olarak güncelle.",
    "Döngü bitince A[enkyer] ve A[enbyer] değerlerini sıra numaralarıyla yazdır."
   ],
   "cikti": "En küçük ve en büyük değerler ile 0'dan başlayan sıra numaraları.",
   "ornek": "Girdi: 3 10 2 20 → Ekran:\nDizinin en kucuk degeri 2 dir ve 1.siradadir\nDizinin en buyuk degeri 20 dir ve 2.siradadir",
   "dikkat": "Ekrana yazılan sıra numarası 1'den değil 0'dan başlayan dizi indisidir."
  }
 },
 "cikmis-tek-ve-cift-sayilari-ayir-b-c-dizileri": {
  "not": "<h3>Çıkmış · Tek ve çift sayıları ayır (b, c dizileri)</h3><p>Bir sayının tek mi çift mi olduğunu 2 ile bölümünden kalana bakarak anlarsın. C dilinde bölmeden kalanı <code>%</code> işareti verir (buna <b>mod</b> denir).</p><p><code>a[20]</code> dizisi 20 hazır sayı içerir. Kodda ayrı <code>b</code> ve <code>c</code> dizileri oluşturulmaz; bunun yerine <code>a</code> dizisi iki ayrı <code>for</code> döngüsüyle taranır.</p><p>İlk döngüde <code>a[i]%2==1</code> koşulunu sağlayan tek sayılar <code>Tek sayilar (b):</code> başlığının yanına yazılır. İkinci döngüde <code>a[i]%2==0</code> olan çift sayılar <code>Cift sayilar (c):</code> satırına yazılır.</p>",
  "detay": {
   "ozet": "Hazır 20 elemanlı a dizisini iki döngüyle tarayıp tek sayıları ilk satırda, çift sayıları ikinci satırda yazdırır.",
   "girdi": "Yok (20 elemanlı a dizisi kod içinde hazır).",
   "adimlar": [
    "20 elemanlı hazır a dizisini tanımla.",
    "İlk for döngüsünde a[i]%2==1 olan tek sayıları yan yana yazdır.",
    "Alt satıra geçip ikinci for döngüsünde a[i]%2==0 olan çift sayıları yan yana yazdır."
   ],
   "cikti": "İlk satırda tek sayılar, ikinci satırda çift sayılar.",
   "ornek": "Girdi: Sabit Dizi → Ekran: Tek sayilar (b): 7 9... / Cift sayilar (c): 14 22...",
   "dikkat": "Kalan kontrolünde = yerine eşitlik karşılaştırması olan == kullan."
  }
 },
 "cikmis-ortalamadan-buyuk-notlar": {
  "not": "<h3>Çıkmış · Ortalamadan büyük notlar</h3><p>Ortalama üstündeki notları bulmak için önce tüm notları saklayıp ortalamayı hesaplaman gerekir. Notları kaybetmemek için 50 kutuluk <code>a[50]</code> dizisi kullanılır.</p><p>İlk <code>for(i=0;i&lt;50;i++)</code> döngüsü 50 notu <code>a[i]</code> içine okur ve her notu <code>toplam</code> değişkenine ekler. <code>toplam/50.0</code> işlemi ondalıklı ortalamayı verir ve <code>%.2f</code> virgülden sonra iki basamak gösterir.</p><p>Kodda ayrı bir ortalama değişkeni yoktur. İkinci <code>for</code> döngüsü diziyi yeniden gezer ve <code>a[i]>toplam/50.0</code> koşulunu sağlayan notları yan yana yazdırır.</p>",
  "detay": {
   "ozet": "Klavyeden girilen 50 notun ondalıklı ortalamasını hesaplayıp ortalamadan büyük notları ekrana yan yana yazdırır.",
   "girdi": "50 adet tam sayı not.",
   "adimlar": [
    "a[50] dizisini ve toplam=0 değişkenini tanımla.",
    "İlk döngüde 50 notu a[i] içine okuyup toplam değişkenine ekle.",
    "toplam/50.0 değerini %.2f biçimiyle ekrana yazdır.",
    "İkinci döngüde a[i]>toplam/50.0 koşulunu sağlayan notları boşlukla yazdır."
   ],
   "cikti": "İlk satırda Ortalama=XX.XX, alt satırda ortalamayı geçen notlar.",
   "ornek": "Girdi: 60 80 70... → Ekran: Ortalama=70.10\\n80 ...",
   "dikkat": "Ondalıklı kısmın silinmemesi için toplamı 50 yerine 50.0 sayısına böl."
  }
 }
};
