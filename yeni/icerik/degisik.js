// Çıkmış soruların değiştirilmiş halleri (2026-12-13, GPT/Codex ile; gerçek C'de sınandı). Anahtar: çıkmış sorunun kimliği.
export const DEGISIK = {
  "cikmis-dizi-siralama": {
    soru: "Bir yarışa N araç katılıyor. Araçların tur sürelerini saniye olarak A dizisine oku ve büyükten küçüğe sırala. En yavaştan K. ve en hızlıdan K. aracın tur süresini yaz (1 ≤ K ≤ N ≤ 10). Aynı süreyi yapan araçları sıralamada ayrı ayrı say.\nÖrnek girdi: 6 2 31 18 42 27 35 24\nÖrnek çıktı:\n35 24",
    degisen: "Sıralanmış listenin tamamı yerine listenin iki ucundan K. sıradaki süreler isteniyor.",
    ipucu: "Sıralamadan sonra iki ucun indislerini ayrı ayrı düşün.",
    girdi: "Önce N ve K, sonra N pozitif tam sayı tur süresi okunur. En yavaştan K. süre ve en hızlıdan K. süre tek satırda bir boşlukla ayrılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int N,K,A[10],i,j,t;
  scanf("%d%d",&N,&K);
  for(i=0;i<N;i++)
    scanf("%d",&A[i]);
  for(i=0;i<N-1;i++)
    for(j=0;j<N-1-i;j++)
      if(A[j]<A[j+1])
      {
        t=A[j];
        A[j]=A[j+1];
        A[j+1]=t;
      }
  printf("%d %d\n",A[K-1],A[N-K]);
  getch();
}`,
    testler: [
      { gir: "6 2 31 18 42 27 35 24", sonuc: "35 24" },
      { gir: "6 2 14 36 14 25 36 21", sonuc: "36 14" },
      { gir: "1 1 57", sonuc: "57 57" },
    ],
  },
  "cikmis-20x20-iki-boyutlu-dizi": {
    soru: "Bir zemine 20×20 siyah beyaz karo diziliyor. Sol üst karo beyaz, yatay ve dikey komşu karolar farklı renk. Beyazı 0, siyahı 1 alarak A[20][20] dizisini doldur ve tabloyu yaz.\nÖrnek olarak sol üstteki 4×4 bölüm:\n0 1 0 1\n1 0 1 0\n0 1 0 1\n1 0 1 0",
    degisen: "Satır ve sütun numaralarının toplamı yerine komşu hücreleri dönüşümlü olan bir karo deseni yazılıyor.",
    ipucu: "Satır ve sütun numaralarının toplamının tek ya da çift oluşuna bak.",
    girdi: "Klavyeden girdi alınmaz. Ekrana 20 satır yazılır ve her satırda 20 sayı birer boşlukla ayrılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int A[20][20],i,j;
  for(i=0;i<20;i++)
    for(j=0;j<20;j++)
      A[i][j]=(i+j)%2;
  for(i=0;i<20;i++)
  {
    for(j=0;j<20;j++)
    {
      if(j>0) printf(" ");
      printf("%d",A[i][j]);
    }
    printf("\n");
  }
  getch();
}`,
    testler: [
      { gir: "", sonuc: ("0 1 ".repeat(10).trimEnd() + "\n" + "1 0 ".repeat(10).trimEnd() + "\n").repeat(10).trimEnd() },
    ],
  },
  "cikmis-yildizdan-baklava": {
    soru: "Baklava deseninin kenarını yıldız (*), içini nokta (.) ile çiz. N, orta sıra dahil üst yarının satır sayısıdır (1 ≤ N ≤ 20). En geniş sıra 2*N-1 karakterdir. Sol kenardan önce boşluk bırak. İki kenarın birleştiği uçlara bir yıldız yaz.\nÖrnek girdi: 4\nÖrnek çıktı:\n   *\n  *.*\n *...*\n*.....*\n *...*\n  *.*\n   *",
    degisen: "Baklavanın tamamı yıldızla doldurulurken bu desende iç bölge nokta, kenarlar yıldız oluyor.",
    ipucu: "Her satırda sol kenara kadar olan boşlukları ve kenarlar arasındaki noktaları ayrı say.",
    girdi: "Önce N okunur. Ortalanmış baklava 2*N-1 satır halinde yazılır ve satır sonlarına boşluk eklenmez.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int N,i,j,k;
  scanf("%d",&N);
  for(i=1;i<=2*N-1;i++)
  {
    k=i;
    if(i>N) k=2*N-i;
    for(j=0;j<N-k;j++)
      printf(" ");
    printf("*");
    if(k>1)
    {
      for(j=0;j<2*k-3;j++)
        printf(".");
      printf("*");
    }
    printf("\n");
  }
  getch();
}`,
    testler: [
      { gir: "4", sonuc: "   *\n  *.*\n *...*\n*.....*\n *...*\n  *.*\n   *" },
      { gir: "2", sonuc: " *\n*.*\n *" },
      { gir: "1", sonuc: "*" },
    ],
  },
  "cikmis-sayi-kadar-yazdir": {
    soru: "Etiket makinesinde her harf için bir baskı adedi var. Dört adet harf ve adet çifti oku. Her harfi yanında verilen adet kadar peş peşe yaz (0 ≤ adet ≤ 9 ve en az bir adet sıfırdan büyük).\nÖrnek girdi: K 2 M 4 T 1 Z 3\nÖrnek çıktı:\nKKMMMMTZZZ",
    degisen: "Bir rakamı kendi değeri kadar tekrarlamak yerine her harf için ayrı bir baskı adedi veriliyor.",
    ipucu: "Bir çift okuduğunda tekrar döngüsünün sınırını o çiftin adedinden al.",
    girdi: "Dört kez önce bir büyük İngilizce harf, ardından bir tam sayı adet okunur. Harfler tek satırda aralıksız yazılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int i,j,adet;
  char harf;
  for(i=0;i<4;i++)
  {
    scanf(" %c%d",&harf,&adet);
    for(j=0;j<adet;j++)
      printf("%c",harf);
  }
  printf("\n");
  getch();
}`,
    testler: [
      { gir: "K 2 M 4 T 1 Z 3", sonuc: "KKMMMMTZZZ" },
      { gir: "P 0 G 9 V 0 C 1", sonuc: "GGGGGGGGGC" },
      { gir: "R 1 S 2 R 3 A 1", sonuc: "RSSRRRA" },
    ],
  },
  "cikmis-kapi-sensoru-eve-kac-kisi-girdi": {
    soru: "Bir kontrol kapısında sol ve sağ algılayıcı var (0 kesik, 1 açık). Kapı başta boş. Bir araç önce tek ışığı, sonra iki ışığı birden keser. Kapı boşalmadan hemen önce öbür ışık tek başına kesikse araç geçmiştir, ilk ışık tek başına kesikse geri dönmüştür. İki ışığı birden kesmeden geri çekilen aracı sayma. Aynı ölçüm art arda gelebilir. Her deneme iki ışık da açılınca biter. Geçen ve dönen araç sayılarını bul.\nÖrnek girdi: 0 1  0 0  1 0  1 1  1 0  0 0  1 0  1 1  -1\nÖrnek çıktı:\n1 1",
    degisen: "Giriş, çıkış ve içeride kalan sayıları yerine, ilk ve son kesilen ışığa bakarak tam geçişler ile geri dönüşler sayılıyor.",
    ipucu: "Kapı tekrar boşalana kadar ilk tekli kesintiyi ve iki ışık kesildikten sonraki son tekli kesintiyi sakla.",
    girdi: "Her ölçümde önce sol, sonra sağ algılayıcının 0 veya 1 değeri okunur. Sol değer olarak tek başına -1 girildiğinde okuma biter. Geçen ve dönen araç sayıları bu sırayla tek satırda bir boşlukla ayrılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int sol,sag,ilk=0,son=0,ikisi=0,tek,gecen=0,donen=0;
  scanf("%d",&sol);
  while(sol!=-1)
  {
    scanf("%d",&sag);
    if(sol==1 && sag==1)
    {
      if(ilk!=0 && son!=0)
      {
        if(ilk!=son) gecen++;
        else donen++;
      }
      ilk=0;
      son=0;
      ikisi=0;
    }
    else if(sol==0 && sag==0)
    {
      ikisi=1;
      son=0;
    }
    else
    {
      tek=1;
      if(sol==1) tek=2;
      if(ikisi==1) son=tek;
      else if(ilk==0) ilk=tek;
    }
    scanf("%d",&sol);
  }
  printf("%d %d\n",gecen,donen);
  getch();
}`,
    testler: [
      { gir: "0 1  0 0  1 0  1 1  1 0  0 0  1 0  1 1  -1", sonuc: "1 1" },
      { gir: "1 0  1 0  0 0  0 1  0 1  1 1  0 1  1 1  0 1  0 0  1 0  1 1  1 0  0 0  0 1  -1", sonuc: "2 0" },
      { gir: "-1", sonuc: "0 0" },
    ],
  },
  "cikmis-kasiyer-bandi": {
    soru: "Bir banttan kısa ve uzun paketler geçiyor. Algılayıcı paketi görünce 0, boşta 1 veriyor. Arka arkaya en az üç ölçüm boyunca ışığı kesen paket uzundur. Paketleri ayıran en az bir boş ölçüm vardır. Bant başlangıçta boş. Yalnız geçişi tamamlanan uzun paketleri say.\nÖrnek girdi: 1 0 0 1 0 0 0 1 -1\nÖrnek çıktı:\n1",
    degisen: "Geçişe başlayan bütün ürünler yerine, ışığı en az üç ölçüm kesip geçişi tamamlayan uzun paketler sayılıyor.",
    ipucu: "Işık yeniden açılınca aralıksız kaç kez 0 okuduğuna bak.",
    girdi: "Algılayıcı değerleri sırayla okunur. 0 paket, 1 boş ve -1 bitiş demektir. Ekrana tek tam sayı olarak uzun paket adedi yazılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int s,T=0,uzun=0;
  scanf("%d",&s);
  while(s!=-1)
  {
    if(s==0) T++;
    else
    {
      if(T>=3) uzun++;
      T=0;
    }
    scanf("%d",&s);
  }
  printf("%d\n",uzun);
  getch();
}`,
    testler: [
      { gir: "1 0 0 1 0 0 0 1 -1", sonuc: "1" },
      { gir: "0 0 0 0 1 1 0 1 0 0 0 1 -1", sonuc: "2" },
      { gir: "0 0 1 0 0 0 -1", sonuc: "0" },
    ],
  },
  "cikmis-kargo-bandi-a-ve-b-kutulari": {
    soru: "Bantta kısa, orta ve uzun kutu var. A1 altta, A2 ortada, A3 üstte (0 kesik, 1 açık). A1 kesilince kutu başlar, açılınca biter. Bu sürede A3 en az bir kez kesilmişse kutu uzun, yalnız A2'ye kadar ulaşmışsa orta, öbür durumda kısa. Kutular arasında üç ışık da açılır. Geçişi biten kutuları boylarına göre say.\nÖrnek girdi: 0 1 1  1 1 1  0 0 1  1 1 1  0 1 1  0 0 0  0 0 1  1 1 1  -1\nÖrnek çıktı:\n1 1 1",
    degisen: "Üçüncü algılayıcı ekleniyor ve kutular iki boy yerine üç boya ayrılıyor.",
    ipucu: "Alt ışık açılana kadar kutunun kestiği en yüksek ışığı hatırla.",
    girdi: "Her ölçümde A1, A2, A3 sırayla okunur. A1 olarak tek başına -1 girildiğinde okuma biter. Kısa, orta ve uzun kutu sayıları bu sırayla tek satırda birer boşlukla ayrılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int A1,A2,A3,boy=0,kisa=0,orta=0,uzun=0;
  scanf("%d",&A1);
  while(A1!=-1)
  {
    scanf("%d%d",&A2,&A3);
    if(A1==0)
    {
      if(boy==0) boy=1;
      if(A3==0) boy=3;
      else if(A2==0 && boy<2) boy=2;
    }
    else
    {
      if(boy==1) kisa++;
      if(boy==2) orta++;
      if(boy==3) uzun++;
      boy=0;
    }
    scanf("%d",&A1);
  }
  printf("%d %d %d\n",kisa,orta,uzun);
  getch();
}`,
    testler: [
      { gir: "0 1 1  1 1 1  0 0 1  1 1 1  0 1 1  0 0 0  0 0 1  1 1 1  -1", sonuc: "1 1 1" },
      { gir: "0 0 1  0 1 1  1 1 1  0 1 1  1 1 1  0 1 1  0 1 1  1 1 1  -1", sonuc: "2 1 0" },
      { gir: "1 1 1  0 0 0  -1", sonuc: "0 0 0" },
    ],
  },
  "cikmis-zincir-atama-e-kac-olur": {
    soru: "Bir sayaç kartında a, b, c ve d tam sayıları var. Sırayla a=b=c=8, b=c=a-3, d=a+b ve c=d-c atamalarını yap. Son durumda a, b ve c kaç olur?\nÖrnek çıktı:\n8 5 8",
    degisen: "Son kez yazılan tek değişken yerine, ikinci bir zincir atamadan sonra üç değişkenin son değerleri isteniyor.",
    ipucu: "Her satırdan sonra sadece eşittir işaretinin solunda kalan değişkenlerin değerini güncelle.",
    girdi: "Klavyeden girdi alınmaz. a, b, c değerleri bu sırayla tek satırda birer boşlukla ayrılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int a,b,c,d;
  a=b=c=8;
  b=c=a-3;
  d=a+b;
  c=d-c;
  printf("%d %d %d\n",a,b,c);
  getch();
}`,
    testler: [
      { gir: "", sonuc: "8 5 8" },
    ],
  },
  "cikmis-char-ile-harf-yazdirma": {
    soru: "Etiket yazıcısı altı harfi ikişerli ters basıyor. a, b, c, d, e, f karakterlerini oku ve ekrana b, a, d, c, f, e sırasıyla boşluksuz yaz.\nÖrnek girdi: K A L E M S\nÖrnek çıktı:\nAKELSM",
    degisen: "Sabit harfleri doğrudan birleştirmek yerine altı harf okunup her çift ters sırada basılıyor.",
    ipucu: "Tek bir printf içinde karakterleri istediğin sırada verebilirsin.",
    girdi: "Aralarında boşluk olan altı büyük İngilizce harf sırayla okunur. Sonuç tek satırda altı bitişik harf olarak yazılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  char a,b,c,d,e,f;
  scanf(" %c %c %c %c %c %c",&a,&b,&c,&d,&e,&f);
  printf("%c%c%c%c%c%c\n",b,a,d,c,f,e);
  getch();
}`,
    testler: [
      { gir: "K A L E M S", sonuc: "AKELSM" },
      { gir: "B C F H L P", sonuc: "CBHFPL" },
      { gir: "Z A A Z A A", sonuc: "AZZAAA" },
    ],
  },
  "cikmis-int-float-toplama": {
    soru: "Termometre tam sayı gösteriyor. Gerçek sıcaklığı bulmak için göstergedeki değerden cihazın ondalıklı sapmasını çıkar. Sonucu virgülden sonra iki basamakla yaz.\nÖrnek girdi: 19 1.25\nÖrnek çıktı:\n17.75",
    degisen: "Tam ve ondalıklı tutarları toplamak yerine tam sayı ölçümden ondalıklı cihaz sapması çıkarılıyor.",
    ipucu: "Sonucu ondalıklı yazabilmek için sapmayı float olarak oku.",
    girdi: "Önce int sıcaklık, sonra float sapma okunur (ondalık ayırıcı nokta). Sonuç tek satırda iki ondalık basamakla yazılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int sicaklik;
  float sapma;
  scanf("%d%f",&sicaklik,&sapma);
  printf("%.2f\n",sicaklik-sapma);
  getch();
}`,
    testler: [
      { gir: "19 1.25", sonuc: "17.75" },
      { gir: "-3 -0.75", sonuc: "-2.25" },
      { gir: "0 0", sonuc: "0.00" },
    ],
  },
  "cikmis-3-sayi-oku-ve-yazdir": {
    soru: "Depoya sabah, öğle ve akşam gelen koli adetlerini b[3] dizisine oku. Her teslimattan sonra o ana kadar gelmiş toplam koli adedini yaz. Her teslimat 0 ile 1000 koli arasındadır.\nÖrnek girdi: 4 2 7\nÖrnek çıktı:\n4\n6\n13",
    degisen: "Üç dizi elemanını sıra numarasıyla göstermek yerine her adımda biriken toplam yazılıyor.",
    ipucu: "Toplamı yazdıran döngü boyunca önceki teslimatların toplamını bir değişkende tut.",
    girdi: "Sabah, öğle ve akşam koli adetleri sırayla okunur. Üç satırın her birine o teslimat dahil toplam koli adedi yazılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int b[3],k,T=0;
  for(k=0;k<3;k++)
    scanf("%d",&b[k]);
  for(k=0;k<3;k++)
  {
    T=T+b[k];
    printf("%d\n",T);
  }
  getch();
}`,
    testler: [
      { gir: "4 2 7", sonuc: "4\n6\n13" },
      { gir: "12 30 5", sonuc: "12\n42\n47" },
      { gir: "0 9 0", sonuc: "0\n9\n9" },
    ],
  },
  "cikmis-diziyi-tersten-yazdir": {
    soru: "Altı rafın etiket numarası 0. raftan 5. rafa doğru A={14,27,31,45,52,68}. Bir görevli en üst raftan başlayıp ikişer raf iniyor. Uğradığı rafların etiket numaralarını sırayla yazdır.\nÖrnek çıktı:\n68 45 27",
    degisen: "Dizinin tüm elemanları yerine sondan başlanıp birer eleman atlanarak yalnız uğranan rafların etiketleri yazılıyor.",
    ipucu: "Döngü sayacının her adımda kaç azalacağına dikkat et.",
    girdi: "Klavyeden girdi alınmaz. Uğranan rafların etiketleri tek satırda birer boşlukla ayrılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int k,A[6]={14,27,31,45,52,68};
  for(k=5;k>=0;k=k-2)
  {
    if(k<5) printf(" ");
    printf("%d",A[k]);
  }
  printf("\n");
  getch();
}`,
    testler: [
      { gir: "", sonuc: "68 45 27" },
    ],
  },
  "cikmis-diziyi-k-ile-carp-b-dizisi": {
    soru: "Depoda N rafın her biri K koli alıyor. Raftaki mevcut koli adetlerini A dizisine oku. Her rafta daha kaç koliye yer olduğunu B dizisine yaz ve B'yi ekrana bas (1 ≤ N < 100, 0 ≤ K ≤ 1000). Bir rafta K'dan fazla koli yoktur.\nÖrnek girdi: 4 20 7 20 0 12\nÖrnek çıktı:\n13\n0\n20\n8",
    degisen: "Listedeki her değeri sabit bir katsayıyla çarpmak yerine, her raf için sabit kapasiteden dolu yeri çıkarıp kalan boş yeri hesaplıyoruz.",
    ipucu: "Her raf için kapasite aynı, dolu yer sayısı A dizisinden geliyor.",
    girdi: "Önce N, sonra K, sonra N tam sayı koli adedi okunur. B dizisi baştan sona yazılır ve her satırda bir tam sayı bulunur.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int N,K,A[100],B[100],i;
  scanf("%d%d",&N,&K);
  for(i=0;i<N;i++)
    scanf("%d",&A[i]);
  for(i=0;i<N;i++)
    B[i]=K-A[i];
  for(i=0;i<N;i++)
    printf("%d\n",B[i]);
  getch();
}`,
    testler: [
      { gir: "4 20 7 20 0 12", sonuc: "13\n0\n20\n8" },
      { gir: "3 30 29 3 18", sonuc: "1\n27\n12" },
      { gir: "1 0 0", sonuc: "0" },
    ],
  },
  "cikmis-en-kucuk-ve-en-buyuk-deger-sirasi": {
    soru: "Bir atölyede N günün sıcaklık ölçümleri A dizisinde. En düşük ve en yüksek ölçümün son görüldüğü indisleri ve aralarındaki derece farkını bul. İlk günün indisi 0'dır (1 ≤ N ≤ 100, sıcaklıklar -100 ile 100 arasında tam sayı).\nÖrnek girdi: 6 17 22 13 22 13 15\nÖrnek çıktı:\n4 3 9",
    degisen: "Uç değerlerin ilk görüldüğü indisler ve değerlerin kendileri yerine son indisleri ve iki değer arasındaki fark isteniyor.",
    ipucu: "Aynı uç değeri tekrar gördüğünde indisi güncellemeyi unutma.",
    girdi: "Önce N, sonra N tam sayı sıcaklık okunur. En düşük değerin son indisi, en yüksek değerin son indisi ve en yüksekten en düşük çıkarılarak bulunan fark tek satırda birer boşlukla ayrılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int N,A[100],i,enk=0,enb=0;
  scanf("%d",&N);
  for(i=0;i<N;i++)
  {
    scanf("%d",&A[i]);
    if(A[i]<=A[enk]) enk=i;
    if(A[i]>=A[enb]) enb=i;
  }
  printf("%d %d %d\n",enk,enb,A[enb]-A[enk]);
  getch();
}`,
    testler: [
      { gir: "6 17 22 13 22 13 15", sonuc: "4 3 9" },
      { gir: "4 -7 -11 -7 -9", sonuc: "1 2 4" },
      { gir: "1 -3", sonuc: "0 0 0" },
    ],
  },
  "cikmis-tek-ve-cift-sayilari-ayir-b-c-dizileri": {
    soru: "Atölyede N parçanın boyu ölçülüyor. Boyu K mm'den kısa olanları B dizisine, boyu K mm ve üzeri olanları C dizisine ölçüm sırasını bozmadan koy. Her grubun adedini ve boylarını yaz (1 ≤ N ≤ 20, boylar ve K pozitif tam sayı).\nÖrnek girdi: 6 10 13 6 10 15 9 7\nÖrnek çıktı:\n3 6 9 7\n3 13 10 15",
    degisen: "Sabit listedeki sayıları tek ve çift diye ayırmak yerine, girilen parça boyları verilen eşiğe göre iki diziye ayrılıyor.",
    ipucu: "B ve C için ayrı sayaç tutarsan yeni bir elemanı nereye koyacağını bilirsin.",
    girdi: "Önce N ve K, sonra N parça boyu okunur. İlk satıra kısa grubun, ikinci satıra öbür grubun önce adedi, sonra boyları birer boşlukla yazılır. Boş grupta yalnız 0 yazılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int N,K,i,x,B[20],C[20],nb=0,nc=0;
  scanf("%d%d",&N,&K);
  for(i=0;i<N;i++)
  {
    scanf("%d",&x);
    if(x<K)
    {
      B[nb]=x;
      nb++;
    }
    else
    {
      C[nc]=x;
      nc++;
    }
  }
  printf("%d",nb);
  for(i=0;i<nb;i++) printf(" %d",B[i]);
  printf("\n%d",nc);
  for(i=0;i<nc;i++) printf(" %d",C[i]);
  printf("\n");
  getch();
}`,
    testler: [
      { gir: "6 10 13 6 10 15 9 7", sonuc: "3 6 9 7\n3 13 10 15" },
      { gir: "4 12 10 11 4 10", sonuc: "4 10 11 4 10\n0" },
      { gir: "1 25 25", sonuc: "0\n1 25" },
    ],
  },
  "cikmis-ortalamadan-buyuk-notlar": {
    soru: "Bir dolum makinesinden alınan N şişenin hacimleri tam sayı olarak ölçülüyor. Ortalama hacmi bul. Ortalamanın altında kalan şişelerin adedini ve hacimlerini ölçüm sırasıyla yaz (1 ≤ N ≤ 50, hacimler 0 ile 1000 mL arasında).\nÖrnek girdi: 4 501 498 506 500\nÖrnek çıktı:\n501.25\n3 501 498 500",
    degisen: "Sabit sayıda not içinden ortalamanın üstündekiler yerine, girilen sayıda hacim içinden ortalamanın altında kalanlar adetleriyle birlikte yazılıyor.",
    ipucu: "Karşılaştırma yaparken ekrana yazılan yuvarlanmış ortalamayı kullanma.",
    girdi: "Önce N, sonra N tam sayı hacim okunur. İlk satıra ortalama iki ondalık basamakla yazılır. İkinci satıra ortalamanın altında kalanların adedi ve varsa hacimleri birer boşlukla yazılır.",
    cozum: String.raw`#include<stdio.h>
#include<conio.h>
int main()
{
  int N,A[50],i,T=0,S=0;
  float ort;
  scanf("%d",&N);
  for(i=0;i<N;i++)
  {
    scanf("%d",&A[i]);
    T=T+A[i];
  }
  ort=T/(float)N;
  for(i=0;i<N;i++)
    if(A[i]<ort) S++;
  printf("%.2f\n%d",ort,S);
  for(i=0;i<N;i++)
    if(A[i]<ort) printf(" %d",A[i]);
  printf("\n");
  getch();
}`,
    testler: [
      { gir: "4 501 498 506 500", sonuc: "501.25\n3 501 498 500" },
      { gir: "5 496 503 509 503 504", sonuc: "503.00\n1 496" },
      { gir: "1 500", sonuc: "500.00\n0" },
    ],
  },
};
