// Derste tahtaya yazılan, sınavda çıkmış sorular (fotoğraflardan) ve değiştirilmiş halleri. Testler gerçek C derleyicisinde sınandı.
export const VIZE = [
 {
  "id": "basamak-sayisi",
  "baslik": "Basamak sayısı",
  "kalip": "Her tam sayı bölmesinde bir basamak sil ve sayacı artır.",
  "ders": {
   "id": "basamak-sayisi-ders",
   "soru": "Girilen x sayısının kaç basamaklı olduğunu veren bassayi fonksiyonunu yazınız. Ör. 876521345 → 9. Eksi işareti basamak sayılmaz, 0 bir basamaktır.",
   "girdi": "Klavyeden bir tam sayı okuyup basamak sayısını tek tam sayı olarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint bassayi(int x){\n    int sayac=1;\n    while(x/10!=0){\n        x=x/10;\n        sayac++;\n    }\n    return(sayac);\n}\nint main(){\n    int x;\n    scanf(\"%d\",&x);\n    printf(\"%d\",bassayi(x));\n    getch();\n}",
   "testler": [
    {
     "gir": "1234567890",
     "sonuc": "10"
    },
    {
     "gir": "-987654",
     "sonuc": "6"
    },
    {
     "gir": "0",
     "sonuc": "1"
    }
   ]
  },
  "sinav": [
   {
    "id": "basamak-sayisi-etiket",
    "soru": "İki kutunun etiket numarası giriliyor. Etiketleri yan yana yazmak için toplam kaç rakam gerekir? Ayrıca uzun etiket kısa etiketten kaç rakam fazladır? Ör. 81234 ve 907 → 8 2.",
    "degisen": "İki sayının basamak adetlerinden toplam ve fark hesaplanır.",
    "ipucu": "Önce her etiket için gereken rakam sayısını ayrı ayrı düşününüz.",
    "girdi": "Klavyeden iki negatif olmayan tam sayı okuyup toplam rakam adedini ve adetlerin mutlak farkını boşlukla ayırarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint bassayi(int x){\n    int s=1;\n    while(x>=10){\n        x=x/10;\n        s++;\n    }\n    return(s);\n}\nint main(){\n    int x,y,a,b,d;\n    scanf(\"%d %d\",&x,&y);\n    a=bassayi(x);\n    b=bassayi(y);\n    d=a-b;\n    if(d<0) d=-d;\n    printf(\"%d %d\",a+b,d);\n    getch();\n}",
    "testler": [
     {
      "gir": "12345678 9012",
      "sonuc": "12 4"
     },
     {
      "gir": "56 1234567890",
      "sonuc": "12 8"
     },
     {
      "gir": "0 7",
      "sonuc": "2 0"
     }
    ]
   }
  ]
 },
 {
  "id": "basamak-toplami",
  "baslik": "Basamakların toplamı",
  "kalip": "Son basamağı %10 ile al, toplama ekle ve /10 ile sil.",
  "ders": {
   "id": "basamak-toplami-ders",
   "soru": "Girilen N sayısının basamak değerleri toplamını bulunuz. N=1520673 ise 1+5+2+0+6+7+3=24.",
   "girdi": "Klavyeden negatif olmayan N tam sayısını okuyup rakamları toplamını tek tam sayı olarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint toplam(int N){\n    int x,T=0;\n    while(N>0){\n        x=N%10;\n        T=T+x;\n        N=(N-x)/10;\n    }\n    return(T);\n}\nint main(){\n    int N;\n    scanf(\"%d\",&N);\n    printf(\"%d\",toplam(N));\n    getch();\n}",
   "testler": [
    {
     "gir": "1520673",
     "sonuc": "24"
    },
    {
     "gir": "10598",
     "sonuc": "23"
    },
    {
     "gir": "0",
     "sonuc": "0"
    }
   ]
  },
  "sinav": [
   {
    "id": "basamak-toplami-tek-cift",
    "soru": "Bir cihazın N seri numarasındaki tek rakamları ayrı, çift rakamları ayrı toplayınız. Ör. N=51628 → 6 16.",
    "degisen": "Tek toplam yerine rakamın tekliğine göre iki ayrı toplam tutulur.",
    "ipucu": "Toplama geçmeden önce elinizdeki rakamı hangi gruba koyacağınızı belirleyiniz.",
    "girdi": "Klavyeden negatif olmayan N tam sayısını okuyup önce tek rakamların, sonra çift rakamların toplamını bir boşlukla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,k,T1=0,T2=0;\n    scanf(\"%d\",&N);\n    while(N>0){\n        k=N%10;\n        if(k%2==0) T2=T2+k;\n        else T1=T1+k;\n        N=N/10;\n    }\n    printf(\"%d %d\",T1,T2);\n    getch();\n}",
    "testler": [
     {
      "gir": "975306248",
      "sonuc": "24 20"
     },
     {
      "gir": "46820",
      "sonuc": "0 20"
     },
     {
      "gir": "0",
      "sonuc": "0 0"
     }
    ]
   },
   {
    "id": "basamak-toplami-sira",
    "soru": "Bir N sayısının sağdan 1., 3., 5. … basamaklarını toplayınız, sonra kalan basamakları toplayınız. Ör. 51726 → 18 3.",
    "degisen": "Rakamlar değerlerine göre değil, sağdan basamak sırasına göre iki toplama ayrılır.",
    "ipucu": "Sağdan sola ilerlerken toplam kutusunu her tur değiştiriniz.",
    "girdi": "Klavyeden negatif olmayan N tam sayısını okuyup sağdan tek sıradaki ve çift sıradaki rakamların toplamlarını sırasıyla bir boşlukla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,k,i=1,T1=0,T2=0;\n    scanf(\"%d\",&N);\n    while(N>0){\n        k=N%10;\n        if(i%2==1) T1=T1+k;\n        else T2=T2+k;\n        i++;\n        N=N/10;\n    }\n    printf(\"%d %d\",T1,T2);\n    getch();\n}",
    "testler": [
     {
      "gir": "975306248",
      "sonuc": "24 20"
     },
     {
      "gir": "123456",
      "sonuc": "12 9"
     },
     {
      "gir": "8",
      "sonuc": "8 0"
     }
    ]
   }
  ]
 },
 {
  "id": "mutlak-deger",
  "baslik": "Mutlak değer",
  "kalip": "Bir sayı negatifse işaretini değiştir ve değeri döndür.",
  "ders": {
   "id": "mutlak-deger-ders",
   "soru": "Klavyeden girilen x tam sayısının mutlak değerini bulan mutlak fonksiyonunu yazınız. Ör. x=-27 → 27.",
   "girdi": "Klavyeden −1000000 ile 1000000 arasında bir tam sayı okuyup mutlak değerini tek tam sayı olarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint mutlak(int x);\nint main(){\n    int x;\n    scanf(\"%d\",&x);\n    printf(\"%d\",mutlak(x));\n    getch();\n}\nint mutlak(int x){\n    if(x<0) x=-x;\n    return(x);\n}",
   "testler": [
    {
     "gir": "-1000000",
     "sonuc": "1000000"
    },
    {
     "gir": "421",
     "sonuc": "421"
    },
    {
     "gir": "0",
     "sonuc": "0"
    }
   ]
  },
  "sinav": [
   {
    "id": "mutlak-deger-sicaklik",
    "soru": "Bir depoda hedef sıcaklık H, iki ölçüm X ve Y veriliyor. Hedefe daha yakın ölçüm kaçıncıdır ve hedeften kaç derece sapmıştır? Eşitse ilk ölçümü seçiniz.",
    "degisen": "İki ölçümün hedefe olan uzaklıkları karşılaştırılıp seçim yapılır.",
    "ipucu": "Hedefin altındaki ve üstündeki ölçümleri aynı ölçütle karşılaştırınız.",
    "girdi": "Klavyeden sırasıyla H, X ve Y tam sayılarını (her biri −1000 ile 1000 arasında) okuyup seçilen ölçümün sıra numarasını ve sapmasını bir boşlukla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint mutlak(int x){\n    if(x<0) x=-x;\n    return(x);\n}\nint main(){\n    int H,X,Y,a,b;\n    scanf(\"%d %d %d\",&H,&X,&Y);\n    a=mutlak(X-H);\n    b=mutlak(Y-H);\n    if(a<=b) printf(\"%d %d\",1,a);\n    else printf(\"%d %d\",2,b);\n    getch();\n}",
    "testler": [
     {
      "gir": "40 5 52",
      "sonuc": "2 12"
     },
     {
      "gir": "0 -14 14",
      "sonuc": "1 14"
     },
     {
      "gir": "-20 -20 -20",
      "sonuc": "1 0"
     }
    ]
   }
  ]
 },
 {
  "id": "us-alma",
  "baslik": "Üs alma",
  "kalip": "Sonucu 1 ile başlat ve üs kadar tabanla çarp.",
  "ders": {
   "id": "us-alma-ders",
   "soru": "x ve y giriliyor. x üzeri y değerini hazır üs fonksiyonu kullanmadan hesaplayan us fonksiyonunu yazınız. Ör. 2 üzeri 10 = 1024.",
   "girdi": "Klavyeden sırasıyla taban x ve negatif olmayan üs y tam sayılarını (0⁰ hariç, bütün ara çarpımlar int aralığında ve y en çok 100) okuyup kuvveti tek tam sayı olarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint us(int x,int y){\n    int i,S=1;\n    for(i=0;i<y;i++) S=S*x;\n    return(S);\n}\nint main(){\n    int x,y;\n    scanf(\"%d %d\",&x,&y);\n    printf(\"%d\",us(x,y));\n    getch();\n}",
   "testler": [
    {
     "gir": "2 10",
     "sonuc": "1024"
    },
    {
     "gir": "-3 5",
     "sonuc": "-243"
    },
    {
     "gir": "9 0",
     "sonuc": "1"
    }
   ]
  },
  "sinav": [
   {
    "id": "us-alma-geometrik-toplam",
    "soru": "Bir düzenek 0. turda 1 sinyal, her sonraki turda bir öncekinin K katı sinyal üretiyor. 0. turdan N. tura kadar toplam kaç sinyal çıkar? Ör. K=3, N=3 → 1+3+9+27=40.",
    "degisen": "Son kuvvetin yerine başlangıçtan son tura kadar üretilen bütün kuvvetler toplanır.",
    "ipucu": "Her turdaki sinyal sayısını önceki turdan elde ediniz.",
    "girdi": "Klavyeden K (1–5) ve N (0–10) tam sayılarını bu sırayla okuyup toplam sinyal sayısını tek tam sayı olarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int K,N,i,S=1,T=1;\n    scanf(\"%d %d\",&K,&N);\n    for(i=1;i<=N;i++){\n        S=S*K;\n        T=T+S;\n    }\n    printf(\"%d\",T);\n    getch();\n}",
    "testler": [
     {
      "gir": "3 3",
      "sonuc": "40"
     },
     {
      "gir": "2 8",
      "sonuc": "511"
     },
     {
      "gir": "5 0",
      "sonuc": "1"
     }
    ]
   }
  ]
 },
 {
  "id": "faktoriyel",
  "baslik": "Faktöriyel",
  "kalip": "Çarpım kutusunu 1 ile başlat ve 2’den N’ye kadar çarp.",
  "ders": {
   "id": "faktoriyel-ders",
   "soru": "N! değerini veren fakt fonksiyonunu yazınız. Ör. 5! = 120 ve 0! = 1.",
   "girdi": "Klavyeden 0 ile 12 arasında N tam sayısını okuyup N! değerini tek tam sayı olarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint fakt(int N){\n    int i,S=1;\n    for(i=2;i<=N;i++) S=S*i;\n    return(S);\n}\nint main(){\n    int N;\n    scanf(\"%d\",&N);\n    printf(\"%d\",fakt(N));\n    getch();\n}",
   "testler": [
    {
     "gir": "5",
     "sonuc": "120"
    },
    {
     "gir": "12",
     "sonuc": "479001600"
    },
    {
     "gir": "0",
     "sonuc": "1"
    }
   ]
  },
  "sinav": [
   {
    "id": "faktoriyel-kademe",
    "soru": "N farklı parçadan K tanesi, her göze bir parça gelecek şekilde K numaralı göze kaç farklı biçimde yerleştirilir? Parça tekrar kullanılmaz. Ör. N=6, K=3 → 6×5×4=120.",
    "degisen": "Yerleştirme sayısı için çarpım 1’e kadar sürmez, seçilen K parça kadar sürer.",
    "ipucu": "Her göz dolduğunda bir sonraki göz için seçeneğin nasıl değiştiğine bakınız.",
    "girdi": "Klavyeden N ve K tam sayılarını (0 ≤ K ≤ N ≤ 12) okuyup yerleştirme sayısını tek tam sayı olarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,K,i,S=1;\n    scanf(\"%d %d\",&N,&K);\n    for(i=0;i<K;i++) S=S*(N-i);\n    printf(\"%d\",S);\n    getch();\n}",
    "testler": [
     {
      "gir": "8 4",
      "sonuc": "1680"
     },
     {
      "gir": "12 12",
      "sonuc": "479001600"
     },
     {
      "gir": "5 0",
      "sonuc": "1"
     }
    ]
   }
  ]
 },
 {
  "id": "sifir-sayisi",
  "baslik": "Sıfır sayısı",
  "kalip": "Her basamağı ayrı denetle ve aranan rakamı görünce sayacı artır.",
  "ders": {
   "id": "sifir-sayisi-ders",
   "soru": "S1) N sayısında kaç sıfır var? N=15001002 → 4. N=0 ise tek sıfır vardır.",
   "girdi": "Klavyeden negatif olmayan N tam sayısını okuyup içindeki sıfır rakamı adedini tek tam sayı olarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,x,S=0;\n    scanf(\"%d\",&N);\n    if(N==0) S=1;\n    while(N>0){\n        x=N%10;\n        if(x==0) S++;\n        N=(N-x)/10;\n    }\n    printf(\"%d\",S);\n    getch();\n}",
   "testler": [
    {
     "gir": "1000000000",
     "sonuc": "9"
    },
    {
     "gir": "15001002",
     "sonuc": "4"
    },
    {
     "gir": "0",
     "sonuc": "1"
    }
   ]
  },
  "sinav": [
   {
    "id": "sifir-sayisi-sifre",
    "soru": "Bir cihazın N kodunda seçilen K rakamı kaç kere geçiyor ve en sağdaki geçiş sağdan kaçıncı basamakta? Sağdan ilk sıra 1, rakam bulunmayınca sıra 0. Ör. N=721725, K=7 → 2 3.",
    "degisen": "Sıfır yerine verilen rakam aranır ve ilk bulunduğu basamak da tutulur.",
    "ipucu": "Basamak sayacı ile eşleşme sayacına ayrı görevler veriniz.",
    "girdi": "Klavyeden negatif olmayan N tam sayısını ve K rakamını (0–9) okuyup eşleşme adedini ve sağdan ilk eşleşmenin sırasını bir boşlukla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,K,i=1,S=0,yer=0;\n    scanf(\"%d %d\",&N,&K);\n    if(N==0 && K==0){\n        S=1;\n        yer=1;\n    }\n    while(N>0){\n        if(N%10==K){\n            if(S==0) yer=i;\n            S++;\n        }\n        N=N/10;\n        i++;\n    }\n    printf(\"%d %d\",S,yer);\n    getch();\n}",
    "testler": [
     {
      "gir": "721725 7",
      "sonuc": "2 3"
     },
     {
      "gir": "455550 9",
      "sonuc": "0 0"
     },
     {
      "gir": "0 0",
      "sonuc": "1 1"
     }
    ]
   }
  ]
 },
 {
  "id": "dikdortgen-alani",
  "baslik": "Dikdörtgen alanı",
  "kalip": "İki kenarı bir fonksiyona ver ve alanı çarpım olarak döndür.",
  "ders": {
   "id": "dikdortgen-alani-ders",
   "soru": "x ve y kenarları verilen dikdörtgenin alanını hesaplayan alan fonksiyonunu yazınız. Ör. x=4, y=5 → 20.",
   "girdi": "Klavyeden 1 ile 1000 arasında x ve y kenar uzunluklarını okuyup alanı tek tam sayı olarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint alan(int x,int y){\n    int A;\n    A=x*y;\n    return(A);\n}\nint main(){\n    int x,y;\n    scanf(\"%d %d\",&x,&y);\n    printf(\"%d\",alan(x,y));\n    getch();\n}",
   "testler": [
    {
     "gir": "4 5",
     "sonuc": "20"
    },
    {
     "gir": "13 8",
     "sonuc": "104"
    },
    {
     "gir": "1 1000",
     "sonuc": "1000"
    }
   ]
  },
  "sinav": [
   {
    "id": "dikdortgen-alani-delme",
    "soru": "X×Y ölçüsündeki sac levhadan a×b ölçüsünde bir dikdörtgen kesiliyor. Kaç birimkare sac kalır? İki alan için de aynı alan fonksiyonu kullanılacaktır. Ör. 12×15 levhadan 3×7 kesilirse 159 kalır.",
    "degisen": "Aynı alan fonksiyonu iki dikdörtgene uygulanır ve alanların farkı alınır.",
    "ipucu": "Kesimden önceki ve kesilen parçanın alanını ayrı hesaplayınız.",
    "girdi": "Klavyeden 1 ile 1000 arasında X, Y, a ve b uzunluklarını (a ≤ X, b ≤ Y) okuyup kalan alanı tek tam sayı olarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint alan(int x,int y){\n    return(x*y);\n}\nint main(){\n    int X,Y,a,b;\n    scanf(\"%d %d %d %d\",&X,&Y,&a,&b);\n    printf(\"%d\",alan(X,Y)-alan(a,b));\n    getch();\n}",
    "testler": [
     {
      "gir": "12 15 3 7",
      "sonuc": "159"
     },
     {
      "gir": "8 31 8 1",
      "sonuc": "240"
     },
     {
      "gir": "12 15 12 15",
      "sonuc": "0"
     }
    ]
   }
  ]
 },
 {
  "id": "toplayarak-carpma",
  "baslik": "Toplayarak çarpma",
  "kalip": "Küçük çarpan kadar dön ve her turda büyük çarpanı ekle.",
  "ders": {
   "id": "toplayarak-carpma-ders",
   "soru": "a ve b negatif olmayan iki tam sayı. Çarpma işlemi kullanmadan a·b değerini bulan carpim fonksiyonunu yazınız. Küçük sayı kadar toplama yapınız. Ör. 6 ve 3 → 18.",
   "girdi": "Klavyeden 0 ile 1000 arasında a ve b tam sayılarını okuyup çarpımlarını tek tam sayı olarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint carpim(int a,int b){\n    int i,T=0,k;\n    if(a>b){\n        k=a;\n        a=b;\n        b=k;\n    }\n    for(i=0;i<a;i++) T=T+b;\n    return(T);\n}\nint main(){\n    int a,b;\n    scanf(\"%d %d\",&a,&b);\n    printf(\"%d\",carpim(a,b));\n    getch();\n}",
   "testler": [
    {
     "gir": "39 7",
     "sonuc": "273"
    },
    {
     "gir": "6 28",
     "sonuc": "168"
    },
    {
     "gir": "9 0",
     "sonuc": "0"
    }
   ]
  },
  "sinav": [
   {
    "id": "toplayarak-carpma-motor",
    "soru": "Her turda x birim ilerleyen motor y tur çalıştırılıyor. x ve y negatif de olabilir. Bir negatif değer yönü tersine çeviriyor. Çarpma işlemi kullanmadan son konumu bulunuz. Ör. x=12, y=-3 → -36.",
    "degisen": "Çarpanların işaretleri de hesaba katılır.",
    "ipucu": "Tur sayısı ile bir turda hangi yönde gidileceğini ayrı düşününüz.",
    "girdi": "Klavyeden −1000 ile 1000 arasında sırasıyla x ve y tam sayılarını okuyup son konumu tek tam sayı olarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int x,y,i,T=0;\n    scanf(\"%d %d\",&x,&y);\n    if(y<0){\n        y=-y;\n        x=-x;\n    }\n    for(i=0;i<y;i++) T=T+x;\n    printf(\"%d\",T);\n    getch();\n}",
    "testler": [
     {
      "gir": "12 -3",
      "sonuc": "-36"
     },
     {
      "gir": "-11 -7",
      "sonuc": "77"
     },
     {
      "gir": "0 -1000",
      "sonuc": "0"
     }
    ]
   }
  ]
 },
 {
  "id": "fonksiyon-dizisi",
  "baslik": "Fonksiyon değerleri dizisi",
  "kalip": "Tam sayı indisinden x değerini üret, fonksiyonu çağır ve sonucu dizide sakla.",
  "ders": {
   "id": "fonksiyon-dizisi-ders",
   "soru": "f(x)=x³+2x²+5. x=-1’den 1’e kadar 0.1 artacak. Fonksiyonun 21 değerini A dizisine koyup yazdırınız.",
   "girdi": "Klavyeden veri almadan A dizisinin 21 değerini artan x sırasıyla, aralarında boşluk olacak şekilde ve virgülden sonra bir basamakla yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nfloat f(float x){\n    return(x*x*x+2*x*x+5);\n}\nint main(){\n    int i;\n    float A[21],x;\n    for(i=0;i<21;i++){\n        x=(i-10)/10.0;\n        A[i]=f(x);\n    }\n    for(i=0;i<21;i++) printf(\"%.1f \",A[i]);\n    getch();\n}",
   "testler": [
    {
     "gir": "",
     "sonuc": "6.0 5.9 5.8 5.6 5.5 5.4 5.3 5.2 5.1 5.0 5.0 5.0 5.1 5.2 5.4 5.6 5.9 6.3 6.8 7.3 8.0"
    },
    {
     "gir": "",
     "sonuc": "5.9 6.3 6.8 7.3 8.0",
     "sonParca": true
    }
   ]
  },
  "sinav": [
   {
    "id": "fonksiyon-dizisi-esik",
    "soru": "Bir algılayıcının f(x)=x³+2x²+5 çıktıları x=-1’den 1’e 0.1 artışla ölçülüyor. Bir diziye kaydediniz. Verilen H seviyesine ulaşan ya da geçen kaç ölçüm var ve ilk ölçüm dizinin kaçıncı sırasında? İlk sıra 1, hiçbiri ulaşmazsa sıra 0.",
    "degisen": "Tablo ekrana basılmak yerine bir eşiğe göre taranır.",
    "ipucu": "Bir ölçüm eşiği sağladığında sırayı yalnız ilk eşleşmede kaydediniz.",
    "girdi": "Klavyeden en çok bir ondalık basamaklı H değeri okuyup eşiğe ulaşan ölçüm adedini ve ilk eşleşmenin 1’den başlayan sırasını bir boşlukla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nfloat f(float x){\n    return(x*x*x+2*x*x+5);\n}\nint main(){\n    int i,S=0,yer=0;\n    float A[21],x,H;\n    scanf(\"%f\",&H);\n    for(i=0;i<21;i++){\n        x=(i-10)/10.0;\n        A[i]=f(x);\n    }\n    for(i=0;i<21;i++){\n        if(A[i]>=H){\n            if(S==0) yer=i+1;\n            S++;\n        }\n    }\n    printf(\"%d %d\",S,yer);\n    getch();\n}",
    "testler": [
     {
      "gir": "5.5",
      "sonuc": "11 1"
     },
     {
      "gir": "8",
      "sonuc": "1 21"
     },
     {
      "gir": "8.1",
      "sonuc": "0 0"
     }
    ]
   }
  ]
 },
 {
  "id": "topla-fonksiyonu",
  "baslik": "İki sayıyı toplayan fonksiyon",
  "kalip": "Toplama işlemini bir fonksiyon içinde yap ve sonucu çağırana döndür.",
  "ders": {
   "id": "topla-fonksiyonu-ders",
   "soru": "İki tam sayı alan ve toplamını döndüren topla fonksiyonunu yazınız. Prototipi main’den önce, gövdesi main’den sonra yazılsın. Ör. 7 ve 5 → 12.",
   "girdi": "Klavyeden −1000000 ile 1000000 arasında x ve y tam sayılarını okuyup toplamlarını tek tam sayı olarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint topla(int a,int b);\nint main(){\n    int x,y,z;\n    scanf(\"%d %d\",&x,&y);\n    z=topla(x,y);\n    printf(\"%d\",z);\n    getch();\n}\nint topla(int a,int b){\n    return(a+b);\n}",
   "testler": [
    {
     "gir": "75 104",
     "sonuc": "179"
    },
    {
     "gir": "-705 30",
     "sonuc": "-675"
    },
    {
     "gir": "1000000 -1000000",
     "sonuc": "0"
    }
   ]
  },
  "sinav": [
   {
    "id": "topla-fonksiyonu-depo",
    "soru": "Depoda başlangıçta T parça var. Ardından N işlem yapılıyor. Gelen parça artı, giden parça eksi giriliyor. Her işlem için topla fonksiyonunu çağırıp yeni stok miktarını yazınız. Ör. T=20 ve hareketler 8, -13, 6 → 28 15 21.",
    "degisen": "Fonksiyon, bir başlangıç değeri üzerinde ardışık stok hareketleri için kullanılır.",
    "ipucu": "Sonraki işlemin hangi stok miktarından başlaması gerektiğine bakınız.",
    "girdi": "Klavyeden T (0–10000), N (1–100) ve ardından N hareket tam sayısını (−10000 ile 10000 arasında, stok hep sıfır veya üstü) okuyup her işlem sonundaki stoğu boşlukla ayırarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint topla(int a,int b){\n    return(a+b);\n}\nint main(){\n    int T,N,i,x;\n    scanf(\"%d %d\",&T,&N);\n    for(i=0;i<N;i++){\n        scanf(\"%d\",&x);\n        T=topla(T,x);\n        printf(\"%d \",T);\n    }\n    getch();\n}",
    "testler": [
     {
      "gir": "20 3 8 -13 6",
      "sonuc": "28 15 21"
     },
     {
      "gir": "105 2 -105 73",
      "sonuc": "0 73"
     },
     {
      "gir": "0 1 17",
      "sonuc": "17"
     }
    ]
   }
  ]
 },
 {
  "id": "pointer-dizi",
  "baslik": "Pointer ile dizi gezme",
  "kalip": "Bir dizi elemanının adresine indis kadar ilerle ve yıldızla değerini oku.",
  "ders": {
   "id": "pointer-dizi-ders",
   "soru": "A[]={10,20,30,40,50}. p dizinin başını gösteriyor. Dizi elemanlarını p+i kullanarak sırayla ekrana yazdırınız.",
   "girdi": "Klavyeden veri almadan dizinin beş elemanını baştan sona boşlukla ayırarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[5]={10,20,30,40,50},i;\n    int *p=A;\n    for(i=0;i<5;i++) printf(\"%d \",*(p+i));\n    getch();\n}",
   "testler": [
    {
     "gir": "",
     "sonuc": "10 20 30 40 50"
    },
    {
     "gir": "",
     "sonuc": "40 50",
     "sonParca": true
    }
   ]
  },
  "sinav": [
   {
    "id": "pointer-dizi-ters",
    "soru": "N elemanlı A dizisinin son elemanını gösteren p ile başlayınız. p’yi geri yürüterek değerleri sondan başa yazınız. Yazdırırken A[i] kullanılmayacaktır.",
    "degisen": "Pointer sondan başa doğru yürür ve yazdırma sırası tersine döner.",
    "ipucu": "İlk elemanı yazdırdıktan sonra dizi sınırının dışına adım atmayınız.",
    "girdi": "Klavyeden N (1–100) ve N tam sayı okuyup değerleri sondan başa boşlukla ayırarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[100],N,i;\n    int *p;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++) scanf(\"%d\",&A[i]);\n    p=&A[N-1];\n    for(i=N-1;i>0;i--){\n        printf(\"%d \",*p);\n        p=p-1;\n    }\n    printf(\"%d\",*p);\n    getch();\n}",
    "testler": [
     {
      "gir": "4 12 -51 45 21",
      "sonuc": "21 45 -51 12"
     },
     {
      "gir": "2 15 21",
      "sonuc": "21 15"
     },
     {
      "gir": "1 -48",
      "sonuc": "-48"
     }
    ]
   }
  ]
 },
 {
  "id": "matris-min-max",
  "baslik": "Matriste en küçük ve en büyük",
  "kalip": "İlk adayla başla, daha iyi bir değer görünce değeri ve yerini birlikte güncelle.",
  "ders": {
   "id": "matris-min-max-ders",
   "soru": "N×N A tablosunun en küçük ve en büyük elemanlarını yerleriyle yazınız. İndisler 0’dan başlar, aynı değerden birden çok varsa ilk görülen alınır. Ör. A=[5 -3; 9 1] → -3 0 1 9 1 0.",
   "girdi": "Klavyeden N (1–100) ve A’nın tam sayılarını satır sırasıyla okuyup en küçük değer, satırı, sütunu, en büyük değer, satırı ve sütununu boşlukla ayırarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint A[100][100];\nint main(){\n    int i,j,N,enk,enb,ei=0,ej=0,bi=0,bj=0;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++)\n        for(j=0;j<N;j++) scanf(\"%d\",&A[i][j]);\n    enk=A[0][0];\n    enb=A[0][0];\n    for(i=0;i<N;i++){\n        for(j=0;j<N;j++){\n            if(A[i][j]<enk){ enk=A[i][j]; ei=i; ej=j; }\n            if(A[i][j]>enb){ enb=A[i][j]; bi=i; bj=j; }\n        }\n    }\n    printf(\"%d %d %d %d %d %d\",enk,ei,ej,enb,bi,bj);\n    getch();\n}",
   "testler": [
    {
     "gir": "2 5 -3 9 1",
     "sonuc": "-3 0 1 9 1 0"
    },
    {
     "gir": "2 -40 -17 -17 -40",
     "sonuc": "-40 0 0 -17 0 1"
    },
    {
     "gir": "1 34",
     "sonuc": "34 0 0 34 0 0"
    }
   ]
  },
  "sinav": [
   {
    "id": "matris-min-max-kosegen",
    "soru": "N×N ölçüm tablosunun yalnız ana köşegeni kontrol edilecektir. Köşegendeki en küçük ve en büyük ölçümle bunların satırlarını bulunuz. Eşitlikte ilk satır alınır.",
    "degisen": "Arama bütün tablo yerine ana köşegendeki ölçümlerle sınırlıdır.",
    "ipucu": "Köşegendeki ölçümlerin satır ve sütun indislerini karşılaştırınız.",
    "girdi": "Klavyeden N (1–100) ve tablonun tam sayılarını satır sırasıyla okuyup en küçük değer, satırı, en büyük değer ve satırını boşlukla ayırarak yazınız, satırları 1’den sayınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint A[100][100];\nint main(){\n    int N,i,j,enk,enb,ei=0,bi=0;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++)\n        for(j=0;j<N;j++) scanf(\"%d\",&A[i][j]);\n    enk=A[0][0];\n    enb=A[0][0];\n    for(i=1;i<N;i++){\n        if(A[i][i]<enk){ enk=A[i][i]; ei=i; }\n        if(A[i][i]>enb){ enb=A[i][i]; bi=i; }\n    }\n    printf(\"%d %d %d %d\",enk,ei+1,enb,bi+1);\n    getch();\n}",
    "testler": [
     {
      "gir": "3 12 -80 88 6 -14 19 0 9 12",
      "sonuc": "-14 2 12 1"
     },
     {
      "gir": "2 -33 54 -44 -17",
      "sonuc": "-33 1 -17 2"
     },
     {
      "gir": "1 45",
      "sonuc": "45 1 45 1"
     }
    ]
   },
   {
    "id": "matris-min-max-sutun",
    "soru": "Her sütun bir ölçüm kanalına ait. Her kanal için en büyük ve en küçük ölçüm arasındaki farkı yazınız. Ör. [12 18; 30 12] → 18 6.",
    "degisen": "Her sütunun en küçük ve en büyük değeri ayrı bulunur ve farkları yazılır.",
    "ipucu": "Bir kanalı bitirmeden önce o kanalın bütün satırlarına bakınız.",
    "girdi": "Klavyeden N (1–100) ve N×N tablonun −1000000 ile 1000000 arasındaki değerlerini satır sırasıyla okuyup her sütunun farkını sütun sırasıyla ve boşlukla ayırarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint A[100][100];\nint main(){\n    int N,i,j,enk,enb;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++)\n        for(j=0;j<N;j++) scanf(\"%d\",&A[i][j]);\n    for(j=0;j<N;j++){\n        enk=A[0][j];\n        enb=A[0][j];\n        for(i=1;i<N;i++){\n            if(A[i][j]<enk) enk=A[i][j];\n            if(A[i][j]>enb) enb=A[i][j];\n        }\n        printf(\"%d \",enb-enk);\n    }\n    getch();\n}",
    "testler": [
     {
      "gir": "2 12 18 30 12",
      "sonuc": "18 6"
     },
     {
      "gir": "3 -30 -80 40 -15 -50 40 -15 -44 40",
      "sonuc": "15 36 0"
     },
     {
      "gir": "1 -23",
      "sonuc": "0"
     }
    ]
   }
  ]
 },
 {
  "id": "pointer-cikti",
  "baslik": "Pointer çıktı sorusu",
  "kalip": "Her atamada pointer’ın gösterdiği kutuyu ve o kutunun değerini ayrı izle.",
  "ders": {
   "id": "pointer-cikti-ders",
   "soru": "x=10, y=20, z[3] ve int *p veriliyor. Örnekte x’in adres etiketi 148, z[0]’ın adres etiketi 176’dır. Aşağıdaki sekiz adımda ekran çıktısı nedir?\n1) x yaz.\n2) &x yaz.\n3) p=&x; p ve *p yaz.\n4) y=*p; y yaz.\n5) *p=0; x yaz.\n6) &z[0] yaz.\n7) p=&z[0]; p yaz.\n8) *p=30; z[0] yaz.",
   "girdi": "Bu bir çıktı tahmini sorusu: önce dokuz sayıyı kâğıda yaz. Kontrol etmek için programında bunları sırayla, aralarında boşluk bırakarak ekrana yazdır (adres yerine tahtadaki 148 ve 176 etiketlerini kullan).",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int x=10,y=20,z[3];\n    int *p;\n    printf(\"%d \",x);\n    printf(\"%d \",148);\n    p=&x;\n    if(p==&x) printf(\"%d \",148);\n    printf(\"%d \",*p);\n    y=*p;\n    printf(\"%d \",y);\n    *p=0;\n    printf(\"%d \",x);\n    printf(\"%d \",176);\n    p=&z[0];\n    if(p==&z[0]) printf(\"%d \",176);\n    *p=30;\n    printf(\"%d\",z[0]);\n    getch();\n}",
   "testler": [
    {
     "gir": "",
     "sonuc": "10 148 148 10 10 0 176 176 30"
    },
    {
     "gir": "",
     "sonuc": "0 176 176 30",
     "sonParca": true
    }
   ]
  },
  "sinav": [
   {
    "id": "pointer-cikti-ortak",
    "soru": "x ve y tam sayıları giriliyor. p=&x; q=p; *q=*q+12; p=&y; *p=*p+*q; işlemleri yapılıyor. Son durumda sıra ile x, y, *p ve *q kaçtır?",
    "degisen": "İki pointer başlangıçta aynı değişkeni gösterir ve sonra yalnız biri başka adrese geçer.",
    "ipucu": "p’nin yer değiştirmesinden sonra q’nun hangi kutuda kaldığını işaretleyiniz.",
    "girdi": "Klavyeden −1000 ile 1000 arasında x ve y tam sayılarını okuyup işlemlerden sonraki x, y, *p ve *q değerlerini boşlukla ayırarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int x,y;\n    int *p,*q;\n    scanf(\"%d %d\",&x,&y);\n    p=&x;\n    q=p;\n    *q=*q+12;\n    p=&y;\n    *p=*p+*q;\n    printf(\"%d %d %d %d\",x,y,*p,*q);\n    getch();\n}",
    "testler": [
     {
      "gir": "21 -50",
      "sonuc": "33 -17 -17 33"
     },
     {
      "gir": "-12 54",
      "sonuc": "0 54 54 0"
     },
     {
      "gir": "-1000 1000",
      "sonuc": "-988 12 12 -988"
     }
    ]
   }
  ]
 },
 {
  "id": "kosegen-alt-ust",
  "baslik": "Köşegenin altı ve üstü",
  "kalip": "Satır ve sütun indislerinin sırasına göre elemanı doğru toplama ekle.",
  "ders": {
   "id": "kosegen-alt-ust-ders",
   "soru": "A[10][10] matrisinde ana köşegenin altındakileri ve üstündekileri ayrı toplayınız. İki toplamdan büyük olanı yazan programı yapınız.",
   "girdi": "Klavyeden 10×10 tablonun −1000000 ile 1000000 arasındaki tam sayılarını satır sırasıyla okuyup iki toplamın büyüğünü tek tam sayı olarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[10][10],i,j,T1=0,T2=0;\n    for(i=0;i<10;i++)\n        for(j=0;j<10;j++) scanf(\"%d\",&A[i][j]);\n    for(i=0;i<10;i++){\n        for(j=0;j<10;j++){\n            if(i>j) T1=T1+A[i][j];\n            if(i<j) T2=T2+A[i][j];\n        }\n    }\n    if(T1>T2) printf(\"%d\",T1);\n    else printf(\"%d\",T2);\n    getch();\n}",
   "testler": [
    {
     "gir": "80 2 2 2 2 2 2 2 2 2 3 80 2 2 2 2 2 2 2 2 3 3 80 2 2 2 2 2 2 2 3 3 3 80 2 2 2 2 2 2 3 3 3 3 80 2 2 2 2 2 3 3 3 3 3 80 2 2 2 2 3 3 3 3 3 3 80 2 2 2 3 3 3 3 3 3 3 80 2 2 3 3 3 3 3 3 3 3 80 2 3 3 3 3 3 3 3 3 3 80",
     "sonuc": "135"
    },
    {
     "gir": "90 -2 -2 -2 -2 -2 -2 -2 -2 -2 -5 90 -2 -2 -2 -2 -2 -2 -2 -2 -5 -5 90 -2 -2 -2 -2 -2 -2 -2 -5 -5 -5 90 -2 -2 -2 -2 -2 -2 -5 -5 -5 -5 90 -2 -2 -2 -2 -2 -5 -5 -5 -5 -5 90 -2 -2 -2 -2 -5 -5 -5 -5 -5 -5 90 -2 -2 -2 -5 -5 -5 -5 -5 -5 -5 90 -2 -2 -5 -5 -5 -5 -5 -5 -5 -5 90 -2 -5 -5 -5 -5 -5 -5 -5 -5 -5 90",
     "sonuc": "-90"
    },
    {
     "gir": "500 2 2 2 2 2 2 2 2 2 2 500 2 2 2 2 2 2 2 2 2 2 500 2 2 2 2 2 2 2 2 2 2 500 2 2 2 2 2 2 2 2 2 2 500 2 2 2 2 2 2 2 2 2 2 500 2 2 2 2 2 2 2 2 2 2 500 2 2 2 2 2 2 2 2 2 2 500 2 2 2 2 2 2 2 2 2 2 500 2 2 2 2 2 2 2 2 2 2 500",
     "sonuc": "90"
    }
   ]
  },
  "sinav": [
   {
    "id": "kosegen-alt-ust-ters-kosegen",
    "soru": "N×N A tablosunda sağ üstten sol alta inen köşegen çizilmiştir. Bu çizginin sol üstünde kalan sayıları ve sağ altında kalan sayıları ayrı ayrı toplayınız. Ör. A=[4 20; 30 7] → 4 7.",
    "degisen": "Bölgeleri ana köşegen yerine ters köşegen ayırır ve iki toplam da yazılır.",
    "ipucu": "Çizginin üzerindeki kutularda satırla sütun indisinin toplamını inceleyiniz.",
    "girdi": "Klavyeden N (1–50) ve tablonun −100000 ile 100000 arasındaki tam sayılarını satır sırasıyla okuyup önce sol üst, sonra sağ alt bölgenin toplamını bir boşlukla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,i,j,x,T1=0,T2=0;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++){\n        for(j=0;j<N;j++){\n            scanf(\"%d\",&x);\n            if(i+j<N-1) T1=T1+x;\n            if(i+j>N-1) T2=T2+x;\n        }\n    }\n    printf(\"%d %d\",T1,T2);\n    getch();\n}",
    "testler": [
     {
      "gir": "3 15 5 120 -7 100 33 110 -11 44",
      "sonuc": "13 66"
     },
     {
      "gir": "2 -13 900 800 -51",
      "sonuc": "-13 -51"
     },
     {
      "gir": "1 99",
      "sonuc": "0 0"
     }
    ]
   }
  ]
 },
 {
  "id": "kosegen-ustu-yazdir",
  "baslik": "Matris ve köşegen üstü toplamı",
  "kalip": "Matrisi satır satır yazarken sütun indisi büyük olan elemanları topla.",
  "ders": {
   "id": "kosegen-ustu-yazdir-ders",
   "soru": "N×N A tablosunu önce tablo biçiminde yazdırınız. Son satıra ana köşegenin üst tarafındaki sayıların toplamını yazınız.",
   "girdi": "Klavyeden N (1–100) ve tablonun −100000 ile 100000 arasındaki tam sayılarını satır sırasıyla okuyup her satırı boşlukla ayırarak ayrı satıra ve üst toplamı son satıra yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint A[100][100];\nint main(){\n    int N,i,j,T=0;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++)\n        for(j=0;j<N;j++) scanf(\"%d\",&A[i][j]);\n    for(i=0;i<N;i++){\n        for(j=0;j<N;j++){\n            printf(\"%d \",A[i][j]);\n            if(j>i) T=T+A[i][j];\n        }\n        printf(\"\\n\");\n    }\n    printf(\"%d\",T);\n    getch();\n}",
   "testler": [
    {
     "gir": "3 1 2 3 4 5 6 7 8 9",
     "sonuc": "1 2 3 4 5 6 7 8 9 11"
    },
    {
     "gir": "2 42 -18 87 16",
     "sonuc": "42 -18 87 16 -18"
    },
    {
     "gir": "1 37",
     "sonuc": "37 0"
    }
   ]
  },
  "sinav": [
   {
    "id": "kosegen-ustu-maskele",
    "soru": "N×N A tablosunun ana köşegeni ve altı 0 yapılacaktır. Yeni tabloyu ve tabloda kalan negatif eleman adedini yazınız. Ör. [7 -12; -9 8] → [0 -12; 0 0], adet 1.",
    "degisen": "Köşegen ve altı silinir, üstteki negatif değerler toplanmak yerine sayılır.",
    "ipucu": "Hangi kutuların olduğu gibi kalacağını indislerinden belirleyiniz.",
    "girdi": "Klavyeden N (1–100) ve tablonun tam sayılarını satır sırasıyla okuyup yeni tablonun her satırını boşlukla ayırarak ayrı satıra ve negatif eleman adedini son satıra yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint A[100][100];\nint main(){\n    int N,i,j,S=0;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++)\n        for(j=0;j<N;j++) scanf(\"%d\",&A[i][j]);\n    for(i=0;i<N;i++){\n        for(j=0;j<N;j++){\n            if(i>=j) A[i][j]=0;\n            if(A[i][j]<0) S++;\n            printf(\"%d \",A[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    printf(\"%d\",S);\n    getch();\n}",
    "testler": [
     {
      "gir": "3 -10 -21 32 -31 -71 -42 19 -23 33",
      "sonuc": "0 -21 32 0 0 -42 0 0 0 2"
     },
     {
      "gir": "2 6 19 -33 -41",
      "sonuc": "0 19 0 0 0"
     },
     {
      "gir": "1 -90",
      "sonuc": "0 0"
     }
    ]
   }
  ]
 },
 {
  "id": "ders-ortalamasi",
  "baslik": "Ders ortalamasını geçenler",
  "kalip": "Her sütunun ortalamasını bul, sonra o sütundaki notları ayrı ayrı karşılaştır.",
  "ders": {
   "id": "ders-ortalamasi-ders",
   "soru": "A[50][3] tablosunda her satır bir öğrenci, her sütun bir ders. Her ders için kendi sınıf ortalamasının üstünde kaç öğrenci vardır?",
   "girdi": "Klavyeden 50 öğrencinin üçer tam sayı notunu (0–100) öğrenci sırasıyla okuyup üç dersin ortalamasını geçen öğrenci adetlerini ders sırasıyla ve boşlukla ayırarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[50][3],i,j,T,S;\n    float ort;\n    for(i=0;i<50;i++)\n        for(j=0;j<3;j++) scanf(\"%d\",&A[i][j]);\n    for(j=0;j<3;j++){\n        T=0;\n        S=0;\n        for(i=0;i<50;i++) T=T+A[i][j];\n        ort=T/50.0;\n        for(i=0;i<50;i++)\n            if(A[i][j]>ort) S++;\n        printf(\"%d \",S);\n    }\n    getch();\n}",
   "testler": [
    {
     "gir": "81 90 100 81 90 100 81 90 100 81 90 50 81 90 50 81 90 50 81 90 50 81 90 50 81 90 50 81 90 50 81 90 50 81 90 50 81 90 50 81 90 50 81 90 50 81 90 50 81 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 90 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50 40 62 50",
     "sonuc": "17 32 3"
    },
    {
     "gir": "100 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 1 69 0 0 69",
     "sonuc": "1 49 0"
    },
    {
     "gir": "0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100 0 50 100",
     "sonuc": "0 0 0"
    }
   ]
  },
  "sinav": [
   {
    "id": "ders-ortalamasi-iki-ders",
    "soru": "N öğrencinin 3 ders notu var. En az iki derste, o dersin sınıf ortalamasının üstüne çıkan öğrencilerin sıra numaralarını bulunuz. Sonuna kaç kişi olduklarını yazınız.",
    "degisen": "Ders başına sayaç yerine her öğrenci için geçtiği ders sayısı tutulur.",
    "ipucu": "Her dersi kendi ortalamasıyla karşılaştırıp bir öğrencinin üç kararını birlikte değerlendiriniz.",
    "girdi": "Klavyeden N (1–50) ve öğrencilerin üçer tam sayı notunu (0–100) öğrenci sırasıyla okuyup uygun öğrencilerin 1’den başlayan sıra numaralarını, en sonda da kişi adedini boşlukla ayırarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,A[50][3],i,j,T,S,kisi=0;\n    float y[3];\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++)\n        for(j=0;j<3;j++) scanf(\"%d\",&A[i][j]);\n    for(j=0;j<3;j++){\n        T=0;\n        for(i=0;i<N;i++) T=T+A[i][j];\n        y[j]=T/(float)N;\n    }\n    for(i=0;i<N;i++){\n        S=0;\n        for(j=0;j<3;j++)\n            if(A[i][j]>y[j]) S++;\n        if(S>=2){\n            printf(\"%d \",i+1);\n            kisi++;\n        }\n    }\n    printf(\"%d\",kisi);\n    getch();\n}",
    "testler": [
     {
      "gir": "4 80 80 20 20 80 80 80 20 20 20 20 80",
      "sonuc": "1 2 2"
     },
     {
      "gir": "3 90 90 90 90 90 90 0 0 0",
      "sonuc": "1 2 2"
     },
     {
      "gir": "1 100 100 100",
      "sonuc": "0"
     }
    ]
   },
   {
    "id": "ders-ortalamasi-en-yakin",
    "soru": "N öğrencinin 3 ders notu var. Her ders için sınıf ortalamasına en yakın notu alan öğrencinin sıra numarasını yazınız. Eşit uzaklıkta sıra numarası küçük olan alınır.",
    "degisen": "Ortalamayı geçenlerin adedi yerine her derste ortalamaya en yakın öğrencinin yeri bulunur.",
    "ipucu": "Ortalamaya göre uzaklığı karşılaştırırken farkın işaretine dikkat ediniz.",
    "girdi": "Klavyeden N (1–50) ve üçer tam sayı notunu (0–100) öğrenci sırasıyla okuyup üç ders için bulunan 1’den başlayan öğrenci sıra numaralarını boşlukla ayırarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,A[50][3],i,j,T,d,enk,yer;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++)\n        for(j=0;j<3;j++) scanf(\"%d\",&A[i][j]);\n    for(j=0;j<3;j++){\n        T=0;\n        for(i=0;i<N;i++) T=T+A[i][j];\n        /* ortalama T/N'dir; kesirle ugrasmamak icin iki tarafi da N ile carptik */\n        for(i=0;i<N;i++){\n            d=A[i][j]*N-T;\n            if(d<0) d=-d;\n            if(i==0 || d<enk){ enk=d; yer=i; }\n        }\n        printf(\"%d \",yer+1);\n    }\n    getch();\n}",
    "testler": [
     {
      "gir": "3 0 50 100 50 100 0 100 0 50",
      "sonuc": "2 1 3"
     },
     {
      "gir": "2 10 60 30 90 12 78",
      "sonuc": "1 1 1"
     },
     {
      "gir": "1 0 50 100",
      "sonuc": "1 1 1"
     }
    ]
   }
  ]
 },
 {
  "id": "tek-cift-ayirma",
  "baslik": "Tekleri ve çiftleri ayırma",
  "kalip": "Her hedef dizi için ayrı indis tut ve elemanı kendi grubuna sırayla ekle.",
  "ders": {
   "id": "tek-cift-ayirma-ders",
   "soru": "N×N A matrisindeki tek sayıları B dizisine, çift sayıları C dizisine alınız. Tabloyu satır satır gezerken bulduğunuz sıra korunsun. İki diziyi yazınız.",
   "girdi": "Klavyeden N (1–100) ve A’nın tam sayılarını satır sırasıyla okuyup önce tekleri bir satıra, sonra çiftleri ikinci satıra boşlukla ayırarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint A[100][100],B[10000],C[10000];\nint main(){\n    int N,i,j,k=0,l=0;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++)\n        for(j=0;j<N;j++) scanf(\"%d\",&A[i][j]);\n    for(i=0;i<N;i++){\n        for(j=0;j<N;j++){\n            if(A[i][j]%2==0){ C[l]=A[i][j]; l++; }\n            else{ B[k]=A[i][j]; k++; }\n        }\n    }\n    for(i=0;i<k;i++) printf(\"%d \",B[i]);\n    printf(\"\\n\");\n    for(i=0;i<l;i++) printf(\"%d \",C[i]);\n    getch();\n}",
   "testler": [
    {
     "gir": "2 12 -35 28 17",
     "sonuc": "-35 17 12 28"
    },
    {
     "gir": "2 -27 15 -41 67",
     "sonuc": "-27 15 -41 67"
    },
    {
     "gir": "1 -24",
     "sonuc": "-24"
    }
   ]
  },
  "sinav": [
   {
    "id": "tek-cift-ayirma-isaret",
    "soru": "N×N A tablosunda negatif, sıfır ve pozitif ölçümler var. Negatif ölçümleri B’ye, pozitif ölçümleri C’ye alınız ve sıfırları sayınız. Ölçümler kendi grubunda okuma sırasını korusun.",
    "degisen": "Ayırma tekliğe göre değil işarete göre yapılır ve sıfırlar ayrı sayılır.",
    "ipucu": "Her okunan değer için iki hedef diziden birini ya da sayacı seçiniz.",
    "girdi": "Klavyeden N (1–100) ve A’nın tam sayılarını satır sırasıyla okuyup üç satıra sırasıyla boşlukla ayrılmış negatifleri, pozitifleri ve sıfır sayısını yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint B[10000],C[10000];\nint main(){\n    int N,i,j,x,k=0,l=0,S=0;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++){\n        for(j=0;j<N;j++){\n            scanf(\"%d\",&x);\n            if(x<0){ B[k]=x; k++; }\n            else if(x>0){ C[l]=x; l++; }\n            else S++;\n        }\n    }\n    for(i=0;i<k;i++) printf(\"%d \",B[i]);\n    printf(\"\\n\");\n    for(i=0;i<l;i++) printf(\"%d \",C[i]);\n    printf(\"\\n%d\",S);\n    getch();\n}",
    "testler": [
     {
      "gir": "3 10 0 -12 43 -21 0 -6 15 0",
      "sonuc": "-12 -21 -6 10 43 15 3"
     },
     {
      "gir": "2 18 0 12 45",
      "sonuc": "18 12 45 1"
     },
     {
      "gir": "1 0",
      "sonuc": "1"
     }
    ]
   }
  ]
 },
 {
  "id": "tekrar-deseni",
  "baslik": "122333 yazdırma",
  "kalip": "Dış döngü hangi sayıyı, iç döngü kaç kez yazılacağını belirler.",
  "ders": {
   "id": "tekrar-deseni-ders",
   "soru": "ÖDEV) Kullanıcının girdiği N’ye göre ekranda 122333444455555… yazan programı yapınız. N sayısı N kez yazılıp durulur.",
   "girdi": "Klavyeden N (1–9) tam sayısını okuyup 1’den N’ye tekrar dizisini boşluksuz yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,i,j;\n    scanf(\"%d\",&N);\n    for(i=1;i<=N;i++)\n        for(j=0;j<i;j++) printf(\"%d\",i);\n    getch();\n}",
   "testler": [
    {
     "gir": "4",
     "sonuc": "1223334444"
    },
    {
     "gir": "9",
     "sonuc": "122333444455555666666777777788888888999999999"
    },
    {
     "gir": "1",
     "sonuc": "1"
    }
   ]
  },
  "sinav": [
   {
    "id": "tekrar-deseni-azalan",
    "soru": "N satırlı bir şekil yazınız. 1. satırda N tane 1, 2. satırda N-1 tane 2, …, son satırda bir tane N olacaktır. Ör. N=4 için satırlar 1111, 222, 33, 4.",
    "degisen": "Sayı arttıkça tekrar adedi azalır ve her sayı ayrı satıra yazılır.",
    "ipucu": "İlk ve son satırın tekrar sayısını satır numarasıyla ilişkilendiriniz.",
    "girdi": "Klavyeden N (1–9) tam sayısını okuyup her satırdaki rakamları bitişik olarak N ayrı satıra yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,i,j;\n    scanf(\"%d\",&N);\n    for(i=1;i<=N;i++){\n        for(j=0;j<=N-i;j++) printf(\"%d\",i);\n        printf(\"\\n\");\n    }\n    getch();\n}",
    "testler": [
     {
      "gir": "4",
      "sonuc": "1111 222 33 4"
     },
     {
      "gir": "6",
      "sonuc": "111111 22222 3333 444 55 6"
     },
     {
      "gir": "1",
      "sonuc": "1"
     }
    ]
   }
  ]
 },
 {
  "id": "birim-matris",
  "baslik": "Birim matris",
  "kalip": "Satır ve sütun indisleri eşit olduğunda köşegene 1 koy.",
  "ders": {
   "id": "birim-matris-ders",
   "soru": "N×N birim matris oluşturup ekrana yazdırınız. Ör. N=3 → 100 / 010 / 001.",
   "girdi": "Klavyeden N (1–100) tam sayısını okuyup birim matrisin 0 ve 1’lerini her satırda bitişik, satırları alt alta olacak şekilde yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint A[100][100];\nint main(){\n    int N,i,j;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++){\n        for(j=0;j<N;j++){\n            if(i==j) A[i][j]=1;\n            else A[i][j]=0;\n            printf(\"%d\",A[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    getch();\n}",
   "testler": [
    {
     "gir": "3",
     "sonuc": "100 010 001"
    },
    {
     "gir": "4",
     "sonuc": "1000 0100 0010 0001"
    },
    {
     "gir": "1",
     "sonuc": "1"
    }
   ]
  },
  "sinav": [
   {
    "id": "birim-matris-x-sekli",
    "soru": "N×N tabloda iki köşegen üzerinde 1, kalan yerlerde 0 olsun. Tabloyu ve son satıra kaç tane 1 yazıldığını yazınız. Ör. N=3 → 101 / 010 / 101 ve 5.",
    "degisen": "Her iki köşegene 1 konur ve ortak hücre bir kez sayılır.",
    "ipucu": "Her kutu için iki köşegen koşulundan en az birinin sağlanıp sağlanmadığına bakınız.",
    "girdi": "Klavyeden N (1–100) tam sayısını okuyup 0 ve 1’leri her satırda bitişik ve satırları alt alta yazınız, son satıra 1 adedini koyunuz.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint A[100][100];\nint main(){\n    int N,i,j,S=0;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++){\n        for(j=0;j<N;j++){\n            if(i==j || i+j==N-1){\n                A[i][j]=1;\n                S++;\n            }\n            else A[i][j]=0;\n            printf(\"%d\",A[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    printf(\"%d\",S);\n    getch();\n}",
    "testler": [
     {
      "gir": "3",
      "sonuc": "101 010 101 5"
     },
     {
      "gir": "4",
      "sonuc": "1001 0110 0110 1001 8"
     },
     {
      "gir": "1",
      "sonuc": "1 1"
     }
    ]
   }
  ]
 },
 {
  "id": "matris-toplama-devrik",
  "baslik": "Matris toplama ve devrik",
  "kalip": "Toplamda aynı indisleri kullan, devrikte satır ve sütunun yerini değiştir.",
  "ders": {
   "id": "matris-toplama-devrik-ders",
   "soru": "A[10][5] ve B[10][5] veriliyor. C=A+B ve D=Aᵀ matrislerini oluşturup yazınız. D kaç satır ve kaç sütunlu olacak?",
   "girdi": "Klavyeden önce A’nın sonra B’nin 10×5 tablosunu satır sırasıyla (−1000000 ile 1000000 arası tam sayılar) okuyup önce C’nin 10 satırını, sonra D’nin 5 satırını değerler boşlukla ayrılacak biçimde alt alta yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[10][5],B[10][5],C[10][5],D[5][10],i,j;\n    for(i=0;i<10;i++)\n        for(j=0;j<5;j++) scanf(\"%d\",&A[i][j]);\n    for(i=0;i<10;i++)\n        for(j=0;j<5;j++) scanf(\"%d\",&B[i][j]);\n    for(i=0;i<10;i++){\n        for(j=0;j<5;j++){\n            C[i][j]=A[i][j]+B[i][j];\n            D[j][i]=A[i][j];\n        }\n    }\n    for(i=0;i<10;i++){\n        for(j=0;j<5;j++) printf(\"%d \",C[i][j]);\n        printf(\"\\n\");\n    }\n    for(i=0;i<5;i++){\n        for(j=0;j<10;j++) printf(\"%d \",D[i][j]);\n        printf(\"\\n\");\n    }\n    getch();\n}",
   "testler": [
    {
     "gir": "11 12 13 14 15 21 22 23 24 25 31 32 33 34 35 41 42 43 44 45 51 52 53 54 55 61 62 63 64 65 71 72 73 74 75 81 82 83 84 85 91 92 93 94 95 101 102 103 104 105 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12",
     "sonuc": "23 24 25 26 27 33 34 35 36 37 43 44 45 46 47 53 54 55 56 57 63 64 65 66 67 73 74 75 76 77 83 84 85 86 87 93 94 95 96 97 103 104 105 106 107 113 114 115 116 117 11 21 31 41 51 61 71 81 91 101 12 22 32 42 52 62 72 82 92 102 13 23 33 43 53 63 73 83 93 103 14 24 34 44 54 64 74 84 94 104 15 25 35 45 55 65 75 85 95 105"
    },
    {
     "gir": "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -50 -51 -52 -53 -54 -49 -50 -51 -52 -53 -48 -49 -50 -51 -52 -47 -48 -49 -50 -51 -46 -47 -48 -49 -50 -45 -46 -47 -48 -49 -44 -45 -46 -47 -48 -43 -44 -45 -46 -47 -42 -43 -44 -45 -46 -41 -42 -43 -44 -45",
     "sonuc": "-50 -51 -52 -53 -54 -49 -50 -51 -52 -53 -48 -49 -50 -51 -52 -47 -48 -49 -50 -51 -46 -47 -48 -49 -50 -45 -46 -47 -48 -49 -44 -45 -46 -47 -48 -43 -44 -45 -46 -47 -42 -43 -44 -45 -46 -41 -42 -43 -44 -45 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0"
    },
    {
     "gir": "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -83 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
     "sonuc": "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -83 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -83"
    }
   ]
  },
  "sinav": [
   {
    "id": "matris-toplama-devrik-olcum",
    "soru": "Bir cihaz A[10][5], öteki B[5][10] ölçüm tablosu veriyor. A’nın i. satır j. sütunu ile B’nin j. satır i. sütunu aynı noktadır. Her noktadaki iki ölçümün toplamını A’nın düzeninde yazınız.",
    "degisen": "Boyutları ters olan iki tablo toplanabilsin diye karşılık gelen elemanlar ters indislerle eşleştirilir.",
    "ipucu": "A’nın bir satırı B’nin hangi doğrultusunda duruyor?",
    "girdi": "Klavyeden önce 10×5 A, sonra 5×10 B tablolarını kendi satır sıralarıyla (−1000000 ile 1000000 arası tam sayılar) okuyup sonuç tablosunun 10 satırını değerler boşlukla ayrılacak biçimde alt alta yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[10][5],B[5][10],C[10][5],i,j;\n    for(i=0;i<10;i++)\n        for(j=0;j<5;j++) scanf(\"%d\",&A[i][j]);\n    for(i=0;i<5;i++)\n        for(j=0;j<10;j++) scanf(\"%d\",&B[i][j]);\n    for(i=0;i<10;i++){\n        for(j=0;j<5;j++){\n            C[i][j]=A[i][j]+B[j][i];\n            printf(\"%d \",C[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    getch();\n}",
    "testler": [
     {
      "gir": "10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 10 0 1 2 3 4 5 6 7 8 9 20 21 22 23 24 25 26 27 28 29 40 41 42 43 44 45 46 47 48 49 60 61 62 63 64 65 66 67 68 69 80 81 82 83 84 85 86 87 88 89",
      "sonuc": "10 30 50 70 90 11 31 51 71 91 12 32 52 72 92 13 33 53 73 93 14 34 54 74 94 15 35 55 75 95 16 36 56 76 96 17 37 57 77 97 18 38 58 78 98 19 39 59 79 99"
     },
     {
      "gir": "0 1 2 3 4 10 11 12 13 14 20 21 22 23 24 30 31 32 33 34 40 41 42 43 44 50 51 52 53 54 60 61 62 63 64 70 71 72 73 74 80 81 82 83 84 90 91 92 93 94 0 -10 -20 -30 -40 -50 -60 -70 -80 -90 -1 -11 -21 -31 -41 -51 -61 -71 -81 -91 -2 -12 -22 -32 -42 -52 -62 -72 -82 -92 -3 -13 -23 -33 -43 -53 -63 -73 -83 -93 -4 -14 -24 -34 -44 -54 -64 -74 -84 -94",
      "sonuc": "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0"
     },
     {
      "gir": "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 53 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
      "sonuc": "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 53 0 0 0 0"
     }
    ]
   }
  ]
 },
 {
  "id": "en-buyuk-satir-toplami",
  "baslik": "En büyük satır toplamı",
  "kalip": "Her satır için toplamı sıfırla ve en iyi toplamla satır numarasını birlikte güncelle.",
  "ders": {
   "id": "en-buyuk-satir-toplami-ders",
   "soru": "A[20][20] matrisinde toplamı en büyük satırı bulunuz. Toplamı ve satır numarasını yazınız. Eşitlikte ilk satırı alınız.",
   "girdi": "Klavyeden 20×20 tablonun −1000000 ile 1000000 arasındaki tam sayılarını satır sırasıyla okuyup en büyük satır toplamını ve 1’den başlayan satır numarasını bir boşlukla yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[20][20],i,j,T,ENB,yer;\n    for(i=0;i<20;i++)\n        for(j=0;j<20;j++) scanf(\"%d\",&A[i][j]);\n    for(i=0;i<20;i++){\n        T=0;\n        for(j=0;j<20;j++) T=T+A[i][j];\n        if(i==0 || T>ENB){ ENB=T; yer=i; }\n    }\n    printf(\"%d %d\",ENB,yer+1);\n    getch();\n}",
   "testler": [
    {
     "gir": "2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 12 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2",
     "sonuc": "240 8"
    },
    {
     "gir": "-5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -5 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1",
     "sonuc": "-20 20"
    },
    {
     "gir": "-3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3 -3",
     "sonuc": "-60 1"
    }
   ]
  },
  "sinav": [
   {
    "id": "en-buyuk-satir-toplami-kanal",
    "soru": "Bir tezgâh K kanaldan ölçüm alıyor. N satırın her birinde K kanalın o andaki değerleri var. Toplamı en düşük kanal ile toplamını bulunuz. Eşitlikte önceki kanal alınır. Ör. [10 2 15; 8 20 10] → 1 18.",
    "degisen": "Satırlardaki en büyük toplam yerine sütunlardaki en küçük toplam aranır.",
    "ipucu": "Aynı kanala ait ölçümler farklı satırlarda hangi indisi paylaşır?",
    "girdi": "Klavyeden N ve K (1–20), ardından N×K tablonun −1000000 ile 1000000 arasındaki değerlerini satır sırasıyla okuyup 1’den başlayan kanal numarasını ve toplamını bir boşlukla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[20][20],N,K,i,j,T,enk,yer;\n    scanf(\"%d %d\",&N,&K);\n    for(i=0;i<N;i++)\n        for(j=0;j<K;j++) scanf(\"%d\",&A[i][j]);\n    for(j=0;j<K;j++){\n        T=0;\n        for(i=0;i<N;i++) T=T+A[i][j];\n        if(j==0 || T<enk){ enk=T; yer=j; }\n    }\n    printf(\"%d %d\",yer+1,enk);\n    getch();\n}",
    "testler": [
     {
      "gir": "2 3 10 2 15 8 20 10",
      "sonuc": "1 18"
     },
     {
      "gir": "2 2 -50 -70 -30 -10",
      "sonuc": "1 -80"
     },
     {
      "gir": "1 1 -91",
      "sonuc": "1 -91"
     }
    ]
   }
  ]
 },
 {
  "id": "paralel-direnc",
  "baslik": "Paralel direnç",
  "kalip": "Paralel kollarda ters değerleri topla, en sonda toplamın tersini al.",
  "ders": {
   "id": "paralel-direnc-ders",
   "soru": "S2) 20 direnç paralel bağlanmıştır. Eşdeğer direnci bulunuz. 1/Reş = 1/R1 + 1/R2 + … + 1/R20.",
   "girdi": "Klavyeden 1 ile 10000 ohm arasında 20 ondalıklı direnç değeri okuyup eşdeğer direnci virgülden sonra iki basamakla yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int i;\n    float R[20],T=0;\n    for(i=0;i<20;i++) scanf(\"%f\",&R[i]);\n    for(i=0;i<20;i++) T=T+1.0/R[i];\n    printf(\"%.2f\",1.0/T);\n    getch();\n}",
   "testler": [
    {
     "gir": "40 40 40 40 40 40 40 40 40 40 40 40 40 40 40 40 40 40 40 40",
     "sonuc": "2.00"
    },
    {
     "gir": "12.5 12.5 12.5 12.5 12.5 12.5 12.5 12.5 12.5 12.5 50 50 50 50 50 50 50 50 50 50",
     "sonuc": "1.00"
    },
    {
     "gir": "1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1",
     "sonuc": "0.05"
    }
   ]
  },
  "sinav": [
   {
    "id": "paralel-direnc-seri-kollar",
    "soru": "N paralel kol var. Her kolda iki direnç seri bağlı. Önce her kolun direncini bulunuz, sonra bütün kolların eşdeğer direncini hesaplayınız. Seri dirençler toplanır. Ör. kollar (4,8) ve (5,19) → 8.00 ohm.",
    "degisen": "Paralel hesapta tek direnç yerine her koldaki iki seri direncin toplamı kullanılır.",
    "ipucu": "Paralel toplamda her kol için tek bir direnç değeri kullanılmalıdır.",
    "girdi": "Klavyeden N (1–20), sonra her kol için sırasıyla 1 ile 10000 ohm arasında ikişer ondalıklı değer okuyup eşdeğer direnci virgülden sonra iki basamakla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,i;\n    float x,y,T=0;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++){\n        scanf(\"%f %f\",&x,&y);\n        T=T+1.0/(x+y);\n    }\n    printf(\"%.2f\",1.0/T);\n    getch();\n}",
    "testler": [
     {
      "gir": "2 4 8 5 19",
      "sonuc": "8.00"
     },
     {
      "gir": "3 6 6 5 7 7 17",
      "sonuc": "4.80"
     },
     {
      "gir": "1 12.25 3.5",
      "sonuc": "15.75"
     }
    ]
   },
   {
    "id": "paralel-direnc-sokulen-kol",
    "soru": "N direnç paralel bağlıdır. K numaralı direnç devreden çıkarılmıştır. Yeni eşdeğer direnci bulunuz. Ör. R=[12, 1, 24], K=2 → 8.00 ohm.",
    "degisen": "Verilen sıradaki direncin katkısı hesaba katılmaz.",
    "ipucu": "Devrede kalan kollarla devreden çıkan kolu okuma sırasına göre ayırınız.",
    "girdi": "Klavyeden N (2–20), K (1–N) ve 1 ile 10000 ohm arasında N ondalıklı direnç değeri okuyup yeni eşdeğeri virgülden sonra iki basamakla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,K,i;\n    float R,T=0;\n    scanf(\"%d %d\",&N,&K);\n    for(i=1;i<=N;i++){\n        scanf(\"%f\",&R);\n        if(i!=K) T=T+1.0/R;\n    }\n    printf(\"%.2f\",1.0/T);\n    getch();\n}",
    "testler": [
     {
      "gir": "3 2 12 1 24",
      "sonuc": "8.00"
     },
     {
      "gir": "4 1 24 12 8 6",
      "sonuc": "2.67"
     },
     {
      "gir": "2 2 15.75 5",
      "sonuc": "15.75"
     }
    ]
   }
  ]
 },
 {
  "id": "bant-kutular",
  "baslik": "Bant ve kutular",
  "kalip": "Kutu boyunca gerekli ölçümü sakla ve kutu çıkınca sayacı bir kez artır.",
  "ders": {
   "id": "bant-kutular-ders",
   "soru": "S3) Banttan kutular geçiyor. A1 alçak, A2 orta, A3 yüksek algılayıcıdır. 0 algılayıcının kapandığını gösterir. Kutular arasında A1=1 olur. Bir kutuyu kapattığı en yüksek algılayıcıya göre küçük, orta veya büyük sayınız. Bant boşken -1 -1 -1 gelirse işlem biter.",
   "girdi": "Klavyeden sırayla A1 A2 A3 üçlülerini (0 veya 1, bitişte −1 −1 −1, son kutudan sonra boş ölçüm) okuyup küçük, orta ve büyük kutu adetlerini boşlukla ayırarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A1,A2,A3,boy=0,S1=0,S2=0,S3=0;\n    scanf(\"%d %d %d\",&A1,&A2,&A3);\n    while(A1!=-1){\n        if(A1==0){\n            if(boy<1) boy=1;\n            if(A2==0 && boy<2) boy=2;\n            if(A3==0) boy=3;\n        }\n        else if(boy>0){\n            if(boy==1) S1++;\n            if(boy==2) S2++;\n            if(boy==3) S3++;\n            boy=0;\n        }\n        scanf(\"%d %d %d\",&A1,&A2,&A3);\n    }\n    printf(\"%d %d %d\",S1,S2,S3);\n    getch();\n}",
   "testler": [
    {
     "gir": "0 1 1 1 1 1 0 0 1 1 1 1 0 0 0 1 1 1 -1 -1 -1",
     "sonuc": "1 1 1"
    },
    {
     "gir": "1 1 1 0 1 1 0 0 0 0 0 1 0 1 1 1 1 1 1 1 1 0 0 1 0 1 1 1 1 1 -1 -1 -1",
     "sonuc": "0 1 1"
    },
    {
     "gir": "-1 -1 -1",
     "sonuc": "0 0 0"
    }
   ]
  },
  "sinav": [
   {
    "id": "bant-kutular-kalite",
    "soru": "Kutular bantta bir algılayıcıdan geçerken sinyal 0, bant boşken 1. Bir kutunun boyu, arka arkaya gelen 0 adedidir. Boyu en az K olan kutular kabul edilir. Kabul edilen kutu adedini ve kabul edilen en uzun kutunun boyunu yazınız. Kabul edilen yoksa boy 0.",
    "degisen": "Boy sınıfı, en yüksek algılayıcıdan değil kutunun algılayıcı önünde kaldığı ölçüm sayısından çıkarılır.",
    "ipucu": "Kutunun boyuna ilişkin kararı kutuya ait ölçümler tamamlandığında veriniz.",
    "girdi": "Klavyeden önce K (1–1000), sonra en çok 1000 sinyal (0 veya 1, kutular arasında ve son kutudan sonra 1) ve bitişte −1 okuyup kabul adedi ile en büyük kabul boyunu bir boşlukla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int K,A,boy=0,S=0,ENB=0;\n    scanf(\"%d %d\",&K,&A);\n    while(A!=-1){\n        if(A==0) boy++;\n        else{\n            if(boy>=K){\n                S++;\n                if(boy>ENB) ENB=boy;\n            }\n            boy=0;\n        }\n        scanf(\"%d\",&A);\n    }\n    printf(\"%d %d\",S,ENB);\n    getch();\n}",
    "testler": [
     {
      "gir": "3 0 0 0 1 0 1 1 0 0 0 0 1 -1",
      "sonuc": "2 4"
     },
     {
      "gir": "2 0 0 1 0 0 1 0 1 -1",
      "sonuc": "2 2"
     },
     {
      "gir": "1 -1",
      "sonuc": "0 0"
     }
    ]
   },
   {
    "id": "bant-kutular-bosluk",
    "soru": "A1 algılayıcısı kutu önündeyken 0, bant boşken 1 verir. Bir kutunun bitişiyle sonraki kutunun başlangıcı arasında en az kaç tane boş ölçüm var? Kutu sayısını ve bu en kısa aralığı yazınız. İkiden az kutu varsa aralık 0.",
    "degisen": "Kutuların boyları yerine kutular arasındaki en kısa boşluk ölçülür.",
    "ipucu": "İlk kutudan önceki ve son kutudan sonraki boş ölçümleri aralığa katmayınız.",
    "girdi": "Klavyeden en çok 1000 algılayıcı değeri (0 veya 1) ve bitişte −1 okuyup kutu adedini ve en kısa ara boşluğu bir boşlukla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A,S=0,bos=0,enk=0,kutu=0;\n    scanf(\"%d\",&A);\n    while(A!=-1){\n        if(A==0){\n            if(kutu==0){\n                S++;\n                if(S==2 || (S>2 && bos<enk)) enk=bos;\n            }\n            kutu=1;\n            bos=0;\n        }\n        else{\n            kutu=0;\n            bos++;\n        }\n        scanf(\"%d\",&A);\n    }\n    printf(\"%d %d\",S,enk);\n    getch();\n}",
    "testler": [
     {
      "gir": "1 0 0 1 1 1 0 1 1 0 0 1 -1",
      "sonuc": "3 2"
     },
     {
      "gir": "0 1 1 1 1 1 1 1 1 1 1 1 1 0 -1",
      "sonuc": "2 12"
     },
     {
      "gir": "1 0 0 1 1 -1",
      "sonuc": "1 0"
     }
    ]
   }
  ]
 },
 {
  "id": "dizi-dondurme",
  "baslik": "0/1 dizisini döndürme",
  "kalip": "Uçtaki elemanı sakla, kaydır ve saklanan elemanı öteki uca koy.",
  "ders": {
   "id": "dizi-dondurme-ders",
   "soru": "S4) A=[1 0 0 1 0 1 1 0 1]. A’yı n kez sağa döndürünüz. Her seferinde son eleman başa gelir. Ör. n=2 → 011001011.",
   "girdi": "Klavyeden n (2–8) tam sayısını okuyup dönmüş dizinin dokuz rakamını bitişik yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[9]={1,0,0,1,0,1,1,0,1},n,k,i,son;\n    scanf(\"%d\",&n);\n    for(k=0;k<n;k++){\n        son=A[8];\n        for(i=8;i>0;i--) A[i]=A[i-1];\n        A[0]=son;\n    }\n    for(i=0;i<9;i++) printf(\"%d\",A[i]);\n    getch();\n}",
   "testler": [
    {
     "gir": "2",
     "sonuc": "011001011"
    },
    {
     "gir": "4",
     "sonuc": "110110010"
    },
    {
     "gir": "8",
     "sonuc": "001011011"
    }
   ]
  },
  "sinav": [
   {
    "id": "dizi-dondurme-sol-sag",
    "soru": "N lambalı halka 0 ve 1’lerle veriliyor. P komutu pozitifse P adım sağa, negatifse mutlak değeri kadar sola döndürülecektir. Tam turda görünüm değişmez. Ör. [1 0 1 0 0], P=-2 → 10010.",
    "degisen": "Dizinin boyu ve elemanları okunur, komutun işaretine göre iki yöne döndürme yapılabilir.",
    "ipucu": "Tam turları çıkarınca ilk çıkan rakamın dizinin neresinden geleceğini düşününüz.",
    "girdi": "Klavyeden N (1–100), P (−1000000 ile 1000000 arası) ve N adet 0/1 tam sayısını okuyup dönmüş dizinin rakamlarını bitişik yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[100],N,P,i,yer;\n    scanf(\"%d %d\",&N,&P);\n    for(i=0;i<N;i++) scanf(\"%d\",&A[i]);\n    P=P%N;\n    if(P<0) P=P+N;\n    yer=(N-P)%N;\n    for(i=0;i<N;i++){\n        printf(\"%d\",A[yer]);\n        yer=(yer+1)%N;\n    }\n    getch();\n}",
    "testler": [
     {
      "gir": "5 -2 1 0 1 0 0",
      "sonuc": "10010"
     },
     {
      "gir": "5 7 1 1 0 1 0",
      "sonuc": "10110"
     },
     {
      "gir": "5 -10 1 0 0 1 1",
      "sonuc": "10011"
     }
    ]
   }
  ]
 },
 {
  "id": "siralama",
  "baslik": "Diziyi büyükten küçüğe sıralama",
  "kalip": "Her elemanı sağındakilerle karşılaştır ve sıra bozuksa iki elemanı değiştir.",
  "ders": {
   "id": "siralama-ders",
   "soru": "N tam sayı giriliyor. Diziyi büyükten küçüğe sıralayan programı karşılaştırma ve yer değiştirme ile yazınız. Ör. 3 1 4 2 → 4 3 2 1.",
   "girdi": "Klavyeden N (1–100) ve dizinin N tam sayısını okuyup büyükten küçüğe sıralı değerleri boşlukla ayırarak yazınız.",
   "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[100],N,i,j,k;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++) scanf(\"%d\",&A[i]);\n    for(i=0;i<N-1;i++){\n        for(j=i+1;j<N;j++){\n            if(A[i]<A[j]){\n                k=A[i];\n                A[i]=A[j];\n                A[j]=k;\n            }\n        }\n    }\n    for(i=0;i<N;i++) printf(\"%d \",A[i]);\n    getch();\n}",
   "testler": [
    {
     "gir": "5 34 -29 81 34 -7",
     "sonuc": "81 34 34 -7 -29"
    },
    {
     "gir": "4 -92 -12 -44 -31",
     "sonuc": "-12 -31 -44 -92"
    },
    {
     "gir": "1 -29",
     "sonuc": "-29"
    }
   ]
  },
  "sinav": [
   {
    "id": "siralama-puan-numara",
    "soru": "Bir yarışmada her yarışmacının numarası ve puanı var. En yüksek puandan en düşüğe doğru numaraları yazınız. Puanlar eşitse küçük numara önce gelir. Ör. (27,75), (13,80), (9,75) → 13 9 27.",
    "degisen": "Puanla birlikte numara taşınır ve eşit puanlar ikinci ölçüte göre sıralanır.",
    "ipucu": "İki yarışmacının yerini değiştirirken iki dizide de aynı değişikliği yapınız.",
    "girdi": "Klavyeden N (1–100), sonra N adet benzersiz pozitif numara ve tam sayı puan çiftini okuyup sıralı yarışmacı numaralarını boşlukla ayırarak yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int N,A[100],P[100],i,j,k;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++) scanf(\"%d %d\",&A[i],&P[i]);\n    for(i=0;i<N-1;i++){\n        for(j=i+1;j<N;j++){\n            if(P[i]<P[j] || (P[i]==P[j] && A[i]>A[j])){\n                k=P[i]; P[i]=P[j]; P[j]=k;\n                k=A[i]; A[i]=A[j]; A[j]=k;\n            }\n        }\n    }\n    for(i=0;i<N;i++) printf(\"%d \",A[i]);\n    getch();\n}",
    "testler": [
     {
      "gir": "4 27 75 13 80 9 75 18 90",
      "sonuc": "18 13 9 27"
     },
     {
      "gir": "3 81 11 33 11 12 11",
      "sonuc": "12 33 81"
     },
     {
      "gir": "1 48 0",
      "sonuc": "48"
     }
    ]
   },
   {
    "id": "siralama-ortanca",
    "soru": "Ölçüm cihazı tek sayıda değer gönderiyor. Diziyi sıralayıp ortadaki ölçümü bulunuz. Ayrıca bu ölçüm dizide kaç kez geçiyor? Ör. 70 12 45 45 83 → 45 2.",
    "degisen": "Sıralamanın sonucu yazılmaz, ortanca ve onun tekrar adedi çıkarılır.",
    "ipucu": "Sıralı dizide solunda ve sağında aynı sayıda kutu olan elemanı arayınız.",
    "girdi": "Klavyeden tek N (1–99) ve N tam sayı ölçümü okuyup ortanca değeri ile tekrar adedini bir boşlukla yazınız.",
    "cozum": "#include<stdio.h>\n#include<conio.h>\nint main(){\n    int A[100],N,i,j,k,ort,S=0;\n    scanf(\"%d\",&N);\n    for(i=0;i<N;i++) scanf(\"%d\",&A[i]);\n    for(i=0;i<N-1;i++){\n        for(j=i+1;j<N;j++){\n            if(A[i]>A[j]){\n                k=A[i];\n                A[i]=A[j];\n                A[j]=k;\n            }\n        }\n    }\n    ort=A[N/2];\n    for(i=0;i<N;i++)\n        if(A[i]==ort) S++;\n    printf(\"%d %d\",ort,S);\n    getch();\n}",
    "testler": [
     {
      "gir": "5 70 12 45 45 83",
      "sonuc": "45 2"
     },
     {
      "gir": "7 26 -54 -30 -11 -30 -33 -30",
      "sonuc": "-30 3"
     },
     {
      "gir": "1 17",
      "sonuc": "17 1"
     }
    ]
   }
  ]
 }
];
