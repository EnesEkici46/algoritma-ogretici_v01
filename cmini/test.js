// cmini.js testleri. Beklenen çıktılar elle hesaplandı. Bu dosyayı değiştirme.
const CMini = require('./cmini.js');
function kos(src, girdi = []) {
  let out = '', gi = 0, olaylar = [];
  try {
    const it = CMini.calistir(CMini.derle(src), { adimSiniri: 200000 });
    let r = it.next();
    while (!r.done) {
      const e = r.value; olaylar.push(e);
      if (e.tur === 'yaz') out += e.metin;
      if (e.tur === 'oku') { if (gi >= girdi.length) throw new Error('test girdisi bitti'); r = it.next(girdi[gi++]); continue; }
      r = it.next();
    }
    return { out, olaylar, son: r.value };
  } catch (e) { return { out, olaylar, hata: e }; }
}
let gecen = 0, kalan = 0;
function t(ad, src, girdi, bekle) {
  const r = kos(src, girdi);
  let ok;
  if (typeof bekle === 'function') ok = bekle(r);
  else ok = !r.hata && r.out === bekle;
  if (ok) gecen++; else { kalan++; console.log('KALDI:', ad, '\n  beklenen:', JSON.stringify(typeof bekle === 'function' ? '(fonksiyon)' : bekle), '\n  gelen   :', JSON.stringify(r.out), r.hata ? '\n  hata    : ' + (r.hata.satir || '') + ' ' + (r.hata.mesaj || r.hata.message) : ''); }
}

t('2015 S.2 while', `#include <stdio.h>
#include <conio.h>
int x=10, n=1;
main() { while( n<=12) { if(x<=n) printf("x=%d \\t n=%d\\n",x,n);
  n=n+2;
  x=x-3;
 }
 getch();
}`, [], 'x=4 \t n=5\nx=1 \t n=7\nx=-2 \t n=9\nx=-5 \t n=11\n');

t('2013 S.3 while', `#include <stdio.h>
int x=4, n=9;
main() { while(x<=10) { n=n-2;
  if(x>=5) { printf("n=%d\\n",n); }
  x=x+2;
 }
}`, [], 'n=5\nn=3\nn=1\n');

t('en buyuk scanf', `#include <stdio.h>
int i,sayi,enbuyuk;
main () { scanf("%d",&sayi);
  enbuyuk=sayi;
  for(i=1; i<=4; i++) { scanf("%d",&sayi);
    if(enbuyuk<sayi) { enbuyuk=sayi; }
  }
  printf("enbuyuk=%d",enbuyuk);
}`, ['7 -2 15', '0 9'], 'enbuyuk=15');

const parcali = `int x, f;
int main() {
  scanf("%d", &x);
  if (x > 2) f = x*x + x + 11;
  else if (x < -5) f = x + 7;
  else f = x;
  printf("f(x)=%d", f);
  return 0;
}`;
t('parcali 4', parcali, ['4'], 'f(x)=31');
t('parcali -8', parcali, ['-8'], 'f(x)=-1');
t('parcali 0', parcali, ['0'], 'f(x)=0');

t('sigma float', `#include <stdio.h>
int n; float top = 0;
main() {
  for (n = 1; n <= 5; n++)
    top = top + n * 1.0 / (n*n - 2);
  printf("top=%f", top);
}`, [], 'top=0.931677');

t('bolme ve tip', `int main(){ printf("%d %f %.2f %d\\n", 7/2, 7/2.0, 10.0/3, (int)3.9); printf("%d %d\\n", -7/2, -7%2); return 0; }`, [], '3 3.500000 3.33 3\n-3 -1\n');

t('ozyineleme', `int fakt(int n){ if(n<=1) return 1; return n*fakt(n-1); }
int fib(int n){ return n<2 ? n : fib(n-1)+fib(n-2); }
int main(){ printf("%d %d\\n", fakt(5), fib(10)); return 0; }`, [], '120 55\n');

t('dizi kabarcik', `void sirala(int a[], int n){ int i,j,g; for(i=0;i<n-1;i++) for(j=0;j<n-1-i;j++) if(a[j]>a[j+1]){ g=a[j]; a[j]=a[j+1]; a[j+1]=g; } }
int main(){ int a[5]={5,3,8,1,4}; int i; sirala(a,5); for(i=0;i<5;i++) printf("%d ",a[i]); printf("\\n"); return 0; }`, [], '1 3 4 5 8 \n');

t('switch dusme', `int main(){ int i; for(i=1;i<=3;i++){ switch(i){ case 1: printf("bir "); case 2: printf("iki "); break; default: printf("diger "); } } return 0; }`, [], 'bir iki iki diger ');

t('do-while continue break', `int main(){ int i=0,t=0; do{ i++; if(i%2==0) continue; if(i>7) break; t+=i; }while(i<10); printf("%d %d",i,t); return 0; }`, [], '9 16');

t('metin scanf strlen', `#include <string.h>
int main(){ char ad[20]; scanf("%s",ad); printf("Merhaba %s, %d harf\\n",ad,strlen(ad)); return 0; }`, ['Ali'], 'Merhaba Ali, 3 harf\n');

t('2B dizi', `int main(){ int m[2][3]={{1,2,3},{4,5,6}}; int i,j,s=0; for(i=0;i<2;i++) for(j=0;j<3;j++) s+=m[i][j]; printf("%d",s); return 0; }`, [], '21');

t('printf bicim', `int main(){ printf("[%5d][%-4d][%05.1f][%c][%%]\\n",42,7,3.14159,'A'); return 0; }`, [], '[   42][7   ][003.1][A][%]\n');

t('kisa devre ternary artirma', `int main(){ int a=5,b=0,c,d; if(b!=0 && a/b>1) printf("x"); else printf("guvenli "); a+=3; a*=2; c=a++; d=++a; printf("%d %d %d %d", a>10?a:-a, c, d, a); return 0; }`, [], 'guvenli 18 16 18 18');

t('math', `#include <math.h>
int main(){ printf("%.2f %.0f %.3f %d", sqrt(2), pow(2,10), fabs(-1.5), abs(-4)); return 0; }`, [], '1.41 1024 1.500 4');

t('char aritmetik', `int main(){ char c='A'; c=c+2; printf("%c %d\\n",c,c); return 0; }`, [], 'C 67\n');
t('float duyarlik', `int main(){ float f=0.1; printf("%.10f", f); return 0; }`, [], '0.1000000015');
t('int tasma', `int main(){ int x=2147483647; x=x+1; printf("%d",x); return 0; }`, [], '-2147483648');

t('prototip ve iki satir girdi', `int kare(int);
int main(){ int a,b; scanf("%d",&a); scanf("%d",&b); printf("%d", kare(a)+kare(b)); return 0; }
int kare(int x){ return x*x; }`, ['3', '4'], '25');

t('2009 akis kodu global D', `#include <stdio.h>
#include <conio.h>
int A,B,C,D;
main() {
 printf("3 tamsayi giriniz");
 scanf("%d%d%d",&A,&B,&C);
 if (A>0 && B<0 && C<0)
  D=A*B*C;
 if (A==0 || B==0 || C==0)
  D=A+B+C;
 printf("sonuc= %d",D);
 getch();
}`, ['1 2 3'], '3 tamsayi girinizsonuc= 0');

t('define ve for icinde int', `#define N 4
int main(){ int t=0; for(int i=1;i<=N;i++) t+=i; printf("%d",t); return 0; }`, [], '10');

t('baslatilmamis yerel', `int main(){
  int t;
  t = t + 1;
  return 0;
}`, [], r => r.hata && r.hata.satir === 3 && /değer verilmeden/.test(r.hata.mesaj));

t('noktali virgul eksik', `int main(){
  int x = 5
  printf("%d", x);
}`, [], r => r.hata && (r.hata.satir === 2 || r.hata.satir === 3) && /;/.test(r.hata.mesaj) && r.hata instanceof CMini.CMiniHata);

t('sonsuz dongu', `int main(){ while(1){ } return 0; }`, [], r => r.hata && /sonsuz/i.test(r.hata.mesaj));
t('sifira bolme', `int main(){ int a=0; printf("%d", 5/a); return 0; }`, [], r => r.hata && /Sıfıra bölme/.test(r.hata.mesaj));
t('dizi siniri', `int main(){ int a[3]; a[3]=1; return 0; }`, [], r => r.hata && /Dizi sınırı/.test(r.hata.mesaj));

t('satir olayi ve degiskenler', `int g = 7;
int main() {
  int x = 5;
  x = x + 1;
  printf("%d", x);
  return 0;
}`, [], r => !r.hata && r.out === '6' && r.olaylar.some(e => e.tur === 'satir' && e.satir === 4 && e.degiskenler.x === 5 && e.degiskenler.g === 7));

t('char dizisi degisken goruntusu', `int main(){ char s[10]; s[0]='h'; s[1]='i'; s[2]='\\0'; printf("%s",s); return 0; }`, [], r => !r.hata && r.out === 'hi' && r.olaylar.some(e => e.tur === 'satir' && e.degiskenler.s === 'hi'));

console.log(`\n${gecen} geçti, ${kalan} kaldı`);
process.exit(kalan ? 1 : 0);
