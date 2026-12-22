// cmini.js işaretçi ve struct testleri. Bu dosyayı değiştirme.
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
const H = '#include <stdio.h>\n#include <string.h>\n#include <stdlib.h>\n';
function t(ad, src, girdi, bekle) {
  const r = kos(H + src, girdi);
  const ok = !r.hata && r.out === bekle;
  if (ok) gecen++; else { kalan++; console.log('KALDI:', ad, '\n  beklenen:', JSON.stringify(bekle), '\n  gelen   :', JSON.stringify(r.out), r.hata ? '\n  hata    : ' + (r.hata.satir || '') + ' ' + (r.hata.mesaj || r.hata.message) : ''); }
}
function h(ad, src, re) {
  const r = kos(H + src, []);
  const m = r.hata && (r.hata.mesaj || r.hata.message);
  if (m && re.test(m)) gecen++; else { kalan++; console.log('KALDI (hata):', ad, '\n  beklenen mesaj:', String(re), '\n  gelen:', r.hata ? m : 'hata yok, çıktı: ' + JSON.stringify(r.out)); }
}
const NK = 'struct nokta{int x;int y;};\n';
const OG = 'typedef struct{char ad[20];int puan;}Ogr;\n';

// ---- işaretçi temelleri ----
t('adresten değiştir', 'int main(){int a=5;int *p=&a;*p=9;printf("%d %d",a,*p);return 0;}', [], '9 9');
t('takas', 'void takas(int *a,int *b){int t=*a;*a=*b;*b=t;}\nint main(){int x=1,y=2;takas(&x,&y);printf("%d %d",x,y);return 0;}', [], '2 1');
t('dizi ve işaretçi', 'int main(){int a[3]={1,2,3};int *p=a;printf("%d %d %d",*(p+1),p[2],*p);return 0;}', [], '2 3 1');
t('işaretçiyle dolaş', 'int main(){int a[4]={10,20,30,40};int *p;int s=0;for(p=a;p<a+4;p++)s+=*p;printf("%d",s);return 0;}', [], '100');
t('*p++ ve (*p)++', 'int main(){int a[3]={1,2,3};int *p=a;int x=*p++;int y=*p;int v=5;int *q=&v;(*q)++;printf("%d %d %d",x,y,v);return 0;}', [], '1 2 6');
t('fark ve karşılaştırma', 'int main(){int a[5]={0};int *p=&a[1],*q=&a[4];printf("%d %d %d",q-p,p<q,p==&a[1]);return 0;}', [], '3 1 1');
t('NULL', 'int main(){int *p=NULL;printf("%d %d",p==NULL,!p);return 0;}', [], '1 1');
t('çift işaretçi', 'int main(){int a=1;int *p=&a;int **pp=&p;**pp=7;printf("%d",a);return 0;}', [], '7');
t('dizi parametresi işaretçi', 'void dbl(int *a,int n){int i;for(i=0;i<n;i++)a[i]*=2;}\nint main(){int b[3]={1,2,3};dbl(b,3);printf("%d %d %d",b[0],b[1],b[2]);return 0;}', [], '2 4 6');
t('işaretçi döndüren', 'int *enb(int *a,int n){int *m=a;int i;for(i=1;i<n;i++)if(a[i]>*m)m=&a[i];return m;}\nint main(){int a[4]={3,9,2,7};printf("%d",*enb(a,4));return 0;}', [], '9');
t('char* metin', 'int main(){char *s="merhaba";printf("%s %c %d %s",s,s[1],strlen(s),s+3);return 0;}', [], 'merhaba e 7 haba');
t('metinde işaretçiyle say', 'int main(){char s[]="abc";char *p=s;int n=0;while(*p!=\'\\0\'){n++;p++;}printf("%d",n);return 0;}', [], '3');
t('*s++ doğruluk', 'int say(char *s){int n=0;while(*s++)n++;return n;}\nint main(){printf("%d",say("hello"));return 0;}', [], '5');
t('const char* parametre', 'void yaz(const char *s){printf("%s",s);}\nint main(){yaz("hi");return 0;}', [], 'hi');
t('metin işaretçi dizisi', 'int main(){char *n[3]={"ali","veli","ayse"};printf("%s %c",n[1],n[2][0]);return 0;}', [], 'veli a');
t('scanf işaretçiyle', 'int main(){int a;int *p=&a;scanf("%d",p);printf("%d",a);return 0;}', ['8'], '8');
t('sizeof işaretçi', 'int main(){printf("%d",sizeof(int*));return 0;}', [], '8');
// ---- malloc / free ----
t('malloc', 'int main(){int *p=(int*)malloc(3*sizeof(int));p[0]=4;p[1]=5;p[2]=6;printf("%d",p[0]+p[1]+p[2]);free(p);return 0;}', [], '15');
t('calloc sıfırlar', 'int main(){int *q=(int*)calloc(2,sizeof(int));printf("%d%d",q[0],q[1]);free(q);return 0;}', [], '00');
t('malloc ile n sayı', 'int main(){int n,i,s=0;scanf("%d",&n);int *a=(int*)malloc(n*sizeof(int));for(i=0;i<n;i++){a[i]=i+1;s+=a[i];}printf("%d",s);free(a);return 0;}', ['5'], '15');
// ---- struct ----
t('struct temel', NK + 'int main(){struct nokta p;p.x=3;p.y=4;printf("%d",p.x*p.y);return 0;}', [], '12');
t('struct ilk değer', NK + 'int main(){struct nokta p={5,6};printf("%d %d",p.x,p.y);return 0;}', [], '5 6');
t('struct işaretçi ->', NK + 'int main(){struct nokta p={1,2};struct nokta *q=&p;q->x=10;(*q).y=20;printf("%d %d",p.x,p.y);return 0;}', [], '10 20');
t('struct kopyalanır', NK + 'int main(){struct nokta a={1,2};struct nokta b=a;b.x=9;struct nokta c;c=a;c.y=8;printf("%d %d %d %d",a.x,b.x,a.y,c.y);return 0;}', [], '1 9 2 8');
t('struct değerle / işaretçiyle', NK + 'void f(struct nokta p){p.x=99;}\nvoid g(struct nokta *p){p->x=99;}\nint main(){struct nokta a={1,2};f(a);printf("%d ",a.x);g(&a);printf("%d",a.x);return 0;}', [], '1 99');
t('struct döndür', NK + 'struct nokta yap(int x,int y){struct nokta r;r.x=x;r.y=y;return r;}\nint main(){struct nokta p=yap(3,4);printf("%d",p.x+p.y);return 0;}', [], '7');
t('typedef struct dizisi', OG + 'int main(){Ogr o[3];int i,en=0;strcpy(o[0].ad,"Ali");o[0].puan=70;strcpy(o[1].ad,"Veli");o[1].puan=90;strcpy(o[2].ad,"Ayse");o[2].puan=50;for(i=1;i<3;i++)if(o[i].puan>o[en].puan)en=i;printf("%s %d",o[en].ad,o[en].puan);return 0;}', [], 'Veli 90');
t('struct dizisi ilk değer', OG + 'int main(){Ogr o[2]={{"Ali",70},{"Veli",90}};printf("%s %d",o[1].ad,o[0].puan);return 0;}', [], 'Veli 70');
t('scanf alanlara', OG + 'int main(){Ogr o;scanf("%s %d",o.ad,&o.puan);printf("%s %d",o.ad,o.puan+1);return 0;}', ['Ali 69'], 'Ali 70');
t('iç içe struct', 'struct a{int x;};struct b{struct a in;int y;};\nint main(){struct b v;v.in.x=4;v.y=5;printf("%d",v.in.x+v.y);return 0;}', [], '9');
t('struct sıralama', OG + 'int main(){Ogr o[3]={{"Ali",70},{"Veli",90},{"Ayse",50}};int i,j;for(i=0;i<2;i++)for(j=0;j<2-i;j++)if(o[j].puan>o[j+1].puan){Ogr t=o[j];o[j]=o[j+1];o[j+1]=t;}for(i=0;i<3;i++)printf("%s ",o[i].ad);return 0;}', [], 'Ayse Ali Veli ');
t('sizeof struct', 'struct n{int x;int y;};struct c{char c;int i;};struct m{char a[20];int p;};\nint main(){printf("%d %d %d",sizeof(struct n),sizeof(struct c),sizeof(struct m));return 0;}', [], '8 8 24');
t('bağlı liste', 'struct dugum{int deger;struct dugum *sonraki;};\nint main(){struct dugum *bas=NULL;int i;for(i=1;i<=3;i++){struct dugum *y=(struct dugum*)malloc(sizeof(struct dugum));y->deger=i*10;y->sonraki=bas;bas=y;}struct dugum *p;int s=0;for(p=bas;p!=NULL;p=p->sonraki){printf("%d ",p->deger);s+=p->deger;}printf("= %d",s);return 0;}', [], '30 20 10 = 60');
t('struct char* üye', 'struct kisi{char *ad;int yas;};\nint main(){struct kisi k={"Ali",20};printf("%s %d",k.ad,k.yas);return 0;}', [], 'Ali 20');
t('struct dizisinde işaretçi', NK + 'int main(){struct nokta a[2]={{1,2},{3,4}};struct nokta *p=a;p++;printf("%d %d",p->y,(p-1)->x);return 0;}', [], '4 1');
// ---- anlaşılır hatalar ----
h('NULL erişimi', 'int main(){int *p=NULL;printf("%d",*p);return 0;}', /NULL|boş/i);
h('adres verilmemiş işaretçi', 'int main(){int *p;*p=3;return 0;}', /adres/i);
h('dizi dışı', 'int main(){int a[3]={1,2,3};int *p=a;printf("%d",*(p+5));return 0;}', /dizi|sınır|dışı/i);
h('free sonrası', 'int main(){int *p=(int*)malloc(4);p[0]=1;free(p);printf("%d",p[0]);return 0;}', /free|serbest/i);
h('olmayan alan', NK + 'int main(){struct nokta p;p.z=1;return 0;}', /alan/i);
h('nokta yerine ok', NK + 'int main(){struct nokta p={1,2};struct nokta *q=&p;printf("%d",q.x);return 0;}', /->/);
h('union yok', 'union u{int a;float b;};\nint main(){return 0;}', /union/i);

console.log(`GECEN ${gecen} / KALAN ${kalan}`);
process.exit(kalan ? 1 : 0);
