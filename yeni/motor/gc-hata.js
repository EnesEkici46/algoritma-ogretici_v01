// GCHATA: clang hata mesajını Türkçe, satırlı açıklamaya çeviren yardımcı.
// gcHata(clangCiktisi, kod) → {parcalar:[[metin, sınıf]], satir}
const GCHATA=(()=>{
  /* clang'ın İngilizce hata mesajlarını sıfırdan başlayanın anlayacağı kısa Türkçeye çevirir */
  const ANAHTAR=new Set(['if','else','for','while','do','switch','case','int','float','double','char','void','return','break','continue','struct','long','short','unsigned','signed','const','static','sizeof','typedef','default','goto','enum','union','auto','register','volatile','extern']);
  const KUT={printf:'stdio.h',scanf:'stdio.h',puts:'stdio.h',getchar:'stdio.h',sqrt:'math.h',pow:'math.h',fabs:'math.h',sin:'math.h',cos:'math.h',strlen:'string.h',strcpy:'string.h',strcmp:'string.h',malloc:'stdlib.h',free:'stdlib.h',abs:'stdlib.h',rand:'stdlib.h'};
  function acikla(m){
    let r;
    if(r=m.match(/use of undeclared identifier '([^']+)'/))return `"${r[1]}" diye bir şey tanımıyorum.`;
    if(r=m.match(/undeclared (?:library )?function '([^']+)'/))return `"${r[1]}" diye bir fonksiyon bilmiyorum.`;
    if(r=m.match(/'([^']+)' file not found/))return `"${r[1]}" dosyası yok.`;
    if(/expected ';'/.test(m))return 'Satır sonuna ; koymayı unutmuşsun.';
    if(/expected '\)'/.test(m))return 'Bir ) eksik.';
    if(/expected '\('/.test(m))return 'Burada ( lazım.';
    if(/expected '\}'/.test(m))return 'Bir } eksik.';
    if(/expected '\{'/.test(m))return 'Burada { lazım.';
    if(/extraneous closing brace/.test(m))return 'Fazladan bir } var.';
    if(/expected expression/.test(m))return 'Burada bir sayı ya da isim eksik.';
    if(/missing terminating '"'|unterminated string/.test(m))return 'Tırnağı (") kapatmamışsın.';
    if(/missing terminating '/.test(m))return "Tırnağı (') kapatmamışsın.";
    if(r=m.match(/redefinition of '([^']+)'/))return `"${r[1]}" iki kere tanıtılmış.`;
    if(r=m.match(/unknown type name '([^']+)'/))return `"${r[1]}" diye bir tür yok.`;
    if(/expected identifier/.test(m))return 'Burada bir isim lazım.';
    if(/not assignable/.test(m))return '= işaretinin soluna değişken yazılır.';
    if(/subscripted value is not an array/.test(m))return '[ ] sadece dizilerde olur.';
    if(/too (few|many) arguments/.test(m))return 'Fonksiyona fazla ya da eksik değer vermişsin.';
    if(/conflicting types/.test(m))return 'Aynı isim iki farklı türde tanıtılmış.';
    return 'Bu satırı anlayamadım. İşaretlere ( ) { } ; " bak.';
  }
  /* "doğrusu şöyle olmalı": [başlık, satır] çiftleri */
  function duzeltmeler(e,L){
    const i=Math.max(0,e.c-1),o=[];let r;
    const ekle=(et,s)=>o.push([et,s]);
    if(r=e.ing.match(/use of undeclared identifier '([^']+)'/)){
      const ad=r[1],k=L.indexOf(ad,Math.max(0,i-1));
      if(e.oneri)ekle('Belki:',L.replace(ad,e.oneri));
      if(k>=0){
        const bas=L.slice(0,k),son=L.slice(k+ad.length).replace(/^\s+/,'');
        ekle('Fazlaysa sil:',bas.replace(/\s*$/,/^[);,\]]/.test(son)||!bas.trim()?'':' ')+son)}
      ekle('Değişkense tanıt:','int '+ad+';');return o}
    if(/expected ';'/.test(e.ing)){ekle('Doğrusu:',L.slice(0,i)+';'+L.slice(i));return o}
    if(/expected '\)'/.test(e.ing)){ekle('Doğrusu:',L.slice(0,i)+')'+L.slice(i));return o}
    if(/expected '\}'/.test(e.ing)){ekle('En sona ekle:','}');return o}
    if(/extraneous closing brace/.test(e.ing)){ekle('Doğrusu:',L.replace(/\}\s*$/,'').replace(/\s+$/,''));return o}
    if(/expected expression/.test(e.ing)){ekle('Örneğin:',L.slice(0,i)+(L.slice(0,i).slice(-1)===' '||!L.slice(0,i)?'':' ')+'0'+L.slice(i));return o}
    if(/missing terminating '"'|unterminated string/.test(e.ing)){ekle('Doğrusu:',L.replace(/\s*(\)?;?\s*)$/,'"$1'));return o}
    if(r=e.ing.match(/undeclared (?:library )?function '([^']+)'/)){ekle('Üste ekle:','#include <'+(KUT[r[1]]||'stdio.h')+'>');return o}
    if(/file not found/.test(e.ing)){ekle('Örneğin:','#include <stdio.h>\n#include <math.h>');return o}
    if(r=e.ing.match(/redefinition of '([^']+)'/)){ekle('Bir kere yeter:','int '+r[1]+';');return o}
    if(/unknown type name/.test(e.ing)){ekle('Örneğin:','int sayi;');return o}
    if(/not assignable/.test(e.ing)){ekle('Örneğin:','toplam = a + b;');return o}
    if(/subscripted value is not an array/.test(e.ing)){ekle('Örneğin:','int dizi[5];\ndizi[0] = 3;');return o}
    if(/expected identifier/.test(e.ing)){ekle('Örneğin:','int sayi;');return o}
    return o}
  function cocukHata(ham,kodMetni){
    const satirlar=kodMetni.split('\n'),gor=new Set(),liste=[];
    const re=/^main\.c:(\d+):(\d+): (?:fatal error|error|warning): (.*)$/gm;let m;
    while((m=re.exec(ham))){
      const s=+m[1],c=+m[2],ing=m[3],k=s+':'+c;
      if(gor.has(k))continue;gor.add(k);
      const o=ing.match(/did you mean '([^']+)'/);
      liste.push({s,c,ing,anlat:acikla(ing),oneri:o&&!ANAHTAR.has(o[1])?o[1]:''})}
    const p=[];
    if(!liste.length){
      const l=ham.match(/undefined symbol: ([A-Za-z_]\w*)/);
      if(l)p.push([`"${l[1]}" fonksiyonunu çağırmışsın ama kodunda yazmamışsın.\n`,'k-hata']);
      else p.push([ham.trim()+'\n','k-hata']);
      return {parcalar:p,satir:0}}
    const e=liste[0],kod=(satirlar[e.s-1]||'').replace(/\t/g,' ');
    p.push([`${e.s}. satırda hata var:\n`,'k-hata']);
    p.push([`    ${kod}\n    ${' '.repeat(Math.max(0,e.c-1))}^\n`,'']);
    p.push([`${e.anlat}\n`,'k-hata']);
    duzeltmeler(e,kod).forEach(([et,s])=>{p.push([`${et}\n`,'k-uyari']);p.push([s.split('\n').map(x=>'    '+x).join('\n')+'\n','k-gir'])});
    if(liste.length>1)p.push(['Önce bunu düzelt, diğerleri çoğu zaman ondan çıkar.\n','k-sis']);
    return {parcalar:p,satir:e.s}}
  return cocukHata})();
export default GCHATA;
