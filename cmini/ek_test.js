const C=require('./cmini.js');
function k(src,g=[]){let o='',i=0;try{const it=C.calistir(C.derle(src));let r=it.next();while(!r.done){const e=r.value;if(e.tur==='yaz')o+=e.metin;if(e.tur==='oku'){r=it.next(g[i++]??'');continue}r=it.next()}return o}catch(e){return o+' !! '+(e.satir||'')+' '+(e.mesaj||e.message)}}
const T=[
['0 gelene kadar oku','int main(){int s,t=0;scanf("%d",&s);while(s!=0){t+=s;scanf("%d",&s);}printf("%d",t);return 0;}',['3 4','5 0'],'12'],
['2B dizi parametre','int top(int m[][3],int r){int i,j,s=0;for(i=0;i<r;i++)for(j=0;j<3;j++)s+=m[i][j];return s;} int main(){int a[2][3]={{1,2,3},{4,5,6}};printf("%d",top(a,2));return 0;}',[],'21'],
['for(;;) break','int main(){int i=0;for(;;){if(++i==5)break;}printf("%d",i);return 0;}',[],'5'],
['strcmp strcpy strcat','#include <string.h>\nint main(){char a[20],b[20];strcpy(a,"ab");strcpy(b,a);strcat(b,"c");printf("%s %d %d",b,strcmp(a,b)<0,strlen(b));return 0;}',[],'abc 1 3'],
['global dizi sifir','int a[4];int main(){a[1]=7;printf("%d %d",a[0],a[1]);return 0;}',[],'0 7'],
['ic ice dongu yildiz','int main(){int i,j;for(i=1;i<=3;i++){for(j=1;j<=i;j++)printf("*");printf("\\n");}return 0;}',[],'*\n**\n***\n'],
['float ortalama','int main(){int a[3]={1,2,4};float o;int i,t=0;for(i=0;i<3;i++)t+=a[i];o=(float)t/3;printf("%.2f",o);return 0;}',[],'2.33'],
['char scanf %c','int main(){char c;scanf(" %c",&c);if(c==\'e\'||c==\'E\')printf("evet");else printf("hayir");return 0;}',['E'],'evet'],
['float mod hatasi','int main(){float a=5.5;int b=2;printf("%f",a%b);return 0;}',[],'!!'],
['printf %e %g %x','int main(){printf("%e %g %x",12345.678,0.0001,255);return 0;}',[],'1.234568e+04 0.0001 ff'],
['while icinde scanf ortalama float','int main(){int n,i;float s=0,x;scanf("%d",&n);for(i=0;i<n;i++){scanf("%f",&x);s+=x;}printf("%.1f",s/n);return 0;}',['3','1.5 2.5 3.5'],'2.5'],
['tanimsiz degisken','int main(){ y=3; return 0; }',[],'!!'],
];
let f=0;for(const [a,s,g,b] of T){const o=k(s,g);const ok=b==='!!'?o.includes('!!'):o===b;if(!ok){f++;console.log('KALDI',a,JSON.stringify(o),'beklenen',JSON.stringify(b))}else if(b==='!!')console.log('hata mesajı ok:',a,'→',o.trim())}
console.log(T.length-f,'/',T.length);
