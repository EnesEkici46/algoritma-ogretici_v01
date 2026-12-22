// cmini.js yeni özellik testleri. Bu dosyayı değiştirme.
const CMini = require('./cmini.js');
function kos(src, girdi = []) {
  let out = '', gi = 0;
  try {
    const it = CMini.calistir(CMini.derle(src), { adimSiniri: 300000 });
    let r = it.next();
    while (!r.done) {
      const e = r.value;
      if (e.tur === 'yaz') out += e.metin;
      if (e.tur === 'oku') { if (gi >= girdi.length) return { out, hata: { mesaj: 'GIRDI BITTI' } }; r = it.next(String(girdi[gi++])); continue; }
      r = it.next();
    }
    return { out };
  } catch (e) { return { out, hata: e }; }
}
let gecen = 0, kalan = 0;
const H = '#include <stdio.h>\n#include <math.h>\n#include <string.h>\n#include <stdlib.h>\n#include <ctype.h>\n';
function t(ad, src, girdi, bekle) {
  const r = kos(H + src, girdi);
  const ok = !r.hata && r.out === bekle;
  if (ok) gecen++; else { kalan++; console.log('KALDI:', ad, '\n  beklenen:', JSON.stringify(bekle), '\n  gelen   :', JSON.stringify(r.out), r.hata ? '\n  hata    : ' + (r.hata.satir || '') + ' ' + (r.hata.mesaj || r.hata.message) : ''); }
}
// hata beklenen test: mesaj regex'e uymalı, istenirse satır numarası da (başlıksız kaynak)
function h(ad, src, re, satir, girdi) {
  const r = kos(src, girdi || []);
  const m = r.hata && (r.hata.mesaj || r.hata.message);
  const ok = m && re.test(m) && (satir == null || r.hata.satir === satir);
  if (ok) gecen++; else { kalan++; console.log('KALDI (hata):', ad, '\n  beklenen mesaj:', String(re), satir != null ? 'satır ' + satir : '', '\n  gelen:', r.hata ? (r.hata.satir + ' | ' + m) : 'hata yok, çıktı: ' + JSON.stringify(r.out)); }
}
function uy(ad, src, re, satir) {
  let a; try { a = CMini.derle(src).uyarilar; } catch (e) { a = null; }
  const ok = Array.isArray(a) && a.some(u => re.test(u.mesaj) && (satir == null || u.satir === satir));
  if (ok) gecen++; else { kalan++; console.log('KALDI (uyarı):', ad, '\n  gelen:', JSON.stringify(a)); }
}

// ---- yazdırma biçimleri ----
t('metin içinde yıldız', 'int main(){int i;for(i=0;i<3;i++)printf("*");printf(" %d",2*3);return 0;}', [], '*** 6');
t('%o sekizlik', 'int main(){printf("%o %o",8,64);return 0;}', [], '10 100');
t('printf rastgele biçimler', 'int main(){printf("[%5s][%-5s][%.2s][%+d][%i]","ab","ab","abcdef",5,7);return 0;}', [], '[   ab][ab   ][ab][+5][7]');
t('%g', 'int main(){printf("%g %g %g %g",0.0001,100000.0,1234567.0,0.5);return 0;}', [], '0.0001 100000 1.23457e+06 0.5');
t('yuvarlama gerçek C gibi', 'int main(){printf("%.1f %.2f %.0f %.0f %.0f %.1f %.3f",2.25,2.675,0.5,1.5,2.5,0.05,1.0005);return 0;}', [], '2.2 2.67 0 2 2 0.1 1.000');
t('kaçış dizileri', 'int main(){printf("[\\t][\\\\][\\"][\\101]%c%c",72,105);return 0;}', [], '[\t][\\][\"][A]Hi');
// ---- sayı türleri ----
t('long long', 'int main(){long long x=1;int i;for(i=0;i<40;i++)x*=2;printf("%lld",x);return 0;}', [], '1099511627776');
t('long long 20!', 'int main(){long long f=1;int i;for(i=1;i<=20;i++)f=f*i;printf("%lld",f);return 0;}', [], '2432902008176640000');
t('küçük türler taşar', 'int main(){unsigned char c=255;short s=32767;char k=127;c++;s++;k++;printf("%d %d %d",c,s,k);return 0;}', [], '0 -32768 -128');
t('tür dönüşümleri', 'int main(){int a=3.99;float f=5/2;double d=1/3;double e=1.0/3;printf("%d %.1f %.1f %f %d %d",a,f,d,e,(int)-2.7,10/4*4);return 0;}', [], '3 2.0 0.0 0.333333 -2 8');
// ---- işleçler ----
t('öncelik 1', 'int main(){printf("%d",2+3*4-6/2%4);return 0;}', [], '11');
t('öncelik 2', 'int main(){printf("%d %d %d",5>3>1,!0+!5,-2*-3);return 0;}', [], '0 1 6');
t('öncelik 3', 'int main(){printf("%d %d",2<<1+1,7&3==3);return 0;}', [], '8 1');
t('artırma', 'int main(){int i=5;int j=i++ + 10;int k;k=++i*2;printf("%d %d %d %d",i,j,i,k);return 0;}', [], '7 15 7 14');
t('bileşik atama', 'int main(){int x=4;x*=2+3;printf("%d ",x);x%=7;printf("%d ",x);x<<=2;printf("%d ",x);x^=5;printf("%d",x);return 0;}', [], '20 6 24 29');
t('iç içe blok aynı ad', 'int main(){int x=1;{int x=2;printf("%d",x);}printf("%d",x);return 0;}', [], '21');
// ---- #define, const, static, typedef, enum ----
t('#define', '#define PI 3.14159\n#define KARE(x) ((x)*(x))\n#define TOPLA(a,b) a+b\n#define MAX 4\nint main(){int d[MAX];d[0]=1;printf("%.2f %d %d %d",PI*2*2,KARE(1+2),TOPLA(1,2)*3,MAX);return 0;}', [], '12.57 9 7 4');
t('#define metin', '#define MESAJ "Merhaba"\nint main(){printf(MESAJ);return 0;}', [], 'Merhaba');
t('const', 'int main(){const int N=5;printf("%d",N*2);return 0;}', [], '10');
t('static yerel', 'int say(){static int n=0;n++;return n;}\nint main(){say();say();printf("%d",say());return 0;}', [], '3');
t('typedef ve enum', 'typedef int sayi;typedef float kesir;enum renk{KIRMIZI,YESIL=5,MAVI};typedef enum{PZT,SAL} Gun;\nint main(){sayi a=MAVI;kesir k=1.5;Gun g=SAL;enum renk r=YESIL;printf("%d %.1f %d %d",a,k,g,r);return 0;}', [], '6 1.5 1 5');
// ---- kütüphane ----
t('ctype', 'int main(){printf("%c %c %d %d %d %d %d",toupper(\'a\'),tolower(\'B\'),isdigit(\'5\')!=0,isalpha(\'5\')!=0,isspace(\' \')!=0,isupper(\'a\')!=0,isalnum(\'_\')!=0);return 0;}', [], 'A b 1 0 1 0 0');
t('atoi atof abs', 'int main(){printf("%d %d %d %.1f %d %d",atoi("123")+1,atoi("-42"),atoi("12abc"),atof("3.5")*2,abs(-4),labs(-5));return 0;}', [], '124 -42 12 7.0 4 5');
t('math', 'int main(){printf("%.2f %.2f %.2f %.1f %.1f %.1f %.2f",sin(0),cos(0),exp(1),fmod(7.5,2),round(2.5),trunc(-2.7),atan(1)*4);return 0;}', [], '0.00 1.00 2.72 1.5 3.0 -2.0 3.14');
t('fgets', 'int main(){char s[30];fgets(s,30,stdin);printf("[%s]",s);return 0;}', ['ali veli'], '[ali veli\n]');
t('fgets sınır', 'int main(){char s[4];fgets(s,4,stdin);printf("[%s]",s);return 0;}', ['ali veli'], '[ali]');
t('gets', 'int main(){char s[30];gets(s);printf("[%s]",s);return 0;}', ['ali veli'], '[ali veli]');
t('getchar', 'int main(){int c=getchar();int d=getchar();printf("%c%c",c,d);return 0;}', ['ab'], 'ab');
t('scanf %c', 'int main(){float f;double d;char c;scanf("%f %lf %c",&f,&d,&c);printf("%.1f %.1f %c",f,d,c);return 0;}', ['1.5 2.5 z'], '1.5 2.5 z');
t('scanf %d %c', 'int main(){int n;char c;scanf("%d %c",&n,&c);printf("%d %c",n,c);return 0;}', ['5 x'], '5 x');
t('clrscr system', 'int main(){clrscr();system("pause");printf("ok");return 0;}', [], 'ok');
t('strncpy strncmp', 'int main(){char d[10]="";strncpy(d,"hello",3);d[3]=0;printf("%s %d",d,strncmp("abcd","abxx",2)==0);return 0;}', [], 'hel 1');
// ---- diziler ve metinler ----
t('kısmi dizi ilk değer', 'int main(){int a[5]={1,2};int b[]={1,2,3,4};printf("%d %d %d %d",a[1],a[2],a[4],sizeof(b)/sizeof(b[0]));return 0;}', [], '2 0 0 4');
t('metin dizisi dizisi', 'int main(){char n[3][10]={"ali","veli","ayse"};printf("%s %c",n[1],n[2][0]);return 0;}', [], 'veli a');
t('metni değiştir', 'int main(){char s[]="merhaba";s[0]=\'M\';printf("%s",s);return 0;}', [], 'Merhaba');
// ---- özyineleme ----
t('özyineleme', 'int topla(int n){return n==0?0:n+topla(n-1);}\nint fib(int n){if(n<2)return n;return fib(n-1)+fib(n-2);}\nint main(){printf("%d %d",topla(1000),fib(20));return 0;}', [], '500500 6765');
h('sonsuz özyineleme', 'int f(int n){return f(n+1);}\nint main(){f(1);return 0;}', /yineleme|derin/i, null);
// ---- hiç bilmeyen için anlaşılır hatalar ----
h('noktalı virgül unutuldu', 'int main(){\n  int a = 1\n  printf("x");\n  return 0;\n}', /noktalı virgül/i, 2);
h('parantez unutuldu', 'int main(){\n  printf("x";\n  return 0;\n}', /parantez/i, 2);
h('süslü parantez unutuldu', 'int main(){\n  int a=1;\n  printf("x");\n', /süslü parantez/i, null);
h('tanımsız değişken', 'int main(){\n  printf("%d",y);\n  return 0;\n}', /y.*(tanımla|yok)|önce/i, 2);
h('metni sayıya atama', 'int main(){int a="merhaba";return 0;}', /metin/i, 1);
h('const değiştirme', 'int main(){const int N=5;N=6;return 0;}', /const|değiştirilemez/i, 1);
h('değer verilmemiş yerel', 'int main(){int x;printf("%d",x);return 0;}', /değer/i, 1);
h('sıfıra bölme', 'int main(){int a=0;printf("%d",5/a);return 0;}', /sıfır/i, 1);
// ---- uyarılar (çalışmayı durdurmaz) ----
uy('if içinde =', 'int main(){int a=1;if(a=2)printf("x");return 0;}', /==/, 1);
uy('if sonrası ;', 'int main(){int a=1;if(a>1);printf("x");return 0;}', /;/, 1);
{ let a; try { a = CMini.derle('int main(){return 0;}').uyarilar; } catch (e) {} if (Array.isArray(a) && a.length === 0) gecen++; else { kalan++; console.log('KALDI: uyarilar boş dizi olmalı'); } }

console.log(`GECEN ${gecen} / KALAN ${kalan}`);
process.exit(kalan ? 1 : 0);
