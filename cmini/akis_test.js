// akiscevir.js testleri. Bu dosyayı değiştirme.
const CMini = require('./cmini.js');
const A = require('./akiscevir.js');
const boyut = d => { const L = (d.metin || '').length * 7.4; if (d.tip === 'birles') return { w: 16, h: 16 }; return d.tip === 'karar' ? { w: Math.max(150, L + 70), h: 80 } : d.tip === 'bas' ? { w: Math.max(110, L + 40), h: 40 } : { w: Math.max(130, L + 40), h: 46 } };

function kos(src, girdi = []) {
  let out = '', gi = 0;
  const it = CMini.calistir(CMini.derle(src), { adimSiniri: 200000 });
  let r = it.next();
  while (!r.done) {
    const e = r.value;
    if (e.tur === 'yaz') out += e.metin;
    if (e.tur === 'oku') { if (gi >= girdi.length) throw new Error('test girdisi bitti'); r = it.next(girdi[gi++]); continue; }
    r = it.next();
  }
  return out;
}
// çıktıyı karşılaştırılabilir hale getir: harf/rakam dışı her şey ayırıcı, sayılar 2 basamağa yuvarlanır
const norm = s => s.replace(/[^\p{L}\p{N}.\-]+/gu, ' ').trim().split(' ').filter(Boolean).map(x => /^-?\d+(\.\d+)?$/.test(x) ? String(Math.round(parseFloat(x) * 100) / 100) : x).join(' ');

let gecen = 0, kalan = 0;
function t(ad, f) {
  try { const m = f(); if (m === true) gecen++; else { kalan++; console.log('KALDI:', ad, '\n  ', m); } }
  catch (e) { kalan++; console.log('KALDI:', ad, '\n   istisna:', e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e); }
}

function yerlesimDenetle(D) {
  const m = [], bul = i => D.dug.find(d => d.id === i);
  const idler = [...D.dug.map(d => d.id), ...D.ok.map(o => o.id)];
  if (new Set(idler).size !== idler.length) m.push('id tekrar ediyor');
  const bas = D.dug.filter(d => d.tip === 'bas' && /BAŞLA/.test(d.metin)), son = D.dug.filter(d => d.tip === 'bas' && /SON/.test(d.metin));
  if (bas.length !== 1) m.push('BAŞLA sayısı ' + bas.length);
  if (son.length !== 1) m.push('SON sayısı ' + son.length);
  if (bas[0] && (bas[0].x !== 300 || bas[0].y !== 40)) m.push('BAŞLA 300,40 değil');
  const ymin = Math.min(...D.dug.map(d => d.y)), ymax = Math.max(...D.dug.map(d => d.y));
  if (bas[0] && bas[0].y !== ymin) m.push('BAŞLA en üstte değil');
  if (son[0] && son[0].y !== ymax) m.push('SON en altta değil');
  D.dug.forEach(d => { if (d.x % 10 || d.y % 10) m.push(`10'un katı değil: ${d.metin}`) });
  for (let i = 0; i < D.dug.length; i++) for (let j = i + 1; j < D.dug.length; j++) {
    const a = D.dug[i], b = D.dug[j], ba = boyut(a), bb = boyut(b);
    if (Math.abs(a.x - b.x) < (ba.w + bb.w) / 2 + 20 && Math.abs(a.y - b.y) < (ba.h + bb.h) / 2 + 20) m.push(`çakışma: "${a.metin}" / "${b.metin}"`);
  }
  D.dug.forEach(d => {
    const cik = D.ok.filter(o => o.a === d.id), gir = D.ok.filter(o => o.b === d.id);
    if (d.tip === 'karar') { const e = cik.map(o => o.et).sort().join(','); if (e !== 'EVET,HAYIR') m.push(`karar okları ${e}: ${d.metin}`) }
    if (!(d.tip === 'bas' && /BAŞLA/.test(d.metin)) && !gir.length) m.push('ok girmiyor: ' + d.metin);
    if (!(d.tip === 'bas' && /SON/.test(d.metin)) && !cik.length) m.push('ok çıkmıyor: ' + d.metin);
  });
  D.ok.forEach(o => {
    const a = bul(o.a), b = bul(o.b); if (!a || !b) { m.push('kopuk ok ' + o.id); return }
    if (!'tblr'.includes(o.ap) || !'tblr'.includes(o.bp)) m.push('port hatalı');
    if (b.y > a.y && o.kanal == null && o.ap === 'b' && o.bp === 't') {
      const bosluk = (b.y - boyut(b).h / 2) - (a.y + boyut(a).h / 2);
      if (bosluk < 40) m.push(`dikey boşluk ${bosluk}: "${a.metin}" -> "${b.metin}"`);
    }
    if (b.y < a.y && o.kanal == null) m.push(`yukarı giden kanalsız ok: "${a.metin}" -> "${b.metin}"`);
    if (o.kanal != null) {
      const sol = o.ap === 'l';
      const ya = Math.min(a.y, b.y), yb = Math.max(a.y, b.y);
      D.dug.forEach(d => { if (d.y < ya || d.y > yb) return; const w = boyut(d).w / 2;
        if (sol ? d.x - w < o.kanal + 10 : d.x + w > o.kanal - 10) m.push(`kanal "${d.metin}" kutusunu kesiyor (${a.metin} -> ${b.metin})`) });
    }
  });
  return m;
}

// ---------- (a) gidiş-dönüş: C -> diyagram -> C ----------
const PROG = [
  ['iki sayının büyüğü', `#include <stdio.h>
int main(){ int a,b; scanf("%d %d",&a,&b); if(a>b) printf("Buyuk: %d\\n",a); else printf("Buyuk: %d\\n",b); return 0; }`, [[3, 8], [9, 2]]],
  ['2015 while izleme (global)', `#include <stdio.h>
#include <conio.h>
int x=10, n=1;
main() { while( n<=12) { if(x<=n) printf("x=%d \\t n=%d\\n",x,n);
  n=n+2; x--; }
getch(); }`, [[]]],
  ['faktöriyel for', `#include <stdio.h>
int main(){ int n,i; long f=1; scanf("%d",&n); for(i=1;i<=n;i++) f=f*i; printf("%d! = %ld\\n",n,f); return 0; }`, [[5], [0], [7]]],
  ['iç içe for çarpım', `#include <stdio.h>
int main(){ int i,j; for(i=1;i<=3;i++){ for(j=1;j<=3;j++) printf("%d ",i*j); printf("\\n"); } return 0; }`, [[]]],
  ['do-while 0 gelene kadar topla', `#include <stdio.h>
int main(){ int s=0,x; do { scanf("%d",&x); s+=x; } while(x!=0); printf("Toplam=%d\\n",s); return 0; }`, [[4, 5, 6, 0], [0]]],
  ['harf notu else-if zinciri', `#include <stdio.h>
int main(){ int p; scanf("%d",&p);
 if(p>=85) printf("AA\\n"); else if(p>=70) printf("BB\\n"); else if(p>=50) printf("CC\\n"); else printf("FF\\n");
 printf("bitti\\n"); return 0; }`, [[90], [75], [50], [10]]],
  ['switch break', `#include <stdio.h>
int main(){ int g; scanf("%d",&g);
 switch(g){ case 1: printf("Pazartesi\\n"); break; case 2: case 3: printf("Hafta ici\\n"); break; default: printf("Diger\\n"); }
 return 0; }`, [[1], [2], [3], [9]]],
  ['break ve continue', `#include <stdio.h>
int main(){ int i=0,s=0; while(i<20){ i++; if(i%3==0) continue; if(i>10) break; s=s+i; } printf("%d %d\\n",i,s); return 0; }`, [[]]],
  ['parçalı fonksiyon float sqrt', `#include <stdio.h>
#include <math.h>
int main(){ float x,y; scanf("%f",&x);
 if(x<0) y=x*x+1; else if(x<=4) y=sqrt(x); else y=2*x-3;
 printf("f(x)=%.2f\\n",y); return 0; }`, [[-2], [4], [2.25], [10]]],
  ['dizi en büyük ve sayım', `#include <stdio.h>
int main(){ int a[10],i,n,max,say=0; scanf("%d",&n);
 for(i=0;i<n;i++) scanf("%d",&a[i]);
 max=a[0];
 for(i=1;i<n;i++) if(a[i]>max) max=a[i];
 for(i=0;i<n;i++) if(a[i]%2==0 && a[i]>0) say++;
 printf("max=%d cift=%d\\n",max,say); return 0; }`, [[5, 3, 8, -2, 6, 1]]],
  ['bölen toplamı', `#include <stdio.h>
int main(){ int n,i,t=0; scanf("%d",&n); for(i=1;i<n;i++){ if(n%i==0) t=t+i; } if(t==n) printf("%d mukemmel\\n",n); else printf("%d degil, toplam %d\\n",n,t); return 0; }`, [[28], [12]]],
  ['ortalama bölme float', `#include <stdio.h>
int main(){ int n,i,x,top=0; float ort; scanf("%d",&n); i=0; while(i<n){ scanf("%d",&x); top=top+x; i=i+1; } ort=(float)top/n; printf("ortalama %.2f\\n",ort); return 0; }`, [[3, 1, 2, 2]]],
  ['erken return', `#include <stdio.h>
int main(){ int a; scanf("%d",&a); if(a<0){ printf("negatif\\n"); return 0; } printf("kare %d\\n",a*a); return 0; }`, [[-1], [5]]],
];

PROG.forEach(([ad, src, girdiler]) => {
  let sonuc;
  t('C->D yerleşim: ' + ad, () => { sonuc = A.koddanDiyagram(src, CMini); const m = yerlesimDenetle(sonuc.D); return m.length ? m.slice(0, 5).join(' | ') : true });
  t('C->D->C çıktı: ' + ad, () => {
    if (!sonuc) sonuc = A.koddanDiyagram(src, CMini);
    const k = A.diyagramdanKod(sonuc.D);
    for (const g of girdiler) {
      const o1 = norm(kos(src, g)); let o2;
      try { o2 = norm(kos(k.kod, g)) } catch (e) { return `üretilen kod çalışmadı (${e.mesaj || e.message}, satır ${e.satir})\n${k.kod}` }
      if (o1 !== o2) return `girdi ${JSON.stringify(g)}\n   asıl : ${o1}\n   yeni : ${o2}\n${k.kod}`;
    }
    return true;
  });
});

// metin biçimi
t('C->D metinleri', () => {
  const { D } = A.koddanDiyagram(`#include <stdio.h>
int main(){ int a,b,i; float t=0; scanf("%d %d",&a,&b); i=0; i++; t+=a*(b+1); if(a==b && !(a!=3) || b<=2) printf("x=%d n=%d\\n",a,b); printf("Merhaba\\n"); printf("%d\\n",i); return 0; }`, CMini);
  const ms = D.dug.map(d => d.metin);
  const bek = ['BAŞLA', 't = 0.0', 'a, b oku', 'i = 0', 'i = i + 1', 't = t + a * (b + 1)', '"x=", a, "n=", b yaz', '"Merhaba" yaz', 'i yaz', 'SON'];
  for (const b of bek) if (!ms.includes(b)) return `"${b}" yok; gelen: ${JSON.stringify(ms)}`;
  const k = D.dug.find(d => d.tip === 'karar').metin;
  if (!/a = b VE/.test(k) || !/DEĞİL/.test(k) || !/VEYA b ≤ 2/.test(k)) return 'karar metni: ' + k;
  if (!D.tipler || D.tipler.t !== 'float' || D.tipler.a !== 'int') return 'tipler: ' + JSON.stringify(D.tipler);
  return true;
});
t('C->D fonksiyon uyarısı', () => {
  const r = A.koddanDiyagram(`#include <stdio.h>
int kare(int x){ return x*x; }
int main(){ int a=3; printf("%d\\n",kare(a)); return 0; }`, CMini);
  return r.uyarilar.some(u => /kare/.test(u)) && r.D.dug.some(d => d.metin === 'kare(a) yaz') ? true : JSON.stringify(r);
});
t('C->D derleme hatası fırlatır', () => { try { A.koddanDiyagram('int main(){ int a = ; }', CMini); return 'fırlatmadı' } catch (e) { return true } });

// ---------- (c) elle çizilmiş diyagramlar ----------
function D_(dug, ok) { let id = 1; const m = {}; const D = { dug: [], ok: [] };
  dug.forEach(([k, tip, metin], i) => { m[k] = id; D.dug.push({ id: id++, tip, metin, x: 300, y: 40 + i * 100 }) });
  ok.forEach(([a, b, et = '']) => D.ok.push({ id: id++, a: m[a], ap: 'b', b: m[b], bp: 't', et }));
  return D }
function ciktiKontrol(ad, D, testler, ek) {
  t('D->C ' + ad, () => {
    const k = A.diyagramdanKod(D);
    for (const [g, bek] of testler) {
      let o; try { o = kos(k.kod, g) } catch (e) { return `kod çalışmadı (${e.mesaj || e.message})\n${k.kod}` }
      if (norm(o) !== norm(bek)) return `girdi ${JSON.stringify(g)}: beklenen "${bek}", gelen "${o}"\n${k.kod}`;
    }
    return ek ? ek(k) : true;
  });
}
// sitedeki örnek diyagram (2013 sorusu)
ciktiKontrol('sitedeki örnek', D_([
  ['s', 'bas', 'BAŞLA'], ['g', 'giris', 'A, B, C oku'], ['k1', 'karar', 'A>0 VE B<0 VE C<0'], ['c', 'islem', 'D = A*B*C'],
  ['k2', 'karar', 'A=0 VEYA B=0 VEYA C=0'], ['t', 'islem', 'D = A+B+C'], ['y', 'cikti', 'D yaz'], ['e', 'bas', 'SON']],
  [['s', 'g'], ['g', 'k1'], ['k1', 'c', 'EVET'], ['k1', 'k2', 'HAYIR'], ['k2', 't', 'EVET'], ['k2', 'y', 'HAYIR'], ['c', 'y'], ['t', 'y'], ['y', 'e']]),
  [[[1, -2, -3], '6'], [[0, 5, 2], '7']], k => /A > 0 && B < 0 && C < 0|A>0 && B<0 && C<0/.test(k.kod.replace(/\s+/g, ' ')) && /D == |== 0/.test(k.kod) ? true : 'koşul çevirisi:\n' + k.kod);
// while -> for tanıma, ≤ işareti, ← ataması
ciktiKontrol('toplam döngüsü for olur', D_([
  ['s', 'bas', 'BAŞLA'], ['g', 'giris', 'N oku'], ['a', 'islem', 'T ← 0'], ['i', 'islem', 'i = 1'], ['k', 'karar', 'i ≤ N ?'],
  ['b', 'islem', 'T = T + i'], ['n', 'islem', 'i = i + 1'], ['y', 'cikti', '"Toplam", T yaz'], ['e', 'bas', 'SON']],
  [['s', 'g'], ['g', 'a'], ['a', 'i'], ['i', 'k'], ['k', 'b', 'EVET'], ['b', 'n'], ['n', 'k'], ['k', 'y', 'HAYIR'], ['y', 'e']]),
  [[[4], 'Toplam 10'], [[0], 'Toplam 0']], k => /for \(i = 1; i <= N; i\+\+\)/.test(k.kod) ? true : 'for tanınmadı:\n' + k.kod);
// gövde HAYIR kolunda olan döngü, etiketler küçük harf
ciktiKontrol('gövde HAYIR kolunda', D_([
  ['s', 'bas', 'Başla'], ['g', 'giris', 'oku X'], ['k', 'karar', 'X > 100'], ['b', 'islem', 'X = X * 2'], ['y', 'cikti', 'yaz X'], ['e', 'bas', 'Son']],
  [['s', 'g'], ['g', 'k'], ['k', 'y', 'EVET'], ['k', 'b', 'HAYIR'], ['b', 'k'], ['y', 'e']]),
  [[[7], '112'], [[500], '500']]);
// do-while: geri ok karardan işleme
ciktiKontrol('do-while', D_([
  ['s', 'bas', 'BAŞLA'], ['a', 'islem', 'S = 0; K = 1'], ['b', 'islem', 'S = S + K * K'], ['c', 'islem', 'K = K + 1'], ['k', 'karar', 'K <= 4'], ['y', 'cikti', 'S yaz'], ['e', 'bas', 'BİTİR']],
  [['s', 'a'], ['a', 'b'], ['b', 'c'], ['c', 'k'], ['k', 'b', 'EVET'], ['k', 'y', 'HAYIR'], ['y', 'e']]),
  [[[], '30']], k => /do\s*\{/.test(k.kod) && /while \(/.test(k.kod) ? true : 'do-while yok:\n' + k.kod);
// float çıkarımı
ciktiKontrol('ortalama float çıkarımı', D_([
  ['s', 'bas', 'BAŞLA'], ['g', 'giris', 'A, B oku'], ['o', 'islem', 'ORT = (A + B) / 2'], ['y', 'cikti', '"Ortalama = ", ORT yaz'], ['e', 'bas', 'SON']],
  [['s', 'g'], ['g', 'o'], ['o', 'y'], ['y', 'e']]),
  [[[3, 4], 'Ortalama = 3.5']], k => /float ORT/.test(k.kod) ? true : 'ORT float değil:\n' + k.kod);
// iki SON, etiketsiz karar oku (uyarı)
t('D->C etiketsiz karar uyarısı ve iki SON', () => {
  const D = D_([['s', 'bas', 'BAŞLA'], ['g', 'giris', 'A oku'], ['k', 'karar', 'A % 2 = 0'], ['c', 'cikti', '"cift" yaz'], ['e1', 'bas', 'SON'], ['t', 'cikti', '"tek" yaz'], ['e2', 'bas', 'SON']],
    [['s', 'g'], ['g', 'k'], ['k', 'c'], ['k', 't'], ['c', 'e1'], ['t', 'e2']]);
  const k = A.diyagramdanKod(D);
  if (!k.uyarilar.length) return 'uyarı yok';
  if (norm(kos(k.kod, [4])) !== 'cift' || norm(kos(k.kod, [3])) !== 'tek') return k.kod;
  return true;
});
// eslesme
t('D->C eslesme satırları', () => {
  const D = D_([['s', 'bas', 'BAŞLA'], ['g', 'giris', 'A oku'], ['y', 'cikti', 'A yaz'], ['e', 'bas', 'SON']], [['s', 'g'], ['g', 'y'], ['y', 'e']]);
  const k = A.diyagramdanKod(D), sat = k.kod.split('\n');
  const L = id => sat[k.eslesme[id] - 1] || '';
  return /int main/.test(L(1)) && /scanf/.test(L(2)) && /printf/.test(L(3)) && /return 0/.test(L(4)) ? true : JSON.stringify(k.eslesme) + '\n' + k.kod;
});

// ---------- (d) hatalar ----------
t('hata: BAŞLA yok', () => { try { A.diyagramdanKod(D_([['g', 'giris', 'A oku']], [])); return 'fırlatmadı' } catch (e) { return /BAŞLA/.test(e.message) ? true : e.message } });
t('hata: karardan tek ok', () => {
  try { A.diyagramdanKod(D_([['s', 'bas', 'BAŞLA'], ['k', 'karar', 'A > 3'], ['e', 'bas', 'SON']], [['s', 'k'], ['k', 'e', 'EVET']])); return 'fırlatmadı' }
  catch (e) { return /A > 3/.test(e.message) ? true : e.message } });
t('hata: yapılandırılamayan diyagram', () => {
  // döngünün ortasına dışarıdan giriş: k1 HAYIR -> b2 (k2 döngüsünün gövdesinin ortası)
  const D = D_([['s', 'bas', 'BAŞLA'], ['g', 'giris', 'A oku'], ['k1', 'karar', 'A > 0'], ['k2', 'karar', 'A < 10'], ['b1', 'islem', 'A = A + 1'], ['b2', 'islem', 'A = A + 2'], ['y', 'cikti', 'A yaz'], ['e', 'bas', 'SON']],
    [['s', 'g'], ['g', 'k1'], ['k1', 'k2', 'EVET'], ['k1', 'b2', 'HAYIR'], ['k2', 'b1', 'EVET'], ['b1', 'b2'], ['b2', 'k2'], ['k2', 'y', 'HAYIR'], ['y', 'e']]);
  try { const k = A.diyagramdanKod(D); return 'fırlatmadı:\n' + k.kod } catch (e) { return /birden fazla yerden/.test(e.message) ? true : e.message } });

// ---- birleşme noktaları (iki yol birleşirken oklar üst üste binmesin) ----
const ELSEIF = '#include <stdio.h>\nint main(){int a;scanf("%d",&a);if(a==1){printf("bir");}else if(a==2){printf("iki");}else if(a==3){printf("uc");}else{printf("baska");}return 0;}';
const ileriGiren = (D, d) => { const bul = i => D.dug.find(x => x.id === i); return D.ok.filter(o => o.b === d.id && bul(o.a).y < d.y); };
t('birleşme: else-if zincirinde her daireye en çok 2 ok girer, daire dışı şekle 2 ileri ok girmez', () => {
  const { D } = A.koddanDiyagram(ELSEIF, CMini);
  const daireler = D.dug.filter(d => d.tip === 'birles');
  if (daireler.length !== 3) return 'daire sayısı ' + daireler.length + ' (3 bekleniyordu)';
  for (const j of daireler) { if (ileriGiren(D, j).length !== 2) return 'daireye ' + ileriGiren(D, j).length + ' ok giriyor'; if (D.ok.filter(o => o.a === j.id).length !== 1) return 'daireden tek ok çıkmıyor'; }
  for (const d of D.dug) if (d.tip !== 'birles' && ileriGiren(D, d).length > 1) return `"${d.metin}" şekline hâlâ ${ileriGiren(D, d).length} ok giriyor`;
  return true;
});
t('birleşme: daire koda dönüşte kaybolur, çıktı aynı kalır', () => {
  const { D } = A.koddanDiyagram(ELSEIF, CMini);
  const k = A.diyagramdanKod(D);
  for (const g of ['1', '2', '3', '9']) { const a = norm(kos(ELSEIF, [g])), b = norm(kos(k.kod, [g])); if (a !== b) return `girdi ${g}: "${a}" != "${b}"`; }
  return true;
});
t('birleşme: elle çizilen daire (iki kol -> daire -> SON) koda çevrilir', () => {
  const D = D_([['s', 'bas', 'BAŞLA'], ['g', 'giris', 'A oku'], ['k', 'karar', 'A > 3'], ['x', 'cikti', '"buyuk" yaz'], ['y', 'cikti', '"kucuk" yaz'], ['j', 'birles', ''], ['e', 'bas', 'SON']],
    [['s', 'g'], ['g', 'k'], ['k', 'x', 'EVET'], ['k', 'y', 'HAYIR'], ['x', 'j'], ['y', 'j'], ['j', 'e']]);
  const k = A.diyagramdanKod(D);
  return (kos(k.kod, ['5']).includes('buyuk') && kos(k.kod, ['1']).includes('kucuk')) ? true : k.kod;
});
t('birleşme: daireden çıkan ok yoksa Türkçe hata', () => {
  try { A.diyagramdanKod(D_([['s', 'bas', 'BAŞLA'], ['g', 'giris', 'A oku'], ['j', 'birles', ''], ['e', 'bas', 'SON']], [['s', 'g'], ['g', 'j']])); return 'fırlatmadı' }
  catch (e) { return /Birleşme noktasından çıkan ok yok/.test(e.message) ? true : e.message } });

console.log(`GECEN ${gecen} / KALAN ${kalan}`);
process.exit(kalan ? 1 : 0);
