// Çevirici: işaretçi ve struct içeren programlar için gidiş-dönüş testleri.
const CMini = require('./cmini.js');
const A = require('./akiscevir.js');
function kos(src, girdi = []) {
  let out = '', gi = 0;
  const it = CMini.calistir(CMini.derle(src), { adimSiniri: 200000 });
  let r = it.next();
  while (!r.done) {
    const e = r.value;
    if (e.tur === 'yaz') out += e.metin;
    if (e.tur === 'oku') { r = it.next(String(girdi[gi++])); continue; }
    r = it.next();
  }
  return out;
}
const norm = s => s.replace(/[^\p{L}\p{N}.\-]+/gu, ' ').trim();
const H = '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n';
const P = [
  ['işaretçi ve yapı', H + 'struct nokta{int x;int y;};\nvoid takas(int *a,int *b){int t=*a;*a=*b;*b=t;}\nint main(){int a=1,b=2;int *p=&a;struct nokta n={3,4};struct nokta *q=&n;takas(&a,&b);*p=5;q->x=q->y+1;n.y=a*2;if(*p>b&&q->x<10)printf("%d %d %d %d",*p,q->x,n.y,b);return 0;}', [[]]],
  ['bağlı liste', H + 'struct dugum{int deger;struct dugum *sonraki;};\nint main(){struct dugum *bas=NULL;struct dugum *y;struct dugum *p;int i,s=0;for(i=1;i<=3;i++){y=(struct dugum*)malloc(sizeof(struct dugum));y->deger=i*10;y->sonraki=bas;bas=y;}for(p=bas;p!=NULL;p=p->sonraki){s+=p->deger;}printf("%d",s);return 0;}', [[]]],
  ['struct okuma', H + 'typedef struct{int puan;float ort;}Ogr;\nint main(){Ogr o;scanf("%d",&o.puan);o.ort=o.puan/2.0;if(o.puan>=50)printf("%d %.2f",o.puan,o.ort);else printf("kaldi");return 0;}', [[80], [20]]],
  ['dizi işaretçisi', H + 'int main(){int a[4]={10,20,30,40};int *p=a;int s=0;int i;for(i=0;i<4;i++){s+=*(p+i);}printf("%d",s);return 0;}', [[]]],
];
let gecen = 0, kalan = 0;
for (const [ad, src, girdiler] of P) {
  try {
    const r = A.koddanDiyagram(src, CMini);
    const k = A.diyagramdanKod(r.D).kod;
    let hata = null;
    for (const g of girdiler) {
      const o1 = norm(kos(src, g)), o2 = norm(kos(k, g));
      if (o1 !== o2) { hata = `girdi ${JSON.stringify(g)}\n asıl : ${o1}\n yeni : ${o2}\n${k}`; break; }
    }
    if (hata) { kalan++; console.log('KALDI:', ad, '\n', hata); } else gecen++;
  } catch (e) { kalan++; console.log('KALDI:', ad, '\n istisna:', e.stack.split('\n').slice(0, 3).join(' | ')); }
}
console.log(`GECEN ${gecen} / KALAN ${kalan}`);
process.exit(kalan ? 1 : 0);
