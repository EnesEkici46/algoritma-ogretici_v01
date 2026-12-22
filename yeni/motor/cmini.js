// OTOMATİK ÜRETİLDİ: node yeni/araclar/motor-kopyala.mjs — kaynak cmini/cmini.js; burada düzenleme yapma.
'use strict';

class CMiniHata extends Error {
  constructor(mesaj, satir) {
    super(mesaj);
    this.name = 'CMiniHata';
    this.mesaj = mesaj;
    this.satir = satir || 1;
  }
}

const TIPLER = new Set(['int', 'long', 'short', 'unsigned', 'signed', 'float', 'double', 'char', 'void']);
const ANAHTARLAR = new Set([
  'int', 'long', 'short', 'unsigned', 'signed', 'float', 'double', 'char', 'void',
  'const', 'static', 'typedef', 'enum', 'struct', 'union',
  'if', 'else', 'while', 'do', 'for', 'switch', 'case', 'default',
  'break', 'continue', 'return', 'sizeof'
]);

function harfMi(c) {
  return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c === '_';
}
function rakamMi(c) {
  return c >= '0' && c <= '9';
}

function yorumlariTemizle(kaynak) {
  let cikti = '';
  let i = 0, n = kaynak.length, satir = 1;
  while (i < n) {
    const c = kaynak[i];
    if (c === '\n') {
      satir++;
      cikti += '\n';
      i++;
      continue;
    }
    if (c === '"' || c === "'") {
      const t = c;
      cikti += c;
      i++;
      while (i < n && kaynak[i] !== t) {
        if (kaynak[i] === '\n') break;
        if (kaynak[i] === '\\' && i + 1 < n) {
          cikti += kaynak[i++] + kaynak[i++];
        } else {
          cikti += kaynak[i++];
        }
      }
      if (i < n && kaynak[i] === t) cikti += kaynak[i++];
      continue;
    }
    if (c === '/' && kaynak[i + 1] === '/') {
      while (i < n && kaynak[i] !== '\n') i++;
      continue;
    }
    if (c === '/' && kaynak[i + 1] === '*') {
      const basSatir = satir;
      i += 2;
      cikti += ' ';
      while (i < n && !(kaynak[i] === '*' && kaynak[i + 1] === '/')) {
        if (kaynak[i] === '\n') {
          satir++;
          cikti += '\n';
        }
        i++;
      }
      if (i >= n) throw new CMiniHata('Kapatılmamış yorum bloğu', basSatir);
      i += 2;
      continue;
    }
    cikti += c;
    i++;
  }
  return cikti;
}

function metindeParamDegistir(govde, paramlar, arglar) {
  const esleme = new Map();
  for (let idx = 0; idx < paramlar.length; idx++) {
    esleme.set(paramlar[idx], arglar[idx] !== undefined ? arglar[idx] : '');
  }
  let sonuc = '', i = 0, n = govde.length;
  while (i < n) {
    const c = govde[i];
    if (c === '"' || c === "'") {
      const t = c;
      sonuc += gvCopyLiteral();
      function gvCopyLiteral() {
        let s = govde[i++];
        while (i < n && govde[i] !== t) {
          if (govde[i] === '\\' && i + 1 < n) s += govde[i++] + govde[i++];
          else s += govde[i++];
        }
        if (i < n) s += govde[i++];
        return s;
      }
      continue;
    }
    if (harfMi(c)) {
      let id = '';
      while (i < n && (harfMi(govde[i]) || rakamMi(govde[i]))) id += govde[i++];
      sonuc += esleme.has(id) ? esleme.get(id) : id;
      continue;
    }
    sonuc += govde[i++];
  }
  return sonuc;
}

function makroGenisletSatir(metin, makrolar) {
  let suanki = metin;
  for (let tur = 0; tur < 16; tur++) {
    let degisti = false;
    let cikti = '';
    let i = 0, n = suanki.length;
    while (i < n) {
      const c = suanki[i];
      if (c === '"' || c === "'") {
        const t = c;
        cikti += suanki[i++];
        while (i < n && suanki[i] !== t) {
          if (suanki[i] === '\\' && i + 1 < n) cikti += suanki[i++] + suanki[i++];
          else cikti += suanki[i++];
        }
        if (i < n) cikti += suanki[i++];
        continue;
      }
      if (harfMi(c)) {
        let ad = '';
        while (i < n && (harfMi(suanki[i]) || rakamMi(suanki[i]))) ad += suanki[i++];
        if (!makrolar.has(ad)) {
          cikti += ad;
          continue;
        }
        const m = makrolar.get(ad);
        if (m.paramlar === null) {
          if (m.govde === ad) {
            cikti += ad;
          } else {
            cikti += m.govde;
            degisti = true;
          }
          continue;
        }
        let j = i;
        while (j < n && (suanki[j] === ' ' || suanki[j] === '\t')) j++;
        if (suanki[j] !== '(') {
          cikti += ad;
          continue;
        }
        let k = j + 1, derinlik = 1, parca = '';
        const arglar = [];
        while (k < n && derinlik > 0) {
          const ch = suanki[k];
          if (ch === '"' || ch === "'") {
            const t = ch;
            parca += suanki[k++];
            while (k < n && suanki[k] !== t) {
              if (suanki[k] === '\\' && k + 1 < n) parca += suanki[k++] + suanki[k++];
              else parca += suanki[k++];
            }
            if (k < n) parca += suanki[k++];
          } else if (ch === '(') {
            derinlik++;
            parca += suanki[k++];
          } else if (ch === ')') {
            derinlik--;
            if (derinlik === 0) {
              k++;
              break;
            }
            parca += suanki[k++];
          } else if (ch === ',' && derinlik === 1) {
            arglar.push(parca.trim());
            parca = '';
            k++;
          } else {
            parca += suanki[k++];
          }
        }
        if (parca.trim() !== '' || arglar.length > 0) arglar.push(parca.trim());
        i = k;
        cikti += metindeParamDegistir(m.govde, m.paramlar, arglar);
        degisti = true;
        continue;
      }
      cikti += suanki[i++];
    }
    suanki = cikti;
    if (!degisti) break;
  }
  return suanki;
}

function onIsle(kaynak) {
  const temiz = yorumlariTemizle(kaynak);
  const satirlar = temiz.split('\n');
  const makrolar = new Map([
    ['M_PI', { paramlar: null, govde: '3.14159265358979323846' }],
    ['M_E', { paramlar: null, govde: '2.71828182845904523536' }],
    ['EOF', { paramlar: null, govde: '(-1)' }],
    ['NULL', { paramlar: null, govde: '0' }],
    ['stdin', { paramlar: null, govde: '0' }],
    ['stdout', { paramlar: null, govde: '1' }],
    ['stderr', { paramlar: null, govde: '2' }]
  ]);
  const aktifYigin = [{ ustAktif: true, buAktif: true, dalBulundu: true }];
  const sonucSatirlar = [];

  for (let idx = 0; idx < satirlar.length; idx++) {
    const satirNo = idx + 1;
    const hamSatir = satirlar[idx];
    const solKirp = hamSatir.trimStart();
    const aktif = aktifYigin[aktifYigin.length - 1].buAktif;

    if (solKirp.startsWith('#')) {
      const ic = solKirp.slice(1).trimStart();
      let p = 0;
      let komut = '';
      while (p < ic.length && harfMi(ic[p])) komut += ic[p++];
      while (p < ic.length && (ic[p] === ' ' || ic[p] === '\t')) p++;

      if (komut === 'ifdef' || komut === 'ifndef') {
        let ad = '';
        while (p < ic.length && (harfMi(ic[p]) || rakamMi(ic[p]))) ad += ic[p++];
        const tanimli = makrolar.has(ad);
        const kosul = komut === 'ifdef' ? tanimli : !tanimli;
        aktifYigin.push({ ustAktif: aktif, buAktif: aktif && kosul, dalBulundu: kosul });
        sonucSatirlar.push('');
        continue;
      }
      if (komut === 'else') {
        if (aktifYigin.length > 1) {
          const ust = aktifYigin[aktifYigin.length - 1];
          ust.buAktif = ust.ustAktif && !ust.dalBulundu;
          ust.dalBulundu = true;
        }
        sonucSatirlar.push('');
        continue;
      }
      if (komut === 'endif') {
        if (aktifYigin.length > 1) aktifYigin.pop();
        sonucSatirlar.push('');
        continue;
      }
      if (!aktif) {
        sonucSatirlar.push('');
        continue;
      }
      if (komut === 'include') {
        sonucSatirlar.push('');
        continue;
      }
      if (komut === 'undef') {
        let ad = '';
        while (p < ic.length && (harfMi(ic[p]) || rakamMi(ic[p]))) ad += ic[p++];
        if (ad) makrolar.delete(ad);
        sonucSatirlar.push('');
        continue;
      }
      if (komut === 'define') {
        let ad = '';
        while (p < ic.length && (harfMi(ic[p]) || rakamMi(ic[p]))) ad += ic[p++];
        if (!ad) throw new CMiniHata('#define için isim bekleniyordu', satirNo);
        if (ic[p] === '(') {
          p++;
          let paramMetni = '';
          while (p < ic.length && ic[p] !== ')') paramMetni += ic[p++];
          if (ic[p] === ')') p++;
          const paramlar = paramMetni.trim() ? paramMetni.split(',').map(s => s.trim()) : [];
          const govde = ic.slice(p).trim();
          makrolar.set(ad, { paramlar, govde });
        } else {
          const govde = ic.slice(p).trim();
          makrolar.set(ad, { paramlar: null, govde });
        }
        sonucSatirlar.push('');
        continue;
      }
      sonucSatirlar.push('');
      continue;
    }

    if (!aktif) {
      sonucSatirlar.push('');
    } else {
      sonucSatirlar.push(makroGenisletSatir(hamSatir, makrolar));
    }
  }
  return sonucSatirlar.join('\n');
}

function parcala(hamKaynak) {
  const kaynak = onIsle(hamKaynak);
  const jetonlar = [];
  let i = 0, n = kaynak.length, satir = 1;

  function kacisOku() {
    const c = kaynak[i++];
    if (c === 'n') return '\n';
    if (c === 't') return '\t';
    if (c === 'r') return '\r';
    if (c === 'a') return '\x07';
    if (c === 'b') return '\b';
    if (c === 'f') return '\f';
    if (c === 'v') return '\v';
    if (c === '\\') return '\\';
    if (c === "'") return "'";
    if (c === '"') return '"';
    if (c === '?') return '?';
    if (c >= '0' && c <= '7') {
      let sekiz = c;
      if (i < n && kaynak[i] >= '0' && kaynak[i] <= '7') sekiz += kaynak[i++];
      if (i < n && kaynak[i] >= '0' && kaynak[i] <= '7') sekiz += kaynak[i++];
      return String.fromCharCode(parseInt(sekiz, 8) & 0xff);
    }
    if (c === 'x' || c === 'X') {
      let onalti = '';
      while (i < n && /[0-9a-fA-F]/.test(kaynak[i])) onalti += kaynak[i++];
      return onalti ? String.fromCharCode(parseInt(onalti, 16) & 0xff) : 'x';
    }
    return c;
  }

  while (i < n) {
    const c = kaynak[i];
    if (c === '\n') {
      satir++;
      i++;
      continue;
    }
    if (c === ' ' || c === '\t' || c === '\r') {
      i++;
      continue;
    }

    if (harfMi(c)) {
      let s = '';
      while (i < n && (harfMi(kaynak[i]) || rakamMi(kaynak[i]))) s += kaynak[i++];
      if (ANAHTARLAR.has(s)) {
        jetonlar.push({ tur: 'ANAHTAR', deger: s, satir });
      } else {
        jetonlar.push({ tur: 'AD', deger: s, satir });
      }
      continue;
    }

    if (rakamMi(c) || (c === '.' && rakamMi(kaynak[i + 1]))) {
      let s = '';
      let ondalik = false;
      if (c === '0' && (kaynak[i + 1] === 'x' || kaynak[i + 1] === 'X')) {
        s += kaynak[i++] + kaynak[i++];
        while (i < n && /[0-9a-fA-F]/.test(kaynak[i])) s += kaynak[i++];
        let sonek = '';
        while (i < n && /[lLuU]/.test(kaynak[i])) sonek += kaynak[i++];
        if (/ll/i.test(sonek)) {
          const b = BigInt(s);
          const bilgi = /u/i.test(sonek) ? 'unsigned long long' : 'long long';
          jetonlar.push({ tur: 'SAYI', deger: bilgi === 'unsigned long long' ? BigInt.asUintN(64, b) : BigInt.asIntN(64, b), bilgi, satir });
        } else {
          jetonlar.push({ tur: 'SAYI', deger: parseInt(s, 16) | 0, bilgi: 'int', satir });
        }
        continue;
      }
      while (i < n && rakamMi(kaynak[i])) s += kaynak[i++];
      if (i < n && kaynak[i] === '.') {
        ondalik = true;
        s += kaynak[i++];
        while (i < n && rakamMi(kaynak[i])) s += kaynak[i++];
      }
      if (i < n && (kaynak[i] === 'e' || kaynak[i] === 'E')) {
        ondalik = true;
        s += kaynak[i++];
        if (i < n && (kaynak[i] === '+' || kaynak[i] === '-')) s += kaynak[i++];
        while (i < n && rakamMi(kaynak[i])) s += kaynak[i++];
      }
      let bilgi = ondalik ? 'double' : 'int';
      let sonek = '';
      if (i < n && (kaynak[i] === 'f' || kaynak[i] === 'F')) {
        ondalik = true;
        bilgi = 'float';
        i++;
      } else if (i < n && /[lLuU]/.test(kaynak[i])) {
        while (i < n && /[lLuU]/.test(kaynak[i])) sonek += kaynak[i++];
      }
      if (!ondalik && (/ll/i.test(sonek) || s.length > 10)) {
        const b = BigInt(s);
        if (/ll/i.test(sonek) || b > 2147483647n) {
          const uMu = /u/i.test(sonek);
          bilgi = uMu ? 'unsigned long long' : 'long long';
          const d = uMu ? BigInt.asUintN(64, b) : BigInt.asIntN(64, b);
          jetonlar.push({ tur: 'SAYI', deger: d, bilgi, satir });
          continue;
        }
      }
      const sayi = ondalik ? (bilgi === 'float' ? Math.fround(parseFloat(s)) : parseFloat(s)) : (parseInt(s, 10) | 0);
      jetonlar.push({ tur: 'SAYI', deger: sayi, bilgi, satir });
      continue;
    }

    if (c === "'") {
      i++;
      if (i >= n || kaynak[i] === '\n') throw new CMiniHata('Kapatılmamış karakter sabiti', satir);
      let ch;
      if (kaynak[i] === '\\') {
        i++;
        ch = kacisOku();
      } else {
        ch = kaynak[i++];
      }
      if (kaynak[i] !== "'") throw new CMiniHata("Karakter sabiti kapatılmamış: tek tırnak (') eksik.", satir);
      i++;
      jetonlar.push({ tur: 'SAYI', deger: ch.charCodeAt(0), bilgi: 'int', satir });
      continue;
    }

    if (c === '"') {
      i++;
      let s = '';
      while (i < n && kaynak[i] !== '"') {
        if (kaynak[i] === '\n') throw new CMiniHata('Kapatılmamış metin sabiti: çift tırnak (") eksik.', satir);
        if (kaynak[i] === '\\') {
          i++;
          s += kacisOku();
        } else {
          s += kaynak[i++];
        }
      }
      if (i >= n) throw new CMiniHata('Kapatılmamış metin sabiti: çift tırnak (") eksik.', satir);
      i++;
      jetonlar.push({ tur: 'METIN', deger: s, satir });
      continue;
    }

    const ucKarakter = kaynak.slice(i, i + 3);
    if (ucKarakter === '<<=' || ucKarakter === '>>=') {
      jetonlar.push({ tur: 'OP', deger: ucKarakter, satir });
      i += 3;
      continue;
    }

    const ikiKarakter = kaynak.slice(i, i + 2);
    if (['++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '==', '!=', '<=', '>=', '&&', '||', '<<', '>>', '->'].includes(ikiKarakter)) {
      jetonlar.push({ tur: 'OP', deger: ikiKarakter, satir });
      i += 2;
      continue;
    }

    if ('+-*/%=<>!&|^~?:;,()[]{}.'.includes(c)) {
      jetonlar.push({ tur: 'OP', deger: c, satir });
      i++;
      continue;
    }

    throw new CMiniHata(`Geçersiz karakter: '${c}'`, satir);
  }

  jetonlar.push({ tur: 'SON', deger: 'dosya sonu', satir });
  return jetonlar;
}

function tipBoyutVeHiza(tip, isaretci = 0, yapilar = null) {
  if (isaretci > 0 || (typeof tip === 'string' && tip.endsWith('*'))) {
    return { boyut: 8, hiza: 8 };
  }
  if (typeof tip === 'string' && tip.startsWith('struct ')) {
    const yapiAd = tip.slice(7).trim();
    const yapi = yapilar && yapilar.get(yapiAd);
    if (!yapi || !yapi.uyeler) return { boyut: 4, hiza: 4 };
    let ofset = 0;
    let maxHiza = 1;
    for (const u of yapi.uyeler) {
      const { boyut: elBoyut, hiza: elHiza } = tipBoyutVeHiza(u.tip, u.isaretci || 0, yapilar);
      let adet = 1;
      if (u.boyutlar && u.boyutlar.length > 0) {
        for (const b of u.boyutlar) adet *= (typeof b === 'number' ? b : 1);
      }
      if (ofset % elHiza !== 0) ofset += elHiza - (ofset % elHiza);
      ofset += elBoyut * adet;
      if (elHiza > maxHiza) maxHiza = elHiza;
    }
    if (ofset % maxHiza !== 0) ofset += maxHiza - (ofset % maxHiza);
    return { boyut: ofset || 1, hiza: maxHiza };
  }
  if (tip === 'char' || tip === 'unsigned char') return { boyut: 1, hiza: 1 };
  if (tip === 'short' || tip === 'unsigned short') return { boyut: 2, hiza: 2 };
  if (tip === 'double' || tip === 'long long' || tip === 'unsigned long long') return { boyut: 8, hiza: 8 };
  return { boyut: 4, hiza: 4 };
}

function tipBoyutu(tip, isaretci = 0, yapilar = null) {
  return tipBoyutVeHiza(tip, isaretci, yapilar).boyut;
}

function derle(kaynak) {
  const jetonlar = parcala(kaynak);
  const uyarilar = [];
  const typedefler = new Map();
  const enumSabitleri = new Map();
  const yapilar = new Map();
  let anonimSayac = 0;
  let p = 0;

  function bak(k = 0) {
    return jetonlar[Math.min(p + k, jetonlar.length - 1)];
  }
  function ilerle() {
    return jetonlar[p++];
  }
  function esles(deger) {
    if (bak().deger === deger) {
      p++;
      return true;
    }
    return false;
  }
  function bekle(deger) {
    const j = bak();
    if (j.deger !== deger) {
      if (deger === ';') {
        const satir = p > 0 ? jetonlar[p - 1].satir : j.satir;
        throw new CMiniHata('Satır sonunda noktalı virgül (;) unutulmuş olabilir.', satir);
      }
      if (deger === ')') {
        const satir = p > 0 ? jetonlar[p - 1].satir : j.satir;
        throw new CMiniHata('Parantez kapanmamış: ")" eksik olabilir.', satir);
      }
      if (deger === '}') {
        throw new CMiniHata('Süslü parantez ({) kapatılmamış: bir "}" eksik.', j.satir);
      }
      throw new CMiniHata(`'${deger}' bekleniyordu`, j.satir);
    }
    return ilerle();
  }
  function adBekle() {
    const j = bak();
    if (j.tur !== 'AD') throw new CMiniHata(`Değişken veya fonksiyon adı bekleniyordu, '${j.deger}' bulundu`, j.satir);
    return ilerle();
  }
  function tipBaslangiciMi(j = bak()) {
    if (j.tur === 'ANAHTAR') {
      return TIPLER.has(j.deger) || j.deger === 'const' || j.deger === 'static' || j.deger === 'enum' || j.deger === 'struct' || j.deger === 'union';
    }
    return j.tur === 'AD' && typedefler.has(j.deger);
  }

  function sabitTamSayiHesapla(dugum) {
    if (!dugum) return 0;
    if (dugum.tur === 'Sayi') return Number(dugum.deger) | 0;
    if (dugum.tur === 'BoyutTip') return tipBoyutu(dugum.bazTip || dugum.tip, dugum.isaretci || 0, yapilar);
    if (dugum.tur === 'Tekli') {
      const v = sabitTamSayiHesapla(dugum.ifade);
      if (dugum.op === '-') return -v | 0;
      if (dugum.op === '+') return v | 0;
      if (dugum.op === '~') return ~v;
      if (dugum.op === '!') return v ? 0 : 1;
    }
    if (dugum.tur === 'Ikili') {
      const a = sabitTamSayiHesapla(dugum.sol);
      const b = sabitTamSayiHesapla(dugum.sag);
      if (dugum.op === '+') return (a + b) | 0;
      if (dugum.op === '-') return (a - b) | 0;
      if (dugum.op === '*') return Math.imul(a, b);
      if (dugum.op === '/' && b !== 0) return (a / b) | 0;
      if (dugum.op === '%' && b !== 0) return (a % b) | 0;
      if (dugum.op === '<<') return a << b;
      if (dugum.op === '>>') return a >> b;
      if (dugum.op === '|') return a | b;
      if (dugum.op === '&') return a & b;
      if (dugum.op === '^') return a ^ b;
    }
    return 0;
  }

  function enumOku() {
    ilerle(); // 'enum'
    if (bak().tur === 'AD') ilerle();
    if (esles('{')) {
      let sayac = 0;
      while (bak().tur !== 'SON' && bak().deger !== '}') {
        const adJ = adBekle();
        if (esles('=')) {
          sayac = sabitTamSayiHesapla(kosulIfadesi());
        }
        enumSabitleri.set(adJ.deger, sayac);
        sayac++;
        if (!esles(',')) break;
      }
      bekle('}');
    }
  }

  function structOku(satir) {
    ilerle(); // 'struct'
    let yapiAdi = null;
    if (bak().tur === 'AD') {
      yapiAdi = ilerle().deger;
    }
    if (esles('{')) {
      if (yapiAdi && !yapilar.has(yapiAdi)) {
        yapilar.set(yapiAdi, { tur: 'YapiTanimi', ad: yapiAdi, uyeler: [], satir });
      }
      const uyeler = [];
      while (bak().tur !== 'SON' && bak().deger !== '}') {
        const uBilgi = nitelikliTipOku();
        do {
          let uIsaretci = uBilgi.isaretci || 0;
          while (bak().tur === 'OP' && bak().deger === '*') {
            ilerle();
            uIsaretci++;
          }
          if (bak().deger === '(' && bak(1).deger === '*') {
            throw new CMiniHata('Fonksiyon işaretçileri bu sürümde henüz yok.', bak().satir);
          }
          if (uBilgi.tip === 'void' && uIsaretci > 0) {
            throw new CMiniHata('void* (genel işaretçi) bu sürümde henüz yok; somut bir işaretçi türü (örn. int*, char*) kullan.', bak().satir);
          }
          const uAd = adBekle();
          if (esles(':')) {
            throw new CMiniHata('Struct bit alanları (:) bu sürümde henüz yok.', uAd.satir);
          }
          const uBoyutlar = [];
          while (esles('[')) {
            uBoyutlar.push(sabitTamSayiHesapla(atamaIfadesi()));
            bekle(']');
          }
          uyeler.push({ ad: uAd.deger, tip: uBilgi.tip, boyutlar: uBoyutlar, isaretci: uIsaretci });
        } while (esles(','));
        bekle(';');
      }
      bekle('}');
      const yapiTanimi = { tur: 'YapiTanimi', ad: yapiAdi, uyeler, satir };
      if (yapiAdi) {
        yapilar.set(yapiAdi, yapiTanimi);
      }
      return { tip: yapiAdi ? `struct ${yapiAdi}` : null, yapiTanimi };
    }
    if (!yapiAdi) {
      throw new CMiniHata("struct tanımı için isim veya '{' bekleniyordu", satir);
    }
    return { tip: `struct ${yapiAdi}`, yapiTanimi: null };
  }

  function nitelikliTipOku() {
    let sabitMi = false, statikMi = false;
    let longSayisi = 0, shortMu = false, unsignedMi = false;
    let baz = null;
    let isaretci = 0;
    let yapiTanimi = null;

    while (tipBaslangiciMi()) {
      const j = bak();
      if (j.deger === 'union') {
        throw new CMiniHata('union bu sürümde henüz yok.', j.satir);
      }
      if (j.deger === 'struct') {
        const sBilgi = structOku(j.satir);
        baz = sBilgi.tip;
        yapiTanimi = sBilgi.yapiTanimi;
        continue;
      }
      if (j.deger === 'const') {
        ilerle();
        sabitMi = true;
        continue;
      }
      if (j.deger === 'static') {
        ilerle();
        statikMi = true;
        continue;
      }
      if (j.deger === 'enum') {
        enumOku();
        baz = 'int';
        continue;
      }
      if (j.tur === 'AD' && typedefler.has(j.deger)) {
        const td = typedefler.get(ilerle().deger);
        if (typeof td === 'object') {
          baz = td.tip;
          isaretci += td.isaretci || 0;
        } else {
          baz = td;
        }
        continue;
      }
      const ek = ilerle().deger;
      if (ek === 'long') longSayisi++;
      else if (ek === 'short') shortMu = true;
      else if (ek === 'unsigned') unsignedMi = true;
      else if (ek === 'signed') { /* varsayılan */ }
      else if (ek === 'double' || ek === 'float' || ek === 'char' || ek === 'void' || ek === 'int') {
        baz = ek;
      }
    }

    if (!baz && yapiTanimi && !eslesKontrolTypedef) {
      // Anonim struct: eğer hemen typedef adıyla isimlendirilmeyecekse geçici ad ver
    }

    let tip = baz || 'int';
    if (baz && baz.startsWith('struct ')) {
      tip = baz;
    } else if (baz === 'float' || baz === 'double' || baz === 'void') {
      tip = baz;
    } else if (baz === 'char') {
      tip = unsignedMi ? 'unsigned char' : 'char';
    } else if (shortMu) {
      tip = unsignedMi ? 'unsigned short' : 'short';
    } else if (longSayisi >= 2) {
      tip = unsignedMi ? 'unsigned long long' : 'long long';
    } else if (unsignedMi) {
      tip = 'unsigned';
    }

    return { tip, isaretci, sabitMi, statikMi, yapiTanimi };
  }

  let eslesKontrolTypedef = false;

  function tamTipOku() {
    const bilgi = nitelikliTipOku();
    let isaretci = bilgi.isaretci || 0;
    while (bak().tur === 'OP' && bak().deger === '*') {
      ilerle();
      isaretci++;
    }
    if (bak().deger === '(' && bak(1).deger === '*') {
      throw new CMiniHata('Fonksiyon işaretçileri bu sürümde henüz yok.', bak().satir);
    }
    if (bilgi.tip === 'void' && isaretci > 0) {
      throw new CMiniHata('void* (genel işaretçi) bu sürümde henüz yok; somut bir işaretçi türü (örn. int*, char*) kullan.', bak().satir);
    }
    const tamTip = bilgi.tip + '*'.repeat(isaretci);
    return { tip: bilgi.tip, isaretci, tamTip, sabitMi: bilgi.sabitMi, statikMi: bilgi.statikMi };
  }

  function tipOku() {
    return tamTipOku().tamTip;
  }

  function kosulAtamaKontrol(kosul) {
    function bul(d) {
      if (!d) return null;
      if (d.tur === 'Atama' && d.op === '=') return d;
      return bul(d.sol) || bul(d.sag) || bul(d.ifade) || bul(d.kosul);
    }
    const atama = bul(kosul);
    if (atama) {
      uyarilar.push({ satir: atama.satir, mesaj: 'Koşulun içinde = var. Karşılaştırmak için == kullanılır.' });
    }
  }

  function diziIlkDegerOku() {
    if (esles('{')) {
      const elemanlar = [];
      if (!esles('}')) {
        do {
          if (bak().deger === '}') break;
          elemanlar.push(diziIlkDegerOku());
        } while (esles(','));
        bekle('}');
      }
      return { tur: 'DiziIlk', elemanlar, satir: bak().satir };
    }
    return atamaIfadesi();
  }

  function degiskenTanimBilesenleriOku(tip, satir, sabitMi = false, statikMi = false, bazIsaretci = 0, yapiTanimi = null) {
    if (yapiTanimi && !yapiTanimi.ad) {
      const anonAd = '__anon_' + (++anonimSayac);
      yapiTanimi.ad = anonAd;
      yapilar.set(anonAd, yapiTanimi);
      tip = `struct ${anonAd}`;
    }
    const tanimlar = [];
    do {
      let isaretci = bazIsaretci;
      while (bak().tur === 'OP' && bak().deger === '*') {
        ilerle();
        isaretci++;
      }
      if (bak().deger === '(' && bak(1).deger === '*') {
        throw new CMiniHata('Fonksiyon işaretçileri bu sürümde henüz yok.', bak().satir);
      }
      if (tip === 'void' && isaretci > 0) {
        throw new CMiniHata('void* (genel işaretçi) bu sürümde henüz yok; somut bir işaretçi türü (örn. int*, char*) kullan.', bak().satir);
      }
      const adJ = adBekle();
      const boyutlar = [];
      while (esles('[')) {
        if (esles(']')) {
          boyutlar.push(null);
        } else {
          boyutlar.push(atamaIfadesi());
          bekle(']');
        }
      }
      let ilkDeger = null;
      if (esles('=')) {
        ilkDeger = (boyutlar.length > 0 || bak().deger === '{') ? diziIlkDegerOku() : atamaIfadesi();
      }
      tanimlar.push({ ad: adJ.deger, tip, isaretci, boyutlar, ilkDeger, sabitMi, statikMi, satir: adJ.satir });
    } while (esles(','));
    return { tur: 'Tanim', tanimlar, satir };
  }

  function typedefOku(satir) {
    eslesKontrolTypedef = true;
    const bilgi = nitelikliTipOku();
    eslesKontrolTypedef = false;
    do {
      let ptr = bilgi.isaretci || 0;
      while (bak().tur === 'OP' && bak().deger === '*') {
        ilerle();
        ptr++;
      }
      if (bak().deger === '(' && bak(1).deger === '*') {
        throw new CMiniHata('Fonksiyon işaretçileri bu sürümde henüz yok.', bak().satir);
      }
      const adJ = adBekle();
      if (bilgi.yapiTanimi && !bilgi.yapiTanimi.ad) {
        bilgi.yapiTanimi.ad = adJ.deger;
        bilgi.tip = `struct ${adJ.deger}`;
        yapilar.set(adJ.deger, bilgi.yapiTanimi);
      }
      if (bilgi.tip === 'void' && ptr > 0) {
        throw new CMiniHata('void* (genel işaretçi) bu sürümde henüz yok; somut bir işaretçi türü (örn. int*, char*) kullan.', adJ.satir);
      }
      typedefler.set(adJ.deger, { tip: bilgi.tip, isaretci: ptr });
    } while (esles(','));
    bekle(';');
    return bilgi.yapiTanimi || { tur: 'Bos', satir };
  }

  function ustDuzeyOku() {
    const j = bak();
    if (j.deger === 'union') throw new CMiniHata('union bu sürümde henüz yok.', j.satir);
    if (esles('typedef')) return typedefOku(j.satir);

    let bilgi = { tip: 'int', isaretci: 0, sabitMi: false, statikMi: false, yapiTanimi: null };
    if (tipBaslangiciMi()) {
      bilgi = nitelikliTipOku();
      if (esles(';')) return bilgi.yapiTanimi || { tur: 'Bos', satir: j.satir };
    } else if (j.tur === 'AD' && bak(1).deger === '(') {
      bilgi = { tip: 'int', isaretci: 0, sabitMi: false, statikMi: false, yapiTanimi: null };
    } else {
      throw new CMiniHata(`Tanım bekleniyordu, '${j.deger}' bulundu`, j.satir);
    }

    let yildizSayisi = 0;
    while (bak(yildizSayisi).tur === 'OP' && bak(yildizSayisi).deger === '*') {
      yildizSayisi++;
    }
    if (bak(yildizSayisi).deger === '(' && bak(yildizSayisi + 1).deger === '*') {
      throw new CMiniHata('Fonksiyon işaretçileri bu sürümde henüz yok.', bak(yildizSayisi).satir);
    }

    const tip = bilgi.tip;
    if (bak(yildizSayisi).tur === 'AD' && bak(yildizSayisi + 1).deger === '(') {
      p += yildizSayisi;
      const donusIsaretci = (bilgi.isaretci || 0) + yildizSayisi;
      if (tip === 'void' && donusIsaretci > 0) {
        throw new CMiniHata('void* (genel işaretçi) bu sürümde henüz yok; somut bir işaretçi türü (örn. int*, char*) kullan.', j.satir);
      }
      const adJ = ilerle();
      bekle('(');
      const parametreler = [];
      if (!esles(')')) {
        if (bak().deger === 'void' && bak(1).deger === ')') {
          ilerle();
          bekle(')');
        } else {
          do {
            if (!tipBaslangiciMi()) throw new CMiniHata('Parametre tipi bekleniyordu', bak().satir);
            const pBilgi = nitelikliTipOku();
            let pIsaretci = pBilgi.isaretci || 0;
            while (bak().tur === 'OP' && bak().deger === '*') {
              ilerle();
              pIsaretci++;
            }
            if (bak().deger === '(' && bak(1).deger === '*') {
              throw new CMiniHata('Fonksiyon işaretçileri bu sürümde henüz yok.', bak().satir);
            }
            if (pBilgi.tip === 'void' && pIsaretci > 0) {
              throw new CMiniHata('void* (genel işaretçi) bu sürümde henüz yok; somut bir işaretçi türü (örn. int*, char*) kullan.', bak().satir);
            }
            let pAd = null;
            let diziMi = false;
            const pBoyutlar = [];
            if (bak().tur === 'AD') {
              pAd = ilerle().deger;
            }
            while (esles('[')) {
              diziMi = true;
              if (!esles(']')) {
                pBoyutlar.push(atamaIfadesi());
                bekle(']');
              } else {
                pBoyutlar.push(null);
              }
            }
            parametreler.push({ ad: pAd, tip: pBilgi.tip, isaretci: pIsaretci, diziMi, boyutlar: pBoyutlar, sabitMi: pBilgi.sabitMi });
          } while (esles(','));
          bekle(')');
        }
      }
      if (esles(';')) {
        return { tur: 'Prototip', ad: adJ.deger, donusTipi: tip, isaretci: donusIsaretci, parametreler, satir: adJ.satir };
      }
      const govde = blokOku();
      return { tur: 'Fonksiyon', ad: adJ.deger, donusTipi: tip, isaretci: donusIsaretci, parametreler, govde, satir: adJ.satir };
    }

    const tanim = degiskenTanimBilesenleriOku(tip, j.satir, bilgi.sabitMi, bilgi.statikMi, bilgi.isaretci || 0, bilgi.yapiTanimi);
    bekle(';');
    return tanim;
  }

  function blokOku() {
    const bas = bekle('{');
    const deyimler = [];
    while (bak().tur !== 'SON' && bak().deger !== '}') {
      deyimler.push(deyimOku());
    }
    bekle('}');
    return { tur: 'Blok', deyimler, satir: bas.satir };
  }

  function deyimOku() {
    const j = bak();
    if (j.deger === '{') return blokOku();
    if (esles(';')) return { tur: 'Bos', satir: j.satir };
    if (j.deger === 'union') throw new CMiniHata('union bu sürümde henüz yok.', j.satir);
    if (esles('typedef')) return typedefOku(j.satir);

    if (tipBaslangiciMi()) {
      const bilgi = nitelikliTipOku();
      if (esles(';')) return bilgi.yapiTanimi || { tur: 'Bos', satir: j.satir };
      const tanim = degiskenTanimBilesenleriOku(bilgi.tip, j.satir, bilgi.sabitMi, bilgi.statikMi, bilgi.isaretci || 0, bilgi.yapiTanimi);
      bekle(';');
      return tanim;
    }

    if (esles('if')) {
      bekle('(');
      const kosul = ifadeOku();
      kosulAtamaKontrol(kosul);
      bekle(')');
      if (bak().deger === ';') {
        uyarilar.push({ satir: bak().satir, mesaj: 'Koşuldan hemen sonra ; var, bu yüzden if/while/for hiçbir şey yapmıyor.' });
      }
      const dogruKol = deyimOku();
      const yanlisKol = esles('else') ? deyimOku() : null;
      return { tur: 'Eger', kosul, dogruKol, yanlisKol, satir: j.satir };
    }

    if (esles('while')) {
      bekle('(');
      const kosul = ifadeOku();
      kosulAtamaKontrol(kosul);
      bekle(')');
      if (bak().deger === ';') {
        uyarilar.push({ satir: bak().satir, mesaj: 'Koşuldan hemen sonra ; var, bu yüzden if/while/for hiçbir şey yapmıyor.' });
      }
      const govde = deyimOku();
      return { tur: 'Ikensel', kosul, govde, satir: j.satir };
    }

    if (esles('do')) {
      const govde = deyimOku();
      const wJ = bekle('while');
      bekle('(');
      const kosul = ifadeOku();
      kosulAtamaKontrol(kosul);
      bekle(')');
      bekle(';');
      return { tur: 'YapIken', govde, kosul, kosulSatir: wJ.satir, satir: j.satir };
    }

    if (esles('for')) {
      bekle('(');
      let baslangic = null;
      if (!esles(';')) {
        if (tipBaslangiciMi()) {
          const bilgi = nitelikliTipOku();
          baslangic = degiskenTanimBilesenleriOku(bilgi.tip, bak().satir, bilgi.sabitMi, bilgi.statikMi, bilgi.isaretci || 0, bilgi.yapiTanimi);
          bekle(';');
        } else {
          baslangic = { tur: 'IfadeDeyimi', ifade: ifadeOku(), satir: bak().satir };
          bekle(';');
        }
      }
      let kosul = null;
      const kosulSatir = bak().satir;
      if (!esles(';')) {
        kosul = ifadeOku();
        kosulAtamaKontrol(kosul);
        bekle(';');
      }
      let artim = null;
      if (!esles(')')) {
        artim = ifadeOku();
        bekle(')');
      }
      if (bak().deger === ';') {
        uyarilar.push({ satir: bak().satir, mesaj: 'Koşuldan hemen sonra ; var, bu yüzden if/while/for hiçbir şey yapmıyor.' });
      }
      const govde = deyimOku();
      return { tur: 'DonguFor', baslangic, kosul, kosulSatir, artim, govde, satir: j.satir };
    }

    if (esles('switch')) {
      bekle('(');
      const ifade = ifadeOku();
      bekle(')');
      bekle('{');
      const kollar = [];
      let aktifKol = null;
      while (bak().tur !== 'SON' && bak().deger !== '}') {
        if (esles('case')) {
          const deger = kosulIfadesi();
          bekle(':');
          aktifKol = { tur: 'case', deger, deyimler: [] };
          kollar.push(aktifKol);
        } else if (esles('default')) {
          bekle(':');
          aktifKol = { tur: 'default', deger: null, deyimler: [] };
          kollar.push(aktifKol);
        } else {
          if (!aktifKol) throw new CMiniHata('switch içinde case veya default bekleniyordu', bak().satir);
          aktifKol.deyimler.push(deyimOku());
        }
      }
      bekle('}');
      return { tur: 'Secim', ifade, kollar, satir: j.satir };
    }

    if (esles('break')) {
      bekle(';');
      return { tur: 'Kir', satir: j.satir };
    }

    if (esles('continue')) {
      bekle(';');
      return { tur: 'Devam', satir: j.satir };
    }

    if (esles('return')) {
      let ifade = null;
      if (!esles(';')) {
        ifade = ifadeOku();
        bekle(';');
      }
      return { tur: 'Don', ifade, satir: j.satir };
    }

    const ifade = ifadeOku();
    bekle(';');
    return { tur: 'IfadeDeyimi', ifade, satir: j.satir };
  }

  function ifadeOku() {
    let sol = atamaIfadesi();
    while (esles(',')) {
      const satir = bak().satir;
      const sag = atamaIfadesi();
      sol = { tur: 'Virgul', sol, sag, satir };
    }
    return sol;
  }

  function atamaIfadesi() {
    const sol = kosulIfadesi();
    const j = bak();
    if (['=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>='].includes(j.deger)) {
      ilerle();
      const sag = atamaIfadesi();
      return { tur: 'Atama', op: j.deger, sol, sag, satir: j.satir };
    }
    return sol;
  }

  function kosulIfadesi() {
    const kosul = mantiksalVeya();
    if (esles('?')) {
      const dogru = ifadeOku();
      bekle(':');
      const yanlis = kosulIfadesi();
      return { tur: 'Uclu', kosul, dogru, yanlis, satir: kosul.satir };
    }
    return kosul;
  }

  function mantiksalVeya() {
    let sol = mantiksalVe();
    while (esles('||')) {
      const sag = mantiksalVe();
      sol = { tur: 'Mantiksal', op: '||', sol, sag, satir: sol.satir };
    }
    return sol;
  }

  function mantiksalVe() {
    let sol = bitVeya();
    while (esles('&&')) {
      const sag = bitVeya();
      sol = { tur: 'Mantiksal', op: '&&', sol, sag, satir: sol.satir };
    }
    return sol;
  }

  function bitVeya() {
    let sol = bitOzelVeya();
    while (esles('|')) {
      const sag = bitOzelVeya();
      sol = { tur: 'Ikili', op: '|', sol, sag, satir: sol.satir };
    }
    return sol;
  }

  function bitOzelVeya() {
    let sol = bitVe();
    while (esles('^')) {
      const sag = bitVe();
      sol = { tur: 'Ikili', op: '^', sol, sag, satir: sol.satir };
    }
    return sol;
  }

  function bitVe() {
    let sol = esitlikIfadesi();
    while (esles('&')) {
      const sag = esitlikIfadesi();
      sol = { tur: 'Ikili', op: '&', sol, sag, satir: sol.satir };
    }
    return sol;
  }

  function esitlikIfadesi() {
    let sol = karsilastirmaIfadesi();
    while (bak().deger === '==' || bak().deger === '!=') {
      const op = ilerle().deger;
      const sag = karsilastirmaIfadesi();
      sol = { tur: 'Ikili', op, sol, sag, satir: sol.satir };
    }
    return sol;
  }

  function karsilastirmaIfadesi() {
    let sol = kaydirmaIfadesi();
    while (['<', '>', '<=', '>='].includes(bak().deger)) {
      const op = ilerle().deger;
      const sag = kaydirmaIfadesi();
      sol = { tur: 'Ikili', op, sol, sag, satir: sol.satir };
    }
    return sol;
  }

  function kaydirmaIfadesi() {
    let sol = toplamaIfadesi();
    while (bak().deger === '<<' || bak().deger === '>>') {
      const op = ilerle().deger;
      const sag = toplamaIfadesi();
      sol = { tur: 'Ikili', op, sol, sag, satir: sol.satir };
    }
    return sol;
  }

  function toplamaIfadesi() {
    let sol = carpmaIfadesi();
    while (bak().deger === '+' || bak().deger === '-') {
      const op = ilerle().deger;
      const sag = carpmaIfadesi();
      sol = { tur: 'Ikili', op, sol, sag, satir: sol.satir };
    }
    return sol;
  }

  function carpmaIfadesi() {
    let sol = tekliIfade();
    while ((bak().tur === 'OP' && bak().deger === '*') || bak().deger === '/' || bak().deger === '%') {
      const op = ilerle().deger;
      const sag = tekliIfade();
      sol = { tur: 'Ikili', op, sol, sag, satir: sol.satir };
    }
    return sol;
  }

  function tekliIfade() {
    const j = bak();
    if (j.tur === 'OP' && j.deger === '*') {
      ilerle();
      return { tur: 'Tekli', op: '*', ifade: tekliIfade(), satir: j.satir };
    }
    if (j.deger === '++' || j.deger === '--') {
      ilerle();
      return { tur: 'OnEk', op: j.deger, hedef: tekliIfade(), satir: j.satir };
    }
    if (['+', '-', '!', '~'].includes(j.deger)) {
      ilerle();
      return { tur: 'Tekli', op: j.deger, ifade: tekliIfade(), satir: j.satir };
    }
    if (j.deger === '&') {
      ilerle();
      return { tur: 'Adres', hedef: tekliIfade(), satir: j.satir };
    }
    if (j.deger === 'sizeof') {
      ilerle();
      if (esles('(')) {
        if (tipBaslangiciMi()) {
          const tBilgi = tamTipOku();
          bekle(')');
          return { tur: 'BoyutTip', tip: tBilgi.tamTip, bazTip: tBilgi.tip, isaretci: tBilgi.isaretci, satir: j.satir };
        }
        const ifade = ifadeOku();
        bekle(')');
        return { tur: 'BoyutIfade', ifade, satir: j.satir };
      }
      return { tur: 'BoyutIfade', ifade: tekliIfade(), satir: j.satir };
    }
    if (j.deger === '(' && tipBaslangiciMi(bak(1))) {
      ilerle();
      const tBilgi = tamTipOku();
      bekle(')');
      return { tur: 'TipDonusumu', hedefTip: tBilgi.tamTip, bazTip: tBilgi.tip, isaretci: tBilgi.isaretci, ifade: tekliIfade(), satir: j.satir };
    }
    return sonEkIfade();
  }

  function sonEkIfade() {
    let ifade = birincilIfade();
    while (true) {
      if (esles('[')) {
        const indis = ifadeOku();
        bekle(']');
        ifade = { tur: 'DiziErisim', dizi: ifade, indis, satir: ifade.satir };
      } else if (esles('(')) {
        const argumanlar = [];
        if (!esles(')')) {
          do {
            argumanlar.push(atamaIfadesi());
          } while (esles(','));
          bekle(')');
        }
        if (ifade.tur !== 'Degisken') throw new CMiniHata('Fonksiyon adı bekleniyordu', ifade.satir);
        ifade = { tur: 'Cagri', ad: ifade.ad, argumanlar, satir: ifade.satir };
      } else if (esles('.')) {
        const uyeAd = adBekle();
        ifade = { tur: 'Uye', nesne: ifade, ad: uyeAd.deger, ok: false, satir: uyeAd.satir };
      } else if (esles('->')) {
        const uyeAd = adBekle();
        ifade = { tur: 'Uye', nesne: ifade, ad: uyeAd.deger, ok: true, satir: uyeAd.satir };
      } else if (bak().deger === '++' || bak().deger === '--') {
        const op = ilerle().deger;
        ifade = { tur: 'SonEk', op, hedef: ifade, satir: ifade.satir };
      } else {
        break;
      }
    }
    return ifade;
  }

  function birincilIfade() {
    const j = bak();
    if (j.tur === 'SAYI') {
      ilerle();
      return { tur: 'Sayi', deger: j.deger, veriTipi: j.bilgi, satir: j.satir };
    }
    if (j.tur === 'METIN') {
      ilerle();
      let metin = j.deger;
      while (bak().tur === 'METIN') metin += ilerle().deger;
      return { tur: 'Metin', deger: metin, satir: j.satir };
    }
    if (j.tur === 'AD') {
      ilerle();
      if (enumSabitleri.has(j.deger)) {
        return { tur: 'Sayi', deger: enumSabitleri.get(j.deger), veriTipi: 'int', satir: j.satir };
      }
      return { tur: 'Degisken', ad: j.deger, satir: j.satir };
    }
    if (esles('(')) {
      const ic = ifadeOku();
      bekle(')');
      return ic;
    }
    throw new CMiniHata(`İfade bekleniyordu, '${j.deger}' bulundu`, j.satir);
  }

  const bildirimler = [];
  while (bak().tur !== 'SON') {
    const b = ustDuzeyOku();
    if (b.tur !== 'Bos') bildirimler.push(b);
  }
  return { tur: 'Program', bildirimler, uyarilar, yapilar };
}

function bigInte(d) {
  if (typeof d === 'bigint') return d;
  if (typeof d === 'number') return BigInt(Math.trunc(d));
  return BigInt(d || 0);
}

function altmisDortBitMi(tip) {
  return tip === 'long long' || tip === 'unsigned long long';
}

function tipeDonustur(deger, tip) {
  if (tip === 'long long') return BigInt.asIntN(64, bigInte(deger));
  if (tip === 'unsigned long long') return BigInt.asUintN(64, bigInte(deger));
  const n = typeof deger === 'bigint' ? Number(deger) : Number(deger);
  if (tip === 'float') return Math.fround(n);
  if (tip === 'double') return n;
  if (tip === 'char') return ((n | 0) << 24) >> 24;
  if (tip === 'unsigned char') return (n | 0) & 0xff;
  if (tip === 'short') return ((n | 0) << 16) >> 16;
  if (tip === 'unsigned short') return (n | 0) & 0xffff;
  if (tip === 'unsigned' || tip === 'unsigned long') return n >>> 0;
  return n | 0;
}

function ondalikMi(tip) {
  return tip === 'float' || tip === 'double';
}

function charDizisiniMetneCevir(dizi, basIndis = 0) {
  let s = '';
  for (let i = basIndis; i < dizi.length; i++) {
    const k = dizi[i];
    if (!k) break;
    s += String.fromCharCode(Number(k) & 0xff);
  }
  return s;
}

function metniCharDizisineYaz(hedefDizi, metin, satir, ad) {
  if (metin.length + 1 > hedefDizi.length) {
    throw new CMiniHata(`Dizi sınırı aşıldı: ${ad}[${metin.length}]`, satir);
  }
  for (let i = 0; i < metin.length; i++) {
    hedefDizi[i] = metin.charCodeAt(i);
  }
  hedefDizi[metin.length] = 0;
}

function dogruMu(d) {
  if (d && d.__ptr) return !d.nullMu;
  return Boolean(d);
}

function metinIsaretcisiOlustur(metin) {
  return {
    __ptr: true,
    nullMu: false,
    PK: 'metin',
    metin,
    indis: 0,
    uzunluk: metin.length + 1,
    elemanTip: 'char',
    elemanIsaretci: 0,
    sabitMi: true
  };
}

function isaretciyeMetinYaz(hedef, metin, satir, ad) {
  if (hedef && hedef.__ptr) {
    if (hedef.nullMu) {
      throw new CMiniHata('Boş (NULL) işaretçinin gösterdiği yere erişilemez. İşaretçiye önce geçerli bir adres ver.', satir);
    }
    if (hedef.blok && hedef.blok.serbest) {
      throw new CMiniHata('Bu bellek zaten free ile serbest bırakılmış; artık kullanılamaz.', satir);
    }
    if (hedef.PK === 'metin') {
      throw new CMiniHata('Metin sabitinin içeriği değiştirilemez; değiştirmek için char s[] = "..." kullan.', satir);
    }
    if (hedef.sabitMi) {
      throw new CMiniHata(`'${hedef.ad || ad}' const olarak tanımlı, değiştirilemez.`, satir);
    }
    if (hedef.PK === 'dizi') {
      if (hedef.indis < 0 || hedef.indis + metin.length + 1 > hedef.uzunluk) {
        throw new CMiniHata(`Dizi sınırı aşıldı: ${hedef.ad || ad}[${hedef.indis + metin.length}]`, satir);
      }
      for (let i = 0; i < metin.length; i++) {
        hedef.dizi[hedef.indis + i] = metin.charCodeAt(i);
      }
      hedef.dizi[hedef.indis + metin.length] = 0;
      return;
    }
  }
  if (hedef && Array.isArray(hedef.deger)) {
    metniCharDizisineYaz(hedef.deger, metin, satir, ad);
    return;
  }
  if (Array.isArray(hedef)) {
    metniCharDizisineYaz(hedef, metin, satir, ad);
    return;
  }
  throw new CMiniHata('%s için char dizisi bekleniyordu', satir);
}

function diziDerinKopyala(dizi) {
  return dizi.map(el => {
    if (Array.isArray(el)) return diziDerinKopyala(el);
    if (el && el.__struct) return yapiKopyala(el);
    if (el && el.__ptr) return { ...el };
    return el;
  });
}

function yapiKopyala(st) {
  if (!st || !st.__struct) return st;
  const yeniAlanlar = {};
  for (const [k, v] of Object.entries(st.alanlar)) {
    let yeniDeger;
    if (v.boyutlar && v.boyutlar.length > 0) {
      yeniDeger = diziDerinKopyala(v.deger);
    } else if (v.deger && v.deger.__struct) {
      yeniDeger = yapiKopyala(v.deger);
    } else if (v.deger && v.deger.__ptr) {
      yeniDeger = { ...v.deger };
    } else {
      yeniDeger = v.deger;
    }
    yeniAlanlar[k] = {
      tip: v.tip,
      isaretci: v.isaretci || 0,
      boyutlar: v.boyutlar ? v.boyutlar.slice() : null,
      sabitMi: !!v.sabitMi,
      deger: yeniDeger
    };
  }
  return {
    __struct: true,
    yapiAdi: st.yapiAdi,
    tip: st.tip,
    alanlar: yeniAlanlar
  };
}

const _nesneAdresleri = new WeakMap();
const _metinAdresleri = new Map();
let _sonrakiSahteAdres = 0x1000;

function sahteAdresHesapla(ptr) {
  if (!ptr || ptr === 0 || ptr === 0n || (ptr.__ptr && ptr.nullMu)) return '0x0';
  if (ptr && ptr.__ptr) {
    let baz = 0x1000;
    if (ptr.PK === 'metin') {
      if (!_metinAdresleri.has(ptr.metin)) {
        _metinAdresleri.set(ptr.metin, _sonrakiSahteAdres);
        _sonrakiSahteAdres += 0x1000;
      }
      baz = _metinAdresleri.get(ptr.metin);
    } else {
      const anahtar = ptr.PK === 'hucre' ? ptr.hucreHedef : ptr.dizi;
      if (anahtar && typeof anahtar === 'object') {
        if (!_nesneAdresleri.has(anahtar)) {
          _nesneAdresleri.set(anahtar, _sonrakiSahteAdres);
          _sonrakiSahteAdres += 0x1000;
        }
        baz = _nesneAdresleri.get(anahtar);
      }
    }
    const elBoyut = tipBoyutu(ptr.elemanTip || 'int', ptr.elemanIsaretci || 0);
    const adr = baz + (ptr.indis || 0) * elBoyut;
    return '0x' + (adr >>> 0).toString(16);
  }
  return '0x' + (Number(ptr) >>> 0).toString(16);
}

const _f64Buf = new ArrayBuffer(8);
const _f64View = new DataView(_f64Buf);

function ikiliAyristir(val) {
  _f64View.setFloat64(0, val, false);
  const bits = _f64View.getBigUint64(0, false);
  const neg = (bits >> 63n) !== 0n;
  const expBits = Number((bits >> 52n) & 0x7ffn);
  const mantBits = bits & 0xfffffffffffffn;
  if (expBits === 0 && mantBits === 0n) return { neg, sifir: true, mant: 0n, exp2: 0 };
  if (expBits === 0) return { neg, sifir: false, mant: mantBits, exp2: -1074 };
  return { neg, sifir: false, mant: (1n << 52n) | mantBits, exp2: expBits - 1075 };
}

function yuvarlaOnUssu(mant, exp2, k) {
  const e2 = exp2 + k;
  let N = mant, D = 1n;
  if (k >= 0) N *= 5n ** BigInt(k);
  else D *= 5n ** BigInt(-k);
  if (e2 >= 0) N <<= BigInt(e2);
  else D <<= BigInt(-e2);
  let q = N / D;
  const r2 = (N % D) * 2n;
  if (r2 > D || (r2 === D && (q & 1n) === 1n)) q += 1n;
  return q;
}

function cOndalikSabit(val, bas, kareBayrak = false) {
  const { sifir, mant, exp2 } = ikiliAyristir(val);
  if (sifir) {
    return bas > 0 ? '0.' + '0'.repeat(bas) : (kareBayrak ? '0.' : '0');
  }
  const q = yuvarlaOnUssu(mant, exp2, bas);
  if (bas === 0) return q.toString() + (kareBayrak ? '.' : '');
  const s = q.toString().padStart(bas + 1, '0');
  return s.slice(0, s.length - bas) + '.' + s.slice(s.length - bas);
}

function cUsselHesapla(val, bas) {
  const { sifir, mant, exp2 } = ikiliAyristir(val);
  if (sifir) return { qStr: '0'.repeat(bas + 1), e10: 0 };
  let e10 = Math.floor(Math.log10(Math.abs(val)));
  let q = yuvarlaOnUssu(mant, exp2, bas - e10);
  const ustSinir = 10n ** BigInt(bas + 1);
  const altSinir = 10n ** BigInt(bas);
  if (q >= ustSinir) {
    e10++;
    q = yuvarlaOnUssu(mant, exp2, bas - e10);
  } else if (q < altSinir) {
    e10--;
    q = yuvarlaOnUssu(mant, exp2, bas - e10);
    if (q >= ustSinir) {
      e10++;
      q = altSinir;
    }
  }
  return { qStr: q.toString().padStart(bas + 1, '0'), e10 };
}

function cOndalikBicimle(ham, tur, duyarlik, kareBayrak) {
  const val = Number(ham);
  if (Number.isNaN(val)) return tur === tur.toUpperCase() ? 'NAN' : 'nan';
  if (!Number.isFinite(val)) return (val < 0 ? '-' : '') + (tur === tur.toUpperCase() ? 'INF' : 'inf');
  const eksi = val < 0 || Object.is(val, -0) ? '-' : '';
  const mutlak = Math.abs(val);
  const altTur = tur.toLowerCase();

  if (altTur === 'f') {
    const bas = duyarlik !== null ? duyarlik : 6;
    return eksi + cOndalikSabit(mutlak, bas, kareBayrak);
  }

  if (altTur === 'e') {
    const bas = duyarlik !== null ? duyarlik : 6;
    const { qStr, e10 } = cUsselHesapla(mutlak, bas);
    const kesir = bas > 0 ? '.' + qStr.slice(1) : (kareBayrak ? '.' : '');
    const harf = tur === 'E' ? 'E' : 'e';
    const usIsaret = e10 >= 0 ? '+' : '-';
    return eksi + qStr[0] + kesir + harf + usIsaret + String(Math.abs(e10)).padStart(2, '0');
  }

  // %g / %G
  const P = duyarlik === null ? 6 : (duyarlik === 0 ? 1 : duyarlik);
  const { qStr, e10 } = cUsselHesapla(mutlak, P - 1);
  if (e10 >= -4 && e10 < P) {
    const bas = P - 1 - e10;
    let s = cOndalikSabit(mutlak, bas, kareBayrak);
    if (!kareBayrak && s.includes('.')) {
      s = s.replace(/0+$/, '').replace(/\.$/, '');
    }
    return eksi + s;
  } else {
    let kesir = qStr.slice(1);
    if (!kareBayrak) kesir = kesir.replace(/0+$/, '');
    const noktaKesir = kesir.length > 0 ? '.' + kesir : (kareBayrak ? '.' : '');
    const harf = tur === 'G' ? 'E' : 'e';
    const usIsaret = e10 >= 0 ? '+' : '-';
    return eksi + qStr[0] + noktaKesir + harf + usIsaret + String(Math.abs(e10)).padStart(2, '0');
  }
}

function printfBicimle(bicim, arglar, satir = 1) {
  let sonuc = '', ai = 0, i = 0;
  while (i < bicim.length) {
    if (bicim[i] !== '%') {
      sonuc += bicim[i++];
      continue;
    }
    i++;
    if (bicim[i] === '%') {
      sonuc += '%';
      i++;
      continue;
    }
    let solaYasla = false, sifirDolgu = false, artiGoster = false, boslukGoster = false, kareBayrak = false;
    while (i < bicim.length && '-0+ #'.includes(bicim[i])) {
      if (bicim[i] === '-') solaYasla = true;
      else if (bicim[i] === '0') sifirDolgu = true;
      else if (bicim[i] === '+') artiGoster = true;
      else if (bicim[i] === ' ') boslukGoster = true;
      else if (bicim[i] === '#') kareBayrak = true;
      i++;
    }
    let genislik = 0;
    if (bicim[i] === '*') {
      i++;
      genislik = Number(arglar[ai++]) | 0;
      if (genislik < 0) {
        solaYasla = true;
        genislik = -genislik;
      }
    } else {
      let genislikStr = '';
      while (i < bicim.length && bicim[i] >= '0' && bicim[i] <= '9') genislikStr += bicim[i++];
      genislik = genislikStr ? parseInt(genislikStr, 10) : 0;
    }

    let duyarlik = null;
    if (bicim[i] === '.') {
      i++;
      if (bicim[i] === '*') {
        i++;
        const d = Number(arglar[ai++]) | 0;
        duyarlik = d >= 0 ? d : null;
      } else {
        let dStr = '';
        while (i < bicim.length && bicim[i] >= '0' && bicim[i] <= '9') dStr += bicim[i++];
        duyarlik = dStr ? parseInt(dStr, 10) : 0;
      }
    }
    let uzunluk = '';
    if (bicim[i] === 'l' && bicim[i + 1] === 'l') { uzunluk = 'll'; i += 2; }
    else if (bicim[i] === 'h' && bicim[i + 1] === 'h') { uzunluk = 'hh'; i += 2; }
    else if (i < bicim.length && 'lhLzjt'.includes(bicim[i])) { uzunluk = bicim[i++]; }

    const tur = bicim[i++] || '';
    const ham = arglar[ai++];
    let parca = '';

    if (tur === 'd' || tur === 'i') {
      if (uzunluk === 'll' || typeof ham === 'bigint') {
        parca = BigInt.asIntN(64, bigInte(ham)).toString(10);
      } else if (uzunluk === 'h') {
        parca = String(((Number(ham) | 0) << 16) >> 16);
      } else if (uzunluk === 'hh') {
        parca = String(((Number(ham) | 0) << 24) >> 24);
      } else {
        parca = String(Number(ham) | 0);
      }
    } else if (tur === 'u') {
      if (uzunluk === 'll' || typeof ham === 'bigint') {
        parca = BigInt.asUintN(64, bigInte(ham)).toString(10);
      } else if (uzunluk === 'h') {
        parca = String((Number(ham) | 0) & 0xffff);
      } else if (uzunluk === 'hh') {
        parca = String((Number(ham) | 0) & 0xff);
      } else {
        parca = String(Number(ham) >>> 0);
      }
    } else if (tur === 'o') {
      if (uzunluk === 'll' || typeof ham === 'bigint') {
        parca = BigInt.asUintN(64, bigInte(ham)).toString(8);
      } else {
        parca = (Number(ham) >>> 0).toString(8);
      }
      if (kareBayrak && parca[0] !== '0') parca = '0' + parca;
    } else if (tur === 'x' || tur === 'X') {
      if (uzunluk === 'll' || typeof ham === 'bigint') {
        parca = BigInt.asUintN(64, bigInte(ham)).toString(16);
      } else {
        parca = (Number(ham) >>> 0).toString(16);
      }
      if (kareBayrak && parca !== '0') parca = '0x' + parca;
      if (tur === 'X') parca = parca.toUpperCase();
    } else if (tur === 'p') {
      parca = sahteAdresHesapla(ham);
    } else if ('fFeEgG'.includes(tur)) {
      parca = cOndalikBicimle(ham, tur, duyarlik, kareBayrak);
    } else if (tur === 'c') {
      parca = String.fromCharCode((Number(ham) | 0) & 0xff);
    } else if (tur === 's') {
      parca = metinCikar(ham, satir);
      if (duyarlik !== null) parca = parca.slice(0, duyarlik);
    } else {
      parca = String(ham);
    }

    if ('di'.includes(tur) && duyarlik !== null) {
      sifirDolgu = false;
      const eksi = parca.startsWith('-');
      const rakamlar = eksi ? parca.slice(1) : parca;
      const dRakam = (duyarlik === 0 && rakamlar === '0') ? '' : rakamlar.padStart(duyarlik, '0');
      parca = (eksi ? '-' : '') + dRakam;
    }

    if ('difFeEgG'.includes(tur) && !parca.startsWith('-')) {
      if (artiGoster) parca = '+' + parca;
      else if (boslukGoster) parca = ' ' + parca;
    }

    if (genislik > parca.length) {
      const fark = genislik - parca.length;
      if (solaYasla) {
        parca = parca + ' '.repeat(fark);
      } else if (sifirDolgu && 'diuoxXfFeEgG'.includes(tur)) {
        if (parca[0] === '-' || parca[0] === '+' || parca[0] === ' ') {
          parca = parca[0] + '0'.repeat(fark) + parca.slice(1);
        } else {
          parca = '0'.repeat(fark) + parca;
        }
      } else {
        parca = ' '.repeat(fark) + parca;
      }
    }
    sonuc += parca;
  }
  return sonuc;
}

class DonusSinyali {
  constructor(deger, tip, isaretci = 0) {
    this.deger = deger;
    this.tip = tip;
    this.isaretci = isaretci;
  }
}
class KirSinyali {}
class DevamSinyali {}
class CikisSinyali {
  constructor(kod) {
    this.kod = kod;
  }
}

function metinCikar(d, satir = 1) {
  if (typeof d === 'string') return d;
  if (d && d.__ptr) {
    if (d.nullMu) {
      throw new CMiniHata('Boş (NULL) işaretçinin gösterdiği yere erişilemez. İşaretçiye önce geçerli bir adres ver.', satir);
    }
    if (d.blok && d.blok.serbest) {
      throw new CMiniHata('Bu bellek zaten free ile serbest bırakılmış; artık kullanılamaz.', satir);
    }
    if (d.PK === 'metin') {
      if (d.indis < 0 || d.indis > d.metin.length) {
        throw new CMiniHata(`Dizi sınırı aşıldı: İşaretçi dizinin dışına çıktı: metinde ${d.metin.length} karakter var, ama ${d.indis + 1}. elemana erişilmeye çalışıldı.`, satir);
      }
      return d.metin.slice(d.indis);
    }
    if (d.PK === 'dizi') {
      if (d.indis < 0 || d.indis >= d.uzunluk) {
        throw new CMiniHata(`Dizi sınırı aşıldı: İşaretçi dizinin dışına çıktı: dizide ${d.uzunluk} eleman var, ama ${d.indis + 1}. elemana erişilmeye çalışıldı.`, satir);
      }
      return charDizisiniMetneCevir(d.dizi, d.indis);
    }
  }
  if (d && Array.isArray(d.deger)) return charDizisiniMetneCevir(d.deger);
  if (Array.isArray(d)) return charDizisiniMetneCevir(d);
  return String(d || '');
}

function ifadeMetniKisa(dugum) {
  if (!dugum) return '';
  if (dugum.tur === 'Degisken') return dugum.ad;
  if (dugum.tur === 'Uye') return `${ifadeMetniKisa(dugum.nesne)}${dugum.ok ? '->' : '.'}${dugum.ad}`;
  if (dugum.tur === 'DiziErisim') return `${ifadeMetniKisa(dugum.dizi)}[...]`;
  if (dugum.tur === 'Tekli' && dugum.op === '*') return `*${ifadeMetniKisa(dugum.ifade)}`;
  return 'ifade';
}

function* calistir(ast, secenekler = {}) {
  const adimSiniri = secenekler.adimSiniri || 200000;
  const ayrinti = !!secenekler.ayrinti; // izleme ekranı için: adımda çağrı listesi ve değişken adresleri de verilir
  const cagriEtiketleri = [];
  let adimSayisi = 0;
  let rastgeleTohum = 1;
  let girdiTamponu = '';
  let blokSayaci = 0;

  const globalKapsam = new Map();
  const statikYereller = new Map();
  const fonksiyonlar = new Map();
  const yapilar = ast.yapilar ? new Map(ast.yapilar) : new Map();
  for (const b of ast.bildirimler) {
    if (b.tur === 'YapiTanimi' && b.ad) {
      yapilar.set(b.ad, b);
    }
  }
  const yigin = [];
  const fonkAdYigini = [];

  function aktifKapsamlar() {
    return yigin.length > 0 ? yigin[yigin.length - 1] : [];
  }

  function degiskenBul(ad) {
    const kapsamlar = aktifKapsamlar();
    for (let i = kapsamlar.length - 1; i >= 0; i--) {
      if (kapsamlar[i].has(ad)) return kapsamlar[i].get(ad);
    }
    if (globalKapsam.has(ad)) return globalKapsam.get(ad);
    return null;
  }

  function varsayilanElemanDegeri(tip, isaretci = 0, sifirla = true) {
    if (isaretci > 0) {
      return sifirla ? { __ptr: true, nullMu: true, elemanTip: tip, elemanIsaretci: isaretci - 1 } : undefined;
    }
    if (typeof tip === 'string' && tip.startsWith('struct ')) {
      return yapiOlustur(tip, sifirla);
    }
    return sifirla ? tipeDonustur(0, tip) : undefined;
  }

  function yapiOlustur(tip, sifirla = false) {
    const yapiAdi = tip.startsWith('struct ') ? tip.slice(7).trim() : tip;
    const yapi = yapilar.get(yapiAdi);
    if (!yapi) throw new CMiniHata(`'${yapiAdi}' yapısı tanımlı değil`, 1);
    const alanlar = {};
    for (const u of yapi.uyeler) {
      const uIsaretci = u.isaretci || 0;
      if (u.boyutlar && u.boyutlar.length === 1) {
        const n = u.boyutlar[0];
        const dizi = Array.from({ length: n }, () => varsayilanElemanDegeri(u.tip, uIsaretci, true));
        alanlar[u.ad] = { tip: u.tip, isaretci: uIsaretci, boyutlar: [n], sabitMi: false, deger: dizi };
      } else if (u.boyutlar && u.boyutlar.length === 2) {
        const [n0, n1] = u.boyutlar;
        const mat = Array.from({ length: n0 }, () => Array.from({ length: n1 }, () => varsayilanElemanDegeri(u.tip, uIsaretci, true)));
        alanlar[u.ad] = { tip: u.tip, isaretci: uIsaretci, boyutlar: [n0, n1], sabitMi: false, deger: mat };
      } else {
        let d;
        if (!uIsaretci && u.tip.startsWith('struct ')) {
          d = yapiOlustur(u.tip, sifirla);
        } else {
          d = varsayilanElemanDegeri(u.tip, uIsaretci, sifirla);
        }
        alanlar[u.ad] = { tip: u.tip, isaretci: uIsaretci, boyutlar: null, sabitMi: false, deger: d };
      }
    }
    return {
      __struct: true,
      yapiAdi,
      tip: `struct ${yapiAdi}`,
      alanlar
    };
  }

  function degerDonustur(deger, tip, isaretci = 0, satir = 1) {
    if (isaretci > 0) {
      if (deger === 0 || deger === 0n || deger === null || (deger && deger.__ptr && deger.nullMu)) {
        return { __ptr: true, nullMu: true, elemanTip: tip, elemanIsaretci: isaretci - 1 };
      }
      if (typeof deger === 'string') {
        return metinIsaretcisiOlustur(deger);
      }
      if (deger && deger.__ptr) {
        if (deger.blok && !deger.blok.tiplendi) {
          const elBoyut = tipBoyutu(tip, isaretci - 1, yapilar);
          const n = Math.max(1, Math.floor(deger.blok.bayt / elBoyut));
          deger.blok.elemanTip = tip;
          deger.blok.elemanIsaretci = isaretci - 1;
          deger.blok.uzunluk = n;
          deger.blok.dizi = Array.from({ length: n }, () => varsayilanElemanDegeri(tip, isaretci - 1, true));
          deger.blok.tiplendi = true;
          return {
            ...deger,
            dizi: deger.blok.dizi,
            uzunluk: n,
            elemanTip: tip,
            elemanIsaretci: isaretci - 1
          };
        }
        return { ...deger };
      }
      return { __ptr: true, nullMu: true, elemanTip: tip, elemanIsaretci: isaretci - 1 };
    }
    if (typeof tip === 'string' && tip.startsWith('struct ')) {
      if (deger && deger.__struct) {
        return yapiKopyala(deger);
      }
      return yapiOlustur(tip, true);
    }
    if (deger && deger.__ptr) {
      return deger.nullMu ? 0 : (Number(sahteAdresHesapla(deger)) | 0);
    }
    return tipeDonustur(deger, tip);
  }

  function degerGoruntule(v) {
    if (v === undefined) return undefined;
    if (v && v.__ptr) {
      if (v.nullMu) return 'NULL';
      if (v.blok && v.blok.serbest) return 'free edilmiş';
      if (v.PK === 'metin') return JSON.stringify(v.metin.slice(v.indis));
      const hedefAd = v.ad || (v.blok ? 'malloc' : '?');
      if (v.PK === 'hucre') {
        return v.indis === 0 ? `→ ${hedefAd}` : `→ ${hedefAd}+${v.indis}`;
      }
      if (v.indis === 0 && !v.diziElemaniMi) {
        return `→ ${hedefAd}`;
      }
      return `→ ${hedefAd}[${v.indis}]`;
    }
    if (v && v.__struct) {
      const parcalar = [];
      for (const [k, alan] of Object.entries(v.alanlar)) {
        if (alan.boyutlar && alan.boyutlar.length === 1 && (alan.tip === 'char' || alan.tip === 'unsigned char')) {
          parcalar.push(`${k}:${JSON.stringify(charDizisiniMetneCevir(alan.deger))}`);
        } else if (alan.deger === undefined) {
          parcalar.push(`${k}:?`);
        } else {
          parcalar.push(`${k}:${degerGoruntule(alan.deger)}`);
        }
      }
      return `{${parcalar.join(', ')}}`;
    }
    return v;
  }

  function degiskenGoruntusu() {
    const sonuc = {};
    const kapsamlar = aktifKapsamlar();
    const yerelAnahtarlar = [];
    const yerelDegerler = new Map();
    for (let i = kapsamlar.length - 1; i >= 0; i--) {
      for (const [k, v] of kapsamlar[i].entries()) {
        if (!yerelDegerler.has(k)) {
          yerelAnahtarlar.push(k);
          yerelDegerler.set(k, v);
        }
      }
    }
    function kopyala(kayit) {
      if (!kayit.boyutlar || kayit.boyutlar.length === 0) {
        return degerGoruntule(kayit.deger);
      }
      if ((kayit.tip === 'char' || kayit.tip === 'unsigned char') && !kayit.isaretci && kayit.boyutlar.length === 1) {
        return charDizisiniMetneCevir(kayit.deger);
      }
      if (kayit.boyutlar.length === 1) return kayit.deger.map(degerGoruntule);
      return kayit.deger.map(sat => sat.map(degerGoruntule));
    }
    for (const k of yerelAnahtarlar) {
      sonuc[k] = kopyala(yerelDegerler.get(k));
    }
    for (const [k, v] of globalKapsam.entries()) {
      if (!(k in sonuc)) sonuc[k] = kopyala(v);
    }
    return sonuc;
  }

  // değişken adı → sahte adres (&x ve %p ile aynı numaralar)
  function adresGoruntusu() {
    const sonuc = {};
    const ekle = (ad, kayit) => {
      if (ad in sonuc) return;
      const dizi = kayit.boyutlar && kayit.boyutlar.length ? kayit.deger : null;
      sonuc[ad] = sahteAdresHesapla(dizi
        ? { __ptr: true, PK: 'dizi', dizi, indis: 0, elemanTip: kayit.tip }
        : { __ptr: true, PK: 'hucre', hucreHedef: kayit, indis: 0, elemanTip: kayit.tip });
    };
    const kapsamlar = aktifKapsamlar();
    for (let i = kapsamlar.length - 1; i >= 0; i--) for (const [k, v] of kapsamlar[i].entries()) ekle(k, v);
    for (const [k, v] of globalKapsam.entries()) ekle(k, v);
    return sonuc;
  }

  function* satirBildir(satir) {
    adimSayisi++;
    if (adimSayisi > adimSiniri) {
      throw new CMiniHata('Sonsuz döngü olabilir: adım sınırı aşıldı', satir);
    }
    const adim = { tur: 'satir', satir, degiskenler: degiskenGoruntusu() };
    if (ayrinti) { adim.yigin = cagriEtiketleri.slice(); adim.adresler = adresGoruntusu(); }
    yield adim;
  }

  function* girdiKarakteriAl() {
    while (girdiTamponu.length === 0) {
      const yeniSatir = yield { tur: 'oku' };
      if (yeniSatir === undefined || yeniSatir === null) return null;
      girdiTamponu += String(yeniSatir) + '\n';
    }
    const ch = girdiTamponu[0];
    girdiTamponu = girdiTamponu.slice(1);
    return ch;
  }

  function* boslukAtla() {
    while (true) {
      while (girdiTamponu.length > 0 && /\s/.test(girdiTamponu[0])) {
        girdiTamponu = girdiTamponu.slice(1);
      }
      if (girdiTamponu.length > 0) return true;
      const yeniSatir = yield { tur: 'oku' };
      if (yeniSatir === undefined || yeniSatir === null) return false;
      girdiTamponu += String(yeniSatir) + '\n';
    }
  }

  function* scanfCalistir(bicim, adresler, satir) {
    let okunan = 0, ai = 0, i = 0;
    let boslukGoruldu = false;
    while (i < bicim.length) {
      const c = bicim[i];
      if (/\s/.test(c)) {
        while (i < bicim.length && /\s/.test(bicim[i])) i++;
        boslukGoruldu = true;
        continue;
      }
      if (c !== '%') {
        const varMi = yield* boslukAtla();
        if (!varMi) break;
        boslukGoruldu = false;
        if (girdiTamponu[0] === c) {
          girdiTamponu = girdiTamponu.slice(1);
          i++;
          continue;
        }
        break;
      }
      i++;
      if (bicim[i] === '%') {
        boslukGoruldu = false;
        i++;
        continue;
      }
      let genislik = 0; // %19s, %3d gibi alan genişliği
      while (i < bicim.length && bicim[i] >= '0' && bicim[i] <= '9') { genislik = genislik * 10 + (bicim.charCodeAt(i) - 48); i++; }
      let uzunluk = '';
      if (bicim[i] === 'l' && bicim[i + 1] === 'l') { uzunluk = 'll'; i += 2; }
      else if (bicim[i] === 'h' && bicim[i + 1] === 'h') { uzunluk = 'hh'; i += 2; }
      else if (i < bicim.length && 'lhL'.includes(bicim[i])) { uzunluk = bicim[i++]; }

      const tur = bicim[i++];
      const hedef = adresler[ai++];
      if (!hedef) throw new CMiniHata('scanf için argüman eksik', satir);

      if (tur === 'c') {
        if (boslukGoruldu) {
          const varMi = yield* boslukAtla();
          if (!varMi) break;
        }
        boslukGoruldu = false;
        const ch = yield* girdiKarakteriAl();
        if (ch === null) break;
        hedef.yaz(ch.charCodeAt(0));
        okunan++;
        continue;
      }

      boslukGoruldu = false;
      const varMi = yield* boslukAtla();
      if (!varMi) break;

      if (tur === 's') {
        let parca = '';
        while (girdiTamponu.length > 0 && !/\s/.test(girdiTamponu[0]) && (!genislik || parca.length < genislik)) {
          parca += girdiTamponu[0];
          girdiTamponu = girdiTamponu.slice(1);
        }
        if (hedef.diziYaz) {
          hedef.diziYaz(parca);
        } else {
          throw new CMiniHata('%s için char dizisi bekleniyordu', satir);
        }
        okunan++;
      } else if (tur === 'd' || tur === 'i' || tur === 'u') {
        const es = (genislik ? girdiTamponu.slice(0, genislik) : girdiTamponu).match(/^[+-]?\d+/);
        if (!es) break;
        girdiTamponu = girdiTamponu.slice(es[0].length);
        hedef.yaz(uzunluk === 'll' ? BigInt(es[0]) : parseInt(es[0], 10));
        okunan++;
      } else if (tur === 'o') {
        const es = girdiTamponu.match(/^[+-]?[0-7]+/);
        if (!es) break;
        girdiTamponu = girdiTamponu.slice(es[0].length);
        hedef.yaz(parseInt(es[0], 8));
        okunan++;
      } else if (tur === 'x' || tur === 'X') {
        const es = girdiTamponu.match(/^[+-]?(?:0[xX])?[0-9a-fA-F]+/);
        if (!es) break;
        girdiTamponu = girdiTamponu.slice(es[0].length);
        hedef.yaz(parseInt(es[0], 16));
        okunan++;
      } else if ('fFeEgG'.includes(tur)) {
        const es = girdiTamponu.match(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/);
        if (!es) break;
        girdiTamponu = girdiTamponu.slice(es[0].length);
        hedef.yaz(parseFloat(es[0]));
        okunan++;
      }
    }
    return { deger: okunan, tip: 'int', isaretci: 0 };
  }

  function isaretciKaydir(ptr, delta, satir) {
    if (!ptr || !ptr.__ptr) {
      throw new CMiniHata('İşaretçi aritmetiği için işaretçi bekleniyordu', satir);
    }
    const k = Number(delta) | 0;
    if (ptr.nullMu) {
      if (k === 0) return { ...ptr };
      throw new CMiniHata('Boş (NULL) işaretçinin gösterdiği yere erişilemez. İşaretçiye önce geçerli bir adres ver.', satir);
    }
    return { ...ptr, indis: (ptr.indis || 0) + k };
  }

  function kayittanSolDeger(kayit, satir, gorunenAd) {
    if (kayit.boyutlar && kayit.boyutlar.length > 0) {
      const diziPtr = {
        __ptr: true,
        nullMu: false,
        PK: 'dizi',
        dizi: kayit.deger,
        uzunluk: kayit.boyutlar[0],
        indis: 0,
        elemanTip: kayit.tip,
        elemanIsaretci: kayit.isaretci || 0,
        altBoyutlar: kayit.boyutlar.slice(1),
        sabitMi: !!kayit.sabitMi,
        ad: gorunenAd
      };
      return {
        tip: kayit.tip,
        isaretci: (kayit.isaretci || 0) + 1,
        ad: gorunenAd,
        oku: () => diziPtr,
        yaz: () => { throw new CMiniHata(`'${gorunenAd}' dizisine doğrudan atama yapılamaz`, satir); },
        diziYaz: (metin) => {
          if (kayit.sabitMi) throw new CMiniHata(`'${gorunenAd}' const olarak tanımlı, değiştirilemez.`, satir);
          metniCharDizisineYaz(kayit.deger, metin, satir, gorunenAd);
        },
        adresAl: () => diziPtr
      };
    }
    const okuFn = () => {
      if (kayit.deger === undefined) {
        if (kayit.isaretci > 0) {
          throw new CMiniHata(`'${gorunenAd}' işaretçisine henüz adres verilmemiş (değer verilmeden kullanıldı). Önce &değişken ya da malloc ile bir adres ata.`, satir);
        }
        throw new CMiniHata(`'${gorunenAd}' değişkenine henüz değer verilmemiş (değer verilmeden kullanıldı). Kullanmadan önce bir değer ata.`, satir);
      }
      return kayit.deger;
    };
    const yazFn = (yeniDeger) => {
      if (kayit.sabitMi) {
        throw new CMiniHata(`'${gorunenAd}' const olarak tanımlı, değiştirilemez.`, satir);
      }
      kayit.deger = degerDonustur(yeniDeger, kayit.tip, kayit.isaretci || 0, satir);
      return kayit.deger;
    };
    return {
      tip: kayit.tip,
      isaretci: kayit.isaretci || 0,
      ad: gorunenAd,
      oku: okuFn,
      yaz: yazFn,
      adresAl: () => ({
        __ptr: true,
        nullMu: false,
        PK: 'hucre',
        hucreHedef: kayit,
        oku: okuFn,
        yaz: yazFn,
        indis: 0,
        uzunluk: 1,
        elemanTip: kayit.tip,
        elemanIsaretci: kayit.isaretci || 0,
        sabitMi: !!kayit.sabitMi,
        ad: gorunenAd
      })
    };
  }

  function ptrDenSolDeger(ptr, satir, kaynakAd = '') {
    if (!ptr || !ptr.__ptr) {
      throw new CMiniHata(`'${kaynakAd || '*'}' bir işaretçi değil`, satir);
    }
    if (ptr.nullMu) {
      throw new CMiniHata('Boş (NULL) işaretçinin gösterdiği yere erişilemez. İşaretçiye önce geçerli bir adres ver.', satir);
    }
    function erisimDenetle() {
      if (ptr.blok && ptr.blok.serbest) {
        throw new CMiniHata('Bu bellek zaten free ile serbest bırakılmış; artık kullanılamaz.', satir);
      }
      const sinir = ptr.blok ? ptr.blok.uzunluk : ptr.uzunluk;
      if (ptr.indis < 0 || ptr.indis >= sinir) {
        throw new CMiniHata(`Dizi sınırı aşıldı: İşaretçi dizinin dışına çıktı: dizide ${sinir} eleman var, ama ${ptr.indis + 1}. elemana erişilmeye çalışıldı.`, satir);
      }
    }
    if (ptr.PK === 'metin') {
      return {
        tip: 'char',
        isaretci: 0,
        ad: kaynakAd,
        oku: () => {
          if (ptr.indis < 0 || ptr.indis > ptr.metin.length) {
            throw new CMiniHata(`Dizi sınırı aşıldı: İşaretçi dizinin dışına çıktı: metinde ${ptr.metin.length} karakter var, ama ${ptr.indis + 1}. elemana erişilmeye çalışıldı.`, satir);
          }
          return ptr.indis === ptr.metin.length ? 0 : ptr.metin.charCodeAt(ptr.indis);
        },
        yaz: () => {
          throw new CMiniHata('Metin sabitinin içeriği değiştirilemez; değiştirmek için char s[] = "..." kullan.', satir);
        },
        adresAl: () => ({ ...ptr })
      };
    }
    if (ptr.PK === 'hucre') {
      return {
        tip: ptr.elemanTip,
        isaretci: ptr.elemanIsaretci || 0,
        ad: ptr.ad || kaynakAd,
        oku: () => {
          erisimDenetle();
          return ptr.oku();
        },
        yaz: (yeniDeger) => {
          erisimDenetle();
          return ptr.yaz(yeniDeger);
        },
        adresAl: () => ({ ...ptr })
      };
    }
    const diziRef = ptr.blok ? ptr.blok.dizi : ptr.dizi;
    if (ptr.altBoyutlar && ptr.altBoyutlar.length > 0) {
      return {
        tip: ptr.elemanTip,
        isaretci: (ptr.elemanIsaretci || 0) + 1,
        ad: ptr.ad ? `${ptr.ad}[${ptr.indis}]` : kaynakAd,
        oku: () => {
          erisimDenetle();
          const altDizi = diziRef[ptr.indis];
          return {
            __ptr: true,
            nullMu: false,
            PK: 'dizi',
            dizi: altDizi,
            uzunluk: ptr.altBoyutlar[0],
            indis: 0,
            elemanTip: ptr.elemanTip,
            elemanIsaretci: ptr.elemanIsaretci || 0,
            altBoyutlar: ptr.altBoyutlar.slice(1),
            sabitMi: ptr.sabitMi,
            ad: ptr.ad ? `${ptr.ad}[${ptr.indis}]` : ''
          };
        },
        yaz: () => {
          throw new CMiniHata(`'${ptr.ad || kaynakAd}' dizisine doğrudan atama yapılamaz`, satir);
        },
        diziYaz: (metin) => {
          erisimDenetle();
          if (ptr.sabitMi) throw new CMiniHata(`'${ptr.ad || kaynakAd}' const olarak tanımlı, değiştirilemez.`, satir);
          metniCharDizisineYaz(diziRef[ptr.indis], metin, satir, ptr.ad || kaynakAd);
        },
        adresAl: () => {
          erisimDenetle();
          const altDizi = diziRef[ptr.indis];
          return {
            __ptr: true,
            nullMu: false,
            PK: 'dizi',
            dizi: altDizi,
            uzunluk: ptr.altBoyutlar[0],
            indis: 0,
            elemanTip: ptr.elemanTip,
            elemanIsaretci: ptr.elemanIsaretci || 0,
            altBoyutlar: ptr.altBoyutlar.slice(1),
            sabitMi: ptr.sabitMi,
            ad: ptr.ad ? `${ptr.ad}[${ptr.indis}]` : ''
          };
        }
      };
    }
    return {
      tip: ptr.elemanTip,
      isaretci: ptr.elemanIsaretci || 0,
      ad: ptr.ad ? `${ptr.ad}[${ptr.indis}]` : kaynakAd,
      oku: () => {
        erisimDenetle();
        return diziRef[ptr.indis];
      },
      yaz: (yeniDeger) => {
        erisimDenetle();
        if (ptr.sabitMi) throw new CMiniHata(`'${ptr.ad || kaynakAd}' const olarak tanımlı, değiştirilemez.`, satir);
        diziRef[ptr.indis] = degerDonustur(yeniDeger, ptr.elemanTip, ptr.elemanIsaretci || 0, satir);
        return diziRef[ptr.indis];
      },
      diziYaz: (metin) => {
        isaretciyeMetinYaz(ptr, metin, satir, ptr.ad || kaynakAd);
      },
      adresAl: () => ({ ...ptr, diziElemaniMi: true })
    };
  }

  function* solDegerCoz(dugum) {
    if (dugum.tur === 'Degisken') {
      const kayit = degiskenBul(dugum.ad);
      if (!kayit) throw new CMiniHata(`'${dugum.ad}' diye bir değişken yok. Kullanmadan önce tanımla, örneğin: int ${dugum.ad};`, dugum.satir);
      return kayittanSolDeger(kayit, dugum.satir, dugum.ad);
    }

    if (dugum.tur === 'Tekli' && dugum.op === '*') {
      const r = yield* ifadeDegerlendir(dugum.ifade);
      return ptrDenSolDeger(r.deger, dugum.satir, ifadeMetniKisa(dugum.ifade));
    }

    if (dugum.tur === 'DiziErisim') {
      const diziSonuc = yield* ifadeDegerlendir(dugum.dizi);
      const indSonuc = yield* ifadeDegerlendir(dugum.indis);
      const dAd = ifadeMetniKisa(dugum.dizi);
      if (diziSonuc.deger && diziSonuc.deger.__ptr) {
        const kaydirilmis = isaretciKaydir(diziSonuc.deger, indSonuc.deger, dugum.satir);
        return ptrDenSolDeger(kaydirilmis, dugum.satir, dAd);
      }
      if (indSonuc.deger && indSonuc.deger.__ptr) {
        const kaydirilmis = isaretciKaydir(indSonuc.deger, diziSonuc.deger, dugum.satir);
        return ptrDenSolDeger(kaydirilmis, dugum.satir, dAd);
      }
      throw new CMiniHata(`'${dAd}' bir dizi veya işaretçi değil`, dugum.satir);
    }

    if (dugum.tur === 'Uye') {
      const nAd = ifadeMetniKisa(dugum.nesne);
      if (dugum.nesne.tur === 'Degisken') {
        const k = degiskenBul(dugum.nesne.ad);
        if (k) {
          const kPtrMi = (k.isaretci || 0) > 0 || (k.boyutlar && k.boyutlar.length > 0);
          if (!dugum.ok && kPtrMi) {
            throw new CMiniHata(`'${nAd}' bir işaretçi; üyeye erişmek için ${nAd}.${dugum.ad} yerine ${nAd}->${dugum.ad} yaz.`, dugum.satir);
          }
          if (dugum.ok && !kPtrMi) {
            throw new CMiniHata(`'${nAd}' işaretçi değil; ${nAd}->${dugum.ad} yerine ${nAd}.${dugum.ad} yaz.`, dugum.satir);
          }
        }
      }
      const nesneSonuc = yield* ifadeDegerlendir(dugum.nesne);
      let st;
      if (dugum.ok) {
        if (!nesneSonuc.isaretci && !(nesneSonuc.deger && nesneSonuc.deger.__ptr)) {
          throw new CMiniHata(`'${nAd}' işaretçi değil; ${nAd}->${dugum.ad} yerine ${nAd}.${dugum.ad} yaz.`, dugum.satir);
        }
        const stRef = ptrDenSolDeger(nesneSonuc.deger, dugum.satir, nAd);
        st = stRef.oku();
      } else {
        if (nesneSonuc.isaretci > 0 || (nesneSonuc.deger && nesneSonuc.deger.__ptr)) {
          throw new CMiniHata(`'${nAd}' bir işaretçi; üyeye erişmek için ${nAd}.${dugum.ad} yerine ${nAd}->${dugum.ad} yaz.`, dugum.satir);
        }
        st = nesneSonuc.deger;
      }
      if (!st || !st.__struct) {
        throw new CMiniHata(`'${nAd}' bir yapı (struct) değil.`, dugum.satir);
      }
      // yalnız yapının kendi alanları: __proto__/constructor gibi adlar Object.prototype'a yazdırmasın
      if (!Object.prototype.hasOwnProperty.call(st.alanlar, dugum.ad)) {
        const alanListesi = Object.keys(st.alanlar).join(', ');
        throw new CMiniHata(`'${st.yapiAdi}' yapısında '${dugum.ad}' diye bir alan yok. Alanlar: ${alanListesi}.`, dugum.satir);
      }
      const alanKayit = st.alanlar[dugum.ad];
      return kayittanSolDeger(alanKayit, dugum.satir, `${nAd}${dugum.ok ? '->' : '.'}${dugum.ad}`);
    }

    throw new CMiniHata('Atama yapılabilir bir sol değer bekleniyordu', dugum.satir);
  }

  function* yerlesikCagri(ad, argDugumleri, satir) {
    if (ad === 'printf') {
      if (argDugumleri.length === 0) throw new CMiniHata('printf için biçim metni gerekli', satir);
      const bicimSonuc = yield* ifadeDegerlendir(argDugumleri[0]);
      const bicim = metinCikar(bicimSonuc.deger, satir);
      const degerler = [];
      for (let i = 1; i < argDugumleri.length; i++) {
        const r = yield* ifadeDegerlendir(argDugumleri[i]);
        degerler.push(r.deger);
      }
      const metin = printfBicimle(bicim, degerler, satir);
      yield { tur: 'yaz', metin };
      return { deger: metin.length, tip: 'int', isaretci: 0 };
    }

    if (ad === 'puts') {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      const s = metinCikar(r.deger, satir);
      yield { tur: 'yaz', metin: s + '\n' };
      return { deger: s.length + 1, tip: 'int', isaretci: 0 };
    }

    if (ad === 'putchar') {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      const ch = String.fromCharCode((Number(r.deger) | 0) & 0xff);
      yield { tur: 'yaz', metin: ch };
      return { deger: Number(r.deger) | 0, tip: 'int', isaretci: 0 };
    }

    if (ad === 'getchar') {
      const ch = yield* girdiKarakteriAl();
      return { deger: ch === null ? -1 : ch.charCodeAt(0), tip: 'int', isaretci: 0 };
    }

    if (ad === 'fgets') {
      const hedef = yield* ifadeDegerlendir(argDugumleri[0]);
      const sinir = Number((yield* ifadeDegerlendir(argDugumleri[1])).deger) | 0;
      if (argDugumleri[2]) yield* ifadeDegerlendir(argDugumleri[2]);
      let okunan = '';
      for (let k = 0; k < sinir - 1; k++) {
        const ch = yield* girdiKarakteriAl();
        if (ch === null) break;
        okunan += ch;
        if (ch === '\n') break;
      }
      isaretciyeMetinYaz(hedef.deger, okunan, satir, 'fgets');
      return { deger: hedef.deger, tip: 'char', isaretci: 1 };
    }

    if (ad === 'gets') {
      const hedef = yield* ifadeDegerlendir(argDugumleri[0]);
      let okunan = '';
      while (true) {
        const ch = yield* girdiKarakteriAl();
        if (ch === null || ch === '\n') break;
        if (ch !== '\r') okunan += ch;
      }
      isaretciyeMetinYaz(hedef.deger, okunan, satir, 'gets');
      return { deger: hedef.deger, tip: 'char', isaretci: 1 };
    }

    if (ad === 'scanf') {
      if (argDugumleri.length === 0) throw new CMiniHata('scanf için biçim metni gerekli', satir);
      const bicimSonuc = yield* ifadeDegerlendir(argDugumleri[0]);
      const bicim = metinCikar(bicimSonuc.deger, satir);
      const adresler = [];
      for (let i = 1; i < argDugumleri.length; i++) {
        const arg = argDugumleri[i];
        if (arg.tur === 'Adres') {
          adresler.push(yield* solDegerCoz(arg.hedef));
        } else {
          const r = yield* ifadeDegerlendir(arg);
          if (r.deger && r.deger.__ptr) {
            adresler.push(ptrDenSolDeger(r.deger, satir, ifadeMetniKisa(arg)));
          } else if (arg.tur === 'Degisken') {
            throw new CMiniHata(`scanf içinde '${arg.ad}' önünde '&' unutulmuş`, satir);
          } else {
            throw new CMiniHata('scanf için değişken adresi (&x) bekleniyordu', satir);
          }
        }
      }
      return yield* scanfCalistir(bicim, adresler, satir);
    }

    if (ad === 'malloc') {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      const bayt = Math.max(0, Number(r.deger) | 0);
      const n = Math.max(1, bayt);
      const blok = {
        id: ++blokSayaci,
        bayt,
        dizi: new Array(n).fill(0),
        uzunluk: n,
        elemanTip: 'char',
        elemanIsaretci: 0,
        serbest: false,
        tiplendi: false
      };
      const ptr = {
        __ptr: true,
        nullMu: false,
        PK: 'dizi',
        blok,
        dizi: blok.dizi,
        uzunluk: blok.uzunluk,
        indis: 0,
        elemanTip: 'char',
        elemanIsaretci: 0,
        altBoyutlar: [],
        sabitMi: false,
        ad: 'malloc'
      };
      return { deger: ptr, tip: 'char', isaretci: 1 };
    }

    if (ad === 'calloc') {
      const rAdet = yield* ifadeDegerlendir(argDugumleri[0]);
      const rBoyut = yield* ifadeDegerlendir(argDugumleri[1]);
      const bayt = Math.max(0, (Number(rAdet.deger) | 0) * (Number(rBoyut.deger) | 0));
      const n = Math.max(1, bayt);
      const blok = {
        id: ++blokSayaci,
        bayt,
        dizi: new Array(n).fill(0),
        uzunluk: n,
        elemanTip: 'char',
        elemanIsaretci: 0,
        serbest: false,
        tiplendi: false
      };
      const ptr = {
        __ptr: true,
        nullMu: false,
        PK: 'dizi',
        blok,
        dizi: blok.dizi,
        uzunluk: blok.uzunluk,
        indis: 0,
        elemanTip: 'char',
        elemanIsaretci: 0,
        altBoyutlar: [],
        sabitMi: false,
        ad: 'calloc'
      };
      return { deger: ptr, tip: 'char', isaretci: 1 };
    }

    if (ad === 'realloc') {
      const rPtr = yield* ifadeDegerlendir(argDugumleri[0]);
      const rBayt = yield* ifadeDegerlendir(argDugumleri[1]);
      const yeniBayt = Math.max(0, Number(rBayt.deger) | 0);
      const ptr = rPtr.deger;
      if (!ptr || (ptr.__ptr && ptr.nullMu)) {
        const n = Math.max(1, yeniBayt);
        const blok = {
          id: ++blokSayaci,
          bayt: yeniBayt,
          dizi: new Array(n).fill(0),
          uzunluk: n,
          elemanTip: 'char',
          elemanIsaretci: 0,
          serbest: false,
          tiplendi: false
        };
        return {
          deger: {
            __ptr: true,
            nullMu: false,
            PK: 'dizi',
            blok,
            dizi: blok.dizi,
            uzunluk: n,
            indis: 0,
            elemanTip: 'char',
            elemanIsaretci: 0,
            altBoyutlar: [],
            sabitMi: false,
            ad: 'realloc'
          },
          tip: 'char',
          isaretci: 1
        };
      }
      if (!ptr.__ptr || !ptr.blok || ptr.indis !== 0) {
        throw new CMiniHata('realloc yalnızca malloc/calloc ile ayrılmış belleğe uygulanabilir.', satir);
      }
      if (ptr.blok.serbest) {
        throw new CMiniHata('Bu bellek zaten free ile serbest bırakılmış; artık kullanılamaz.', satir);
      }
      const elBoyut = tipBoyutu(ptr.blok.elemanTip, ptr.blok.elemanIsaretci, yapilar);
      const yeniN = Math.max(1, Math.floor(yeniBayt / elBoyut));
      while (ptr.blok.dizi.length < yeniN) {
        ptr.blok.dizi.push(varsayilanElemanDegeri(ptr.blok.elemanTip, ptr.blok.elemanIsaretci, true));
      }
      if (ptr.blok.dizi.length > yeniN) {
        ptr.blok.dizi.length = yeniN;
      }
      ptr.blok.bayt = yeniBayt;
      ptr.blok.uzunluk = yeniN;
      return {
        deger: { ...ptr, dizi: ptr.blok.dizi, uzunluk: yeniN },
        tip: ptr.elemanTip,
        isaretci: (ptr.elemanIsaretci || 0) + 1
      };
    }

    if (ad === 'free') {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      const ptr = r.deger;
      if (!ptr || (ptr.__ptr && ptr.nullMu) || ptr === 0) {
        return { deger: 0, tip: 'void', isaretci: 0 };
      }
      if (!ptr.__ptr || !ptr.blok || ptr.indis !== 0) {
        throw new CMiniHata('free yalnızca malloc/calloc ile ayrılmış belleğin başlangıç adresine uygulanabilir.', satir);
      }
      if (ptr.blok.serbest) {
        throw new CMiniHata('Bu bellek zaten free ile serbest bırakılmış; artık kullanılamaz.', satir);
      }
      ptr.blok.serbest = true;
      return { deger: 0, tip: 'void', isaretci: 0 };
    }

    if (ad === 'getch' || ad === 'getche') return { deger: 0, tip: 'int', isaretci: 0 };
    if (ad === 'clrscr' || ad === 'system') {
      for (const a of argDugumleri) yield* ifadeDegerlendir(a);
      return { deger: 0, tip: 'int', isaretci: 0 };
    }

    if (['isdigit', 'isalpha', 'isalnum', 'isspace', 'isupper', 'islower', 'ispunct', 'toupper', 'tolower'].includes(ad)) {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      const c = (Number(r.deger) | 0) & 0xff;
      const rakam = c >= 48 && c <= 57;
      const buyuk = c >= 65 && c <= 90;
      const kucuk = c >= 97 && c <= 122;
      const harf = buyuk || kucuk;
      if (ad === 'isdigit') return { deger: rakam ? 1 : 0, tip: 'int', isaretci: 0 };
      if (ad === 'isalpha') return { deger: harf ? 1 : 0, tip: 'int', isaretci: 0 };
      if (ad === 'isalnum') return { deger: (rakam || harf) ? 1 : 0, tip: 'int', isaretci: 0 };
      if (ad === 'isspace') return { deger: (c === 32 || (c >= 9 && c <= 13)) ? 1 : 0, tip: 'int', isaretci: 0 };
      if (ad === 'isupper') return { deger: buyuk ? 1 : 0, tip: 'int', isaretci: 0 };
      if (ad === 'islower') return { deger: kucuk ? 1 : 0, tip: 'int', isaretci: 0 };
      if (ad === 'ispunct') return { deger: (c >= 33 && c <= 126 && !rakam && !harf) ? 1 : 0, tip: 'int', isaretci: 0 };
      if (ad === 'toupper') return { deger: kucuk ? c - 32 : c, tip: 'int', isaretci: 0 };
      if (ad === 'tolower') return { deger: buyuk ? c + 32 : c, tip: 'int', isaretci: 0 };
    }

    if (ad === 'atoi' || ad === 'atol') {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      const n = parseInt(metinCikar(r.deger, satir).trim(), 10);
      return { deger: Number.isNaN(n) ? 0 : (n | 0), tip: 'int', isaretci: 0 };
    }
    if (ad === 'atof') {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      const n = parseFloat(metinCikar(r.deger, satir).trim());
      return { deger: Number.isNaN(n) ? 0.0 : n, tip: 'double', isaretci: 0 };
    }
    if (ad === 'abs' || ad === 'labs') {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      return { deger: Math.abs(Number(r.deger) | 0) | 0, tip: 'int', isaretci: 0 };
    }
    if (ad === 'llabs') {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      const b = bigInte(r.deger);
      return { deger: b < 0n ? -b : b, tip: 'long long', isaretci: 0 };
    }
    if (ad === 'rand') {
      rastgeleTohum = (Math.imul(rastgeleTohum, 1103515245) + 12345) & 0x7fffffff;
      return { deger: (rastgeleTohum >>> 16) & 0x7fff, tip: 'int', isaretci: 0 };
    }
    if (ad === 'srand') {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      rastgeleTohum = Number(r.deger) >>> 0;
      return { deger: 0, tip: 'void', isaretci: 0 };
    }
    if (ad === 'exit') {
      const r = argDugumleri.length > 0 ? (yield* ifadeDegerlendir(argDugumleri[0])) : { deger: 0 };
      throw new CikisSinyali(Number(r.deger) | 0);
    }

    const mathTek = {
      sqrt: Math.sqrt, cbrt: Math.cbrt, fabs: Math.abs, floor: Math.floor, ceil: Math.ceil,
      round: (x) => (x < 0 ? -Math.round(-x) : Math.round(x)), trunc: Math.trunc,
      sin: Math.sin, cos: Math.cos, tan: Math.tan,
      asin: Math.asin, acos: Math.acos, atan: Math.atan,
      sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
      log: Math.log, log10: Math.log10, log2: Math.log2, exp: Math.exp
    };
    if (ad in mathTek) {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      return { deger: mathTek[ad](Number(r.deger)), tip: 'double', isaretci: 0 };
    }
    const mathCift = {
      pow: Math.pow, atan2: Math.atan2, fmod: (x, y) => x % y, hypot: Math.hypot
    };
    if (ad in mathCift) {
      const a = yield* ifadeDegerlendir(argDugumleri[0]);
      const b = yield* ifadeDegerlendir(argDugumleri[1]);
      return { deger: mathCift[ad](Number(a.deger), Number(b.deger)), tip: 'double', isaretci: 0 };
    }

    if (ad === 'strlen') {
      const r = yield* ifadeDegerlendir(argDugumleri[0]);
      const s = metinCikar(r.deger, satir);
      return { deger: s.length, tip: 'int', isaretci: 0 };
    }
    if (ad === 'strcpy') {
      const hedef = yield* ifadeDegerlendir(argDugumleri[0]);
      const kaynak = yield* ifadeDegerlendir(argDugumleri[1]);
      const s = metinCikar(kaynak.deger, satir);
      isaretciyeMetinYaz(hedef.deger, s, satir, 'strcpy');
      return { deger: hedef.deger, tip: 'char', isaretci: 1 };
    }
    if (ad === 'strncpy') {
      const hedef = yield* ifadeDegerlendir(argDugumleri[0]);
      const kaynak = yield* ifadeDegerlendir(argDugumleri[1]);
      const n = Number((yield* ifadeDegerlendir(argDugumleri[2])).deger) | 0;
      const s = metinCikar(kaynak.deger, satir);
      const ptr = hedef.deger;
      if (ptr && ptr.__ptr) {
        if (ptr.nullMu) throw new CMiniHata('Boş (NULL) işaretçinin gösterdiği yere erişilemez. İşaretçiye önce geçerli bir adres ver.', satir);
        if (ptr.blok && ptr.blok.serbest) throw new CMiniHata('Bu bellek zaten free ile serbest bırakılmış; artık kullanılamaz.', satir);
        if (ptr.PK === 'metin') throw new CMiniHata('Metin sabitinin içeriği değiştirilemez; değiştirmek için char s[] = "..." kullan.', satir);
        if (ptr.sabitMi) throw new CMiniHata(`'${ptr.ad || 'strncpy'}' const olarak tanımlı, değiştirilemez.`, satir);
        const dizi = ptr.blok ? ptr.blok.dizi : ptr.dizi;
        const sinir = ptr.blok ? ptr.blok.uzunluk : ptr.uzunluk;
        if (ptr.indis + n > sinir) throw new CMiniHata(`Dizi sınırı aşıldı: strncpy[${ptr.indis + n}]`, satir);
        for (let i = 0; i < n; i++) {
          dizi[ptr.indis + i] = i < s.length ? s.charCodeAt(i) : 0;
        }
      }
      return { deger: hedef.deger, tip: 'char', isaretci: 1 };
    }
    if (ad === 'strcat') {
      const hedef = yield* ifadeDegerlendir(argDugumleri[0]);
      const kaynak = yield* ifadeDegerlendir(argDugumleri[1]);
      const s1 = metinCikar(hedef.deger, satir);
      const s2 = metinCikar(kaynak.deger, satir);
      isaretciyeMetinYaz(hedef.deger, s1 + s2, satir, 'strcat');
      return { deger: hedef.deger, tip: 'char', isaretci: 1 };
    }
    if (ad === 'strncat') {
      const hedef = yield* ifadeDegerlendir(argDugumleri[0]);
      const kaynak = yield* ifadeDegerlendir(argDugumleri[1]);
      const n = Number((yield* ifadeDegerlendir(argDugumleri[2])).deger) | 0;
      const s1 = metinCikar(hedef.deger, satir);
      const s2 = metinCikar(kaynak.deger, satir).slice(0, Math.max(0, n));
      isaretciyeMetinYaz(hedef.deger, s1 + s2, satir, 'strncat');
      return { deger: hedef.deger, tip: 'char', isaretci: 1 };
    }
    if (ad === 'strcmp') {
      const a = yield* ifadeDegerlendir(argDugumleri[0]);
      const b = yield* ifadeDegerlendir(argDugumleri[1]);
      const s1 = metinCikar(a.deger, satir);
      const s2 = metinCikar(b.deger, satir);
      return { deger: s1 < s2 ? -1 : (s1 > s2 ? 1 : 0), tip: 'int', isaretci: 0 };
    }
    if (ad === 'strncmp') {
      const a = yield* ifadeDegerlendir(argDugumleri[0]);
      const b = yield* ifadeDegerlendir(argDugumleri[1]);
      const n = Number((yield* ifadeDegerlendir(argDugumleri[2])).deger) | 0;
      const s1 = metinCikar(a.deger, satir).slice(0, Math.max(0, n));
      const s2 = metinCikar(b.deger, satir).slice(0, Math.max(0, n));
      return { deger: s1 < s2 ? -1 : (s1 > s2 ? 1 : 0), tip: 'int', isaretci: 0 };
    }

    return null;
  }

  function* ifadeDegerlendir(dugum) {
    switch (dugum.tur) {
      case 'Sayi':
        return { deger: dugum.deger, tip: dugum.veriTipi, isaretci: 0 };

      case 'Metin':
        return { deger: metinIsaretcisiOlustur(dugum.deger), tip: 'metin', isaretci: 1 };

      case 'Degisken': {
        const ref = yield* solDegerCoz(dugum);
        return { deger: ref.oku(), tip: ref.tip, isaretci: ref.isaretci || 0 };
      }

      case 'DiziErisim': {
        const ref = yield* solDegerCoz(dugum);
        return { deger: ref.oku(), tip: ref.tip, isaretci: ref.isaretci || 0 };
      }

      case 'Uye': {
        const ref = yield* solDegerCoz(dugum);
        return { deger: ref.oku(), tip: ref.tip, isaretci: ref.isaretci || 0 };
      }

      case 'Adres': {
        const ref = yield* solDegerCoz(dugum.hedef);
        return { deger: ref.adresAl(), tip: ref.tip, isaretci: (ref.isaretci || 0) + 1 };
      }

      case 'Atama': {
        const ref = yield* solDegerCoz(dugum.sol);
        const sag = yield* ifadeDegerlendir(dugum.sag);
        if (sag.tip === 'metin' && !ref.isaretci) {
          throw new CMiniHata(`Bir metni ("...") ${ref.tip} değişkene atayamazsın. Metin için char dizisi kullan: char s[20];`, dugum.satir);
        }
        if (dugum.op === '=') {
          return { deger: ref.yaz(sag.deger), tip: ref.tip, isaretci: ref.isaretci || 0 };
        }
        const mevcut = ref.oku();
        const op = dugum.op.slice(0, -1);
        const birlesik = ikiliHesapla(op, { deger: mevcut, tip: ref.tip, isaretci: ref.isaretci || 0 }, sag, dugum.satir);
        return { deger: ref.yaz(birlesik.deger), tip: ref.tip, isaretci: ref.isaretci || 0 };
      }

      case 'OnEk': {
        const ref = yield* solDegerCoz(dugum.hedef);
        const mevcut = ref.oku();
        if (mevcut && mevcut.__ptr) {
          const yeni = isaretciKaydir(mevcut, dugum.op === '++' ? 1 : -1, dugum.satir);
          return { deger: ref.yaz(yeni), tip: ref.tip, isaretci: ref.isaretci || 1 };
        }
        const yeni = typeof mevcut === 'bigint'
          ? (dugum.op === '++' ? mevcut + 1n : mevcut - 1n)
          : (dugum.op === '++' ? mevcut + 1 : mevcut - 1);
        return { deger: ref.yaz(yeni), tip: ref.tip, isaretci: 0 };
      }

      case 'SonEk': {
        const ref = yield* solDegerCoz(dugum.hedef);
        const mevcut = ref.oku();
        if (mevcut && mevcut.__ptr) {
          const yeni = isaretciKaydir(mevcut, dugum.op === '++' ? 1 : -1, dugum.satir);
          ref.yaz(yeni);
          return { deger: mevcut, tip: ref.tip, isaretci: ref.isaretci || 1 };
        }
        const yeni = typeof mevcut === 'bigint'
          ? (dugum.op === '++' ? mevcut + 1n : mevcut - 1n)
          : (dugum.op === '++' ? mevcut + 1 : mevcut - 1);
        ref.yaz(yeni);
        return { deger: mevcut, tip: ref.tip, isaretci: 0 };
      }

      case 'Tekli': {
        if (dugum.op === '*') {
          const ref = yield* solDegerCoz(dugum);
          return { deger: ref.oku(), tip: ref.tip, isaretci: ref.isaretci || 0 };
        }
        const r = yield* ifadeDegerlendir(dugum.ifade);
        if (dugum.op === '+') return { deger: typeof r.deger === 'bigint' ? r.deger : +r.deger, tip: r.tip, isaretci: 0 };
        if (dugum.op === '-') {
          if (typeof r.deger === 'bigint') {
            return { deger: tipeDonustur(-r.deger, r.tip), tip: r.tip, isaretci: 0 };
          }
          const d = ondalikMi(r.tip) ? -r.deger : ((-r.deger) | 0);
          return { deger: d, tip: ondalikMi(r.tip) ? r.tip : 'int', isaretci: 0 };
        }
        if (dugum.op === '!') return { deger: dogruMu(r.deger) ? 0 : 1, tip: 'int', isaretci: 0 };
        if (dugum.op === '~') {
          if (typeof r.deger === 'bigint') {
            return { deger: tipeDonustur(~r.deger, r.tip), tip: r.tip, isaretci: 0 };
          }
          return { deger: ~(r.deger | 0), tip: 'int', isaretci: 0 };
        }
        break;
      }

      case 'TipDonusumu': {
        const r = yield* ifadeDegerlendir(dugum.ifade);
        const bazTip = dugum.bazTip || dugum.hedefTip;
        const isaretci = dugum.isaretci || 0;
        return {
          deger: degerDonustur(r.deger, bazTip, isaretci, dugum.satir),
          tip: bazTip,
          isaretci
        };
      }

      case 'BoyutTip': {
        return { deger: tipBoyutu(dugum.bazTip || dugum.tip, dugum.isaretci || 0, yapilar), tip: 'int', isaretci: 0 };
      }

      case 'BoyutIfade': {
        if (dugum.ifade.tur === 'Degisken') {
          const k = degiskenBul(dugum.ifade.ad);
          if (k) {
            const tb = tipBoyutu(k.tip, k.isaretci || 0, yapilar);
            if (k.boyutlar && k.boyutlar.length > 0) {
              const top = k.boyutlar.reduce((a, b) => a * (b || 1), 1);
              return { deger: top * tb, tip: 'int', isaretci: 0 };
            }
            return { deger: tb, tip: 'int', isaretci: 0 };
          }
        }
        const r = yield* ifadeDegerlendir(dugum.ifade);
        return { deger: tipBoyutu(r.tip, r.isaretci || 0, yapilar), tip: 'int', isaretci: 0 };
      }

      case 'Mantiksal': {
        const sol = yield* ifadeDegerlendir(dugum.sol);
        if (dugum.op === '&&') {
          if (!dogruMu(sol.deger)) return { deger: 0, tip: 'int', isaretci: 0 };
          const sag = yield* ifadeDegerlendir(dugum.sag);
          return { deger: dogruMu(sag.deger) ? 1 : 0, tip: 'int', isaretci: 0 };
        } else {
          if (dogruMu(sol.deger)) return { deger: 1, tip: 'int', isaretci: 0 };
          const sag = yield* ifadeDegerlendir(dugum.sag);
          return { deger: dogruMu(sag.deger) ? 1 : 0, tip: 'int', isaretci: 0 };
        }
      }

      case 'Uclu': {
        const k = yield* ifadeDegerlendir(dugum.kosul);
        return dogruMu(k.deger) ? (yield* ifadeDegerlendir(dugum.dogru)) : (yield* ifadeDegerlendir(dugum.yanlis));
      }

      case 'Virgul': {
        yield* ifadeDegerlendir(dugum.sol);
        return yield* ifadeDegerlendir(dugum.sag);
      }

      case 'Ikili': {
        const sol = yield* ifadeDegerlendir(dugum.sol);
        const sag = yield* ifadeDegerlendir(dugum.sag);
        return ikiliHesapla(dugum.op, sol, sag, dugum.satir);
      }

      case 'Cagri': {
        const yerlesik = yield* yerlesikCagri(dugum.ad, dugum.argumanlar, dugum.satir);
        if (yerlesik !== null) return yerlesik;
        const fn = fonksiyonlar.get(dugum.ad);
        if (!fn) throw new CMiniHata(`'${dugum.ad}' fonksiyonu tanımlı değil`, dugum.satir);
        if (dugum.argumanlar.length !== fn.parametreler.length) {
          throw new CMiniHata(`'${dugum.ad}' fonksiyonu ${fn.parametreler.length} argüman bekliyor`, dugum.satir);
        }
        const degerler = [];
        for (const arg of dugum.argumanlar) {
          degerler.push(yield* ifadeDegerlendir(arg));
        }
        return yield { __icCagri: true, fn, degerler, satir: dugum.satir };
      }
    }
    throw new CMiniHata('Desteklenmeyen ifade', dugum.satir);
  }

  function isaretciEsitMi(p, q) {
    const pNull = !p || p === 0 || p === 0n || (p.__ptr && p.nullMu);
    const qNull = !q || q === 0 || q === 0n || (q.__ptr && q.nullMu);
    if (pNull && qNull) return true;
    if (pNull || qNull) return false;
    if (p.PK !== q.PK) return false;
    if (p.PK === 'metin') return p.metin === q.metin && p.indis === q.indis;
    if (p.PK === 'hucre') return p.hucreHedef === q.hucreHedef && p.indis === q.indis;
    return p.dizi === q.dizi && p.indis === q.indis;
  }

  function ikiliHesapla(op, sol, sag, satir) {
    const solPtr = !!(sol.deger && sol.deger.__ptr);
    const sagPtr = !!(sag.deger && sag.deger.__ptr);
    if (solPtr || sagPtr) {
      if (op === '+' && solPtr && !sagPtr) {
        return { deger: isaretciKaydir(sol.deger, sag.deger, satir), tip: sol.tip, isaretci: sol.isaretci || 1 };
      }
      if (op === '+' && !solPtr && sagPtr) {
        return { deger: isaretciKaydir(sag.deger, sol.deger, satir), tip: sag.tip, isaretci: sag.isaretci || 1 };
      }
      if (op === '-' && solPtr && !sagPtr) {
        return { deger: isaretciKaydir(sol.deger, -(Number(sag.deger) | 0), satir), tip: sol.tip, isaretci: sol.isaretci || 1 };
      }
      if (op === '-' && solPtr && sagPtr) {
        return { deger: ((sol.deger.indis || 0) - (sag.deger.indis || 0)) | 0, tip: 'int', isaretci: 0 };
      }
      if (op === '==') return { deger: isaretciEsitMi(sol.deger, sag.deger) ? 1 : 0, tip: 'int', isaretci: 0 };
      if (op === '!=') return { deger: isaretciEsitMi(sol.deger, sag.deger) ? 0 : 1, tip: 'int', isaretci: 0 };
      const i1 = solPtr ? (sol.deger.nullMu ? -1 : (sol.deger.indis || 0)) : (Number(sol.deger) | 0);
      const i2 = sagPtr ? (sag.deger.nullMu ? -1 : (sag.deger.indis || 0)) : (Number(sag.deger) | 0);
      if (op === '<') return { deger: i1 < i2 ? 1 : 0, tip: 'int', isaretci: 0 };
      if (op === '>') return { deger: i1 > i2 ? 1 : 0, tip: 'int', isaretci: 0 };
      if (op === '<=') return { deger: i1 <= i2 ? 1 : 0, tip: 'int', isaretci: 0 };
      if (op === '>=') return { deger: i1 >= i2 ? 1 : 0, tip: 'int', isaretci: 0 };
    }

    const ond = ondalikMi(sol.tip) || ondalikMi(sag.tip);
    if (!ond && (altmisDortBitMi(sol.tip) || altmisDortBitMi(sag.tip) || typeof sol.deger === 'bigint' || typeof sag.deger === 'bigint')) {
      const sonucTipi = (sol.tip === 'unsigned long long' || sag.tip === 'unsigned long long') ? 'unsigned long long' : 'long long';
      const a = bigInte(sol.deger), b = bigInte(sag.deger);
      switch (op) {
        case '+': return { deger: tipeDonustur(a + b, sonucTipi), tip: sonucTipi, isaretci: 0 };
        case '-': return { deger: tipeDonustur(a - b, sonucTipi), tip: sonucTipi, isaretci: 0 };
        case '*': return { deger: tipeDonustur(a * b, sonucTipi), tip: sonucTipi, isaretci: 0 };
        case '/':
          if (b === 0n) throw new CMiniHata("Sıfıra bölme: bir sayı 0'a bölünemez.", satir);
          return { deger: tipeDonustur(a / b, sonucTipi), tip: sonucTipi, isaretci: 0 };
        case '%':
          if (b === 0n) throw new CMiniHata("Sıfıra bölme: bir sayı 0'a bölünemez.", satir);
          return { deger: tipeDonustur(a % b, sonucTipi), tip: sonucTipi, isaretci: 0 };
        case '==': return { deger: a === b ? 1 : 0, tip: 'int', isaretci: 0 };
        case '!=': return { deger: a !== b ? 1 : 0, tip: 'int', isaretci: 0 };
        case '<': return { deger: a < b ? 1 : 0, tip: 'int', isaretci: 0 };
        case '>': return { deger: a > b ? 1 : 0, tip: 'int', isaretci: 0 };
        case '<=': return { deger: a <= b ? 1 : 0, tip: 'int', isaretci: 0 };
        case '>=': return { deger: a >= b ? 1 : 0, tip: 'int', isaretci: 0 };
        case '&': return { deger: tipeDonustur(a & b, sonucTipi), tip: sonucTipi, isaretci: 0 };
        case '|': return { deger: tipeDonustur(a | b, sonucTipi), tip: sonucTipi, isaretci: 0 };
        case '^': return { deger: tipeDonustur(a ^ b, sonucTipi), tip: sonucTipi, isaretci: 0 };
        case '<<': return { deger: tipeDonustur(a << b, sonucTipi), tip: sonucTipi, isaretci: 0 };
        case '>>': return { deger: tipeDonustur(a >> b, sonucTipi), tip: sonucTipi, isaretci: 0 };
      }
    }

    const a = Number(sol.deger), b = Number(sag.deger);
    const isaretsiz = !ond && (sol.tip === 'unsigned' || sag.tip === 'unsigned');
    const sonucTipi = (sol.tip === 'double' || sag.tip === 'double') ? 'double' : (ond ? 'float' : (isaretsiz ? 'unsigned' : 'int'));

    switch (op) {
      case '+': {
        const r = a + b;
        return { deger: tipeDonustur(r, sonucTipi), tip: sonucTipi, isaretci: 0 };
      }
      case '-': {
        const r = a - b;
        return { deger: tipeDonustur(r, sonucTipi), tip: sonucTipi, isaretci: 0 };
      }
      case '*': {
        const r = ond ? (a * b) : Math.imul(a | 0, b | 0);
        return { deger: tipeDonustur(r, sonucTipi), tip: sonucTipi, isaretci: 0 };
      }
      case '/': {
        if (!ond && (b | 0) === 0) throw new CMiniHata("Sıfıra bölme: bir sayı 0'a bölünemez.", satir);
        if (ond && b === 0) throw new CMiniHata("Sıfıra bölme: bir sayı 0'a bölünemez.", satir);
        const r = ond ? (a / b) : (isaretsiz ? Math.trunc((a >>> 0) / (b >>> 0)) : Math.trunc((a | 0) / (b | 0)));
        return { deger: tipeDonustur(r, sonucTipi), tip: sonucTipi, isaretci: 0 };
      }
      case '%': {
        if (ond) throw new CMiniHata("'%' yalnız tam sayılarla kullanılır (float/double ile olmaz)", satir);
        if ((b | 0) === 0) throw new CMiniHata("Sıfıra bölme: bir sayı 0'a bölünemez.", satir);
        const r = isaretsiz ? ((a >>> 0) % (b >>> 0)) : (((a | 0) % (b | 0)) | 0);
        return { deger: tipeDonustur(r, sonucTipi), tip: sonucTipi, isaretci: 0 };
      }
      case '==': return { deger: a === b ? 1 : 0, tip: 'int', isaretci: 0 };
      case '!=': return { deger: a !== b ? 1 : 0, tip: 'int', isaretci: 0 };
      case '<': return { deger: a < b ? 1 : 0, tip: 'int', isaretci: 0 };
      case '>': return { deger: a > b ? 1 : 0, tip: 'int', isaretci: 0 };
      case '<=': return { deger: a <= b ? 1 : 0, tip: 'int', isaretci: 0 };
      case '>=': return { deger: a >= b ? 1 : 0, tip: 'int', isaretci: 0 };
      case '&': return { deger: tipeDonustur((a | 0) & (b | 0), sonucTipi), tip: sonucTipi, isaretci: 0 };
      case '|': return { deger: tipeDonustur((a | 0) | (b | 0), sonucTipi), tip: sonucTipi, isaretci: 0 };
      case '^': return { deger: tipeDonustur((a | 0) ^ (b | 0), sonucTipi), tip: sonucTipi, isaretci: 0 };
      case '<<': return { deger: tipeDonustur((a | 0) << (b | 0), sonucTipi), tip: sonucTipi, isaretci: 0 };
      case '>>': return { deger: tipeDonustur(isaretsiz ? ((a >>> 0) >>> (b | 0)) : ((a | 0) >> (b | 0)), sonucTipi), tip: sonucTipi, isaretci: 0 };
    }
    throw new CMiniHata(`Bilinmeyen operatör: ${op}`, satir);
  }

  function* yapiIlkDegerAta(st, ilkDugum, satir) {
    const yapi = yapilar.get(st.yapiAdi);
    if (!yapi || ilkDugum.tur !== 'DiziIlk') return;
    for (let i = 0; i < yapi.uyeler.length && i < ilkDugum.elemanlar.length; i++) {
      const u = yapi.uyeler[i];
      const elDugum = ilkDugum.elemanlar[i];
      const alanKayit = st.alanlar[u.ad];
      if (u.boyutlar && u.boyutlar.length === 1) {
        if (elDugum.tur === 'Metin') {
          metniCharDizisineYaz(alanKayit.deger, elDugum.deger, satir, u.ad);
        } else if (elDugum.tur === 'DiziIlk') {
          for (let j = 0; j < elDugum.elemanlar.length && j < alanKayit.deger.length; j++) {
            const r = yield* ifadeDegerlendir(elDugum.elemanlar[j]);
            alanKayit.deger[j] = degerDonustur(r.deger, u.tip, u.isaretci || 0, satir);
          }
        }
      } else if (!u.isaretci && u.tip.startsWith('struct ') && elDugum.tur === 'DiziIlk') {
        yield* yapiIlkDegerAta(alanKayit.deger, elDugum, satir);
      } else {
        const r = yield* ifadeDegerlendir(elDugum);
        alanKayit.deger = degerDonustur(r.deger, u.tip, u.isaretci || 0, satir);
      }
    }
  }

  function* tanimCalistir(dugum, hedefKapsam, globalMi, olayVer = true) {
    if (olayVer) yield* satirBildir(dugum.satir);
    const aktifFonk = fonkAdYigini.length > 0 ? fonkAdYigini[fonkAdYigini.length - 1] : '';
    for (const t of dugum.tanimlar) {
      const statikAnahtar = !globalMi && t.statikMi ? `${aktifFonk}:${dugum.satir}:${t.ad}` : null;
      if (statikAnahtar && statikYereller.has(statikAnahtar)) {
        hedefKapsam.set(t.ad, statikYereller.get(statikAnahtar));
        continue;
      }

      const tIsaretci = t.isaretci || 0;
      const yapiMi = !tIsaretci && typeof t.tip === 'string' && t.tip.startsWith('struct ');
      let kayit = null;

      if (t.boyutlar.length === 0) {
        let deger;
        if (yapiMi) {
          deger = yapiOlustur(t.tip, globalMi || t.statikMi || !!(t.ilkDeger && t.ilkDeger.tur === 'DiziIlk'));
          if (t.ilkDeger) {
            if (t.ilkDeger.tur === 'DiziIlk') {
              yield* yapiIlkDegerAta(deger, t.ilkDeger, t.satir);
            } else {
              const r = yield* ifadeDegerlendir(t.ilkDeger);
              deger = degerDonustur(r.deger, t.tip, 0, t.satir);
            }
          }
        } else {
          deger = varsayilanElemanDegeri(t.tip, tIsaretci, globalMi || t.statikMi);
          if (t.ilkDeger) {
            const r = yield* ifadeDegerlendir(t.ilkDeger);
            if (r.tip === 'metin' && !tIsaretci) {
              throw new CMiniHata(`Bir metni ("...") ${t.tip} değişkene atayamazsın. Metin için char dizisi kullan: char ${t.ad}[20];`, t.satir);
            }
            deger = degerDonustur(r.deger, t.tip, tIsaretci, t.satir);
          }
        }
        kayit = { ad: t.ad, tip: t.tip, isaretci: tIsaretci, boyutlar: null, sabitMi: !!t.sabitMi, deger };
      } else if (t.boyutlar.length === 1) {
        let n = null;
        if (t.boyutlar[0] !== null) {
          const r = yield* ifadeDegerlendir(t.boyutlar[0]);
          n = Number(r.deger) | 0;
        } else if (t.ilkDeger && t.ilkDeger.tur === 'Metin' && !tIsaretci) {
          n = t.ilkDeger.deger.length + 1;
        } else if (t.ilkDeger && t.ilkDeger.tur === 'DiziIlk') {
          n = t.ilkDeger.elemanlar.length;
        } else {
          throw new CMiniHata(`'${t.ad}' dizisinin boyutu belirtilmemiş`, t.satir);
        }
        const sifirla = globalMi || t.statikMi || !!t.ilkDeger;
        const dizi = Array.from({ length: n }, () => varsayilanElemanDegeri(t.tip, tIsaretci, sifirla || !yapiMi));
        if (t.ilkDeger) {
          if (t.ilkDeger.tur === 'Metin' && !tIsaretci) {
            metniCharDizisineYaz(dizi, t.ilkDeger.deger, t.satir, t.ad);
          } else if (t.ilkDeger.tur === 'DiziIlk') {
            for (let i = 0; i < t.ilkDeger.elemanlar.length && i < n; i++) {
              const elDugum = t.ilkDeger.elemanlar[i];
              if (yapiMi && elDugum.tur === 'DiziIlk') {
                yield* yapiIlkDegerAta(dizi[i], elDugum, t.satir);
              } else {
                const r = yield* ifadeDegerlendir(elDugum);
                dizi[i] = degerDonustur(r.deger, t.tip, tIsaretci, t.satir);
              }
            }
          }
        }
        kayit = { ad: t.ad, tip: t.tip, isaretci: tIsaretci, boyutlar: [n], sabitMi: !!t.sabitMi, deger: dizi };
      } else if (t.boyutlar.length === 2) {
        let n0;
        if (t.boyutlar[0] !== null) {
          const r0 = yield* ifadeDegerlendir(t.boyutlar[0]);
          n0 = Number(r0.deger) | 0;
        } else if (t.ilkDeger && t.ilkDeger.tur === 'DiziIlk') {
          n0 = t.ilkDeger.elemanlar.length;
        } else {
          throw new CMiniHata(`'${t.ad}' dizisinin boyutu belirtilmemiş`, t.satir);
        }
        const r1 = yield* ifadeDegerlendir(t.boyutlar[1]);
        const n1 = Number(r1.deger) | 0;
        const matris = Array.from({ length: n0 }, () => Array.from({ length: n1 }, () => varsayilanElemanDegeri(t.tip, tIsaretci, true)));
        if (t.ilkDeger && t.ilkDeger.tur === 'DiziIlk') {
          for (let i = 0; i < t.ilkDeger.elemanlar.length && i < n0; i++) {
            const alt = t.ilkDeger.elemanlar[i];
            if (alt.tur === 'Metin' && !tIsaretci) {
              metniCharDizisineYaz(matris[i], alt.deger, t.satir, t.ad);
            } else if (alt.tur === 'DiziIlk') {
              for (let j = 0; j < alt.elemanlar.length && j < n1; j++) {
                const r = yield* ifadeDegerlendir(alt.elemanlar[j]);
                matris[i][j] = degerDonustur(r.deger, t.tip, tIsaretci, t.satir);
              }
            }
          }
        }
        kayit = { ad: t.ad, tip: t.tip, isaretci: tIsaretci, boyutlar: [n0, n1], sabitMi: !!t.sabitMi, deger: matris };
      }

      if (statikAnahtar) statikYereller.set(statikAnahtar, kayit);
      hedefKapsam.set(t.ad, kayit);
    }
  }

  function* deyimCalistir(dugum) {
    switch (dugum.tur) {
      case 'Bos':
        return;

      case 'YapiTanimi':
        if (dugum.ad) yapilar.set(dugum.ad, dugum);
        return;

      case 'Blok': {
        const kapsamlar = aktifKapsamlar();
        kapsamlar.push(new Map());
        try {
          for (const d of dugum.deyimler) {
            yield* deyimCalistir(d);
          }
        } finally {
          kapsamlar.pop();
        }
        return;
      }

      case 'Tanim': {
        const kapsamlar = aktifKapsamlar();
        yield* tanimCalistir(dugum, kapsamlar[kapsamlar.length - 1], false, true);
        return;
      }

      case 'IfadeDeyimi':
        yield* satirBildir(dugum.satir);
        yield* ifadeDegerlendir(dugum.ifade);
        return;

      case 'Eger': {
        yield* satirBildir(dugum.satir);
        const k = yield* ifadeDegerlendir(dugum.kosul);
        if (dogruMu(k.deger)) {
          yield* deyimCalistir(dugum.dogruKol);
        } else if (dugum.yanlisKol) {
          yield* deyimCalistir(dugum.yanlisKol);
        }
        return;
      }

      case 'Ikensel': {
        while (true) {
          yield* satirBildir(dugum.satir);
          const k = yield* ifadeDegerlendir(dugum.kosul);
          if (!dogruMu(k.deger)) break;
          try {
            yield* deyimCalistir(dugum.govde);
          } catch (s) {
            if (s instanceof KirSinyali) break;
            if (s instanceof DevamSinyali) continue;
            throw s;
          }
        }
        return;
      }

      case 'YapIken': {
        while (true) {
          try {
            yield* deyimCalistir(dugum.govde);
          } catch (s) {
            if (s instanceof KirSinyali) break;
            if (!(s instanceof DevamSinyali)) throw s;
          }
          yield* satirBildir(dugum.kosulSatir);
          const k = yield* ifadeDegerlendir(dugum.kosul);
          if (!dogruMu(k.deger)) break;
        }
        return;
      }

      case 'DonguFor': {
        const kapsamlar = aktifKapsamlar();
        kapsamlar.push(new Map());
        try {
          if (dugum.baslangic) {
            yield* deyimCalistir(dugum.baslangic);
          }
          while (true) {
            yield* satirBildir(dugum.kosulSatir);
            if (dugum.kosul) {
              const k = yield* ifadeDegerlendir(dugum.kosul);
              if (!dogruMu(k.deger)) break;
            }
            try {
              yield* deyimCalistir(dugum.govde);
            } catch (s) {
              if (s instanceof KirSinyali) break;
              if (!(s instanceof DevamSinyali)) throw s;
            }
            if (dugum.artim) {
              yield* satirBildir(dugum.artim.satir);
              yield* ifadeDegerlendir(dugum.artim);
            }
          }
        } finally {
          kapsamlar.pop();
        }
        return;
      }

      case 'Secim': {
        yield* satirBildir(dugum.satir);
        const secimDeger = (yield* ifadeDegerlendir(dugum.ifade)).deger;
        let baslangicIndis = -1, varsayilanIndis = -1;
        for (let i = 0; i < dugum.kollar.length; i++) {
          const kol = dugum.kollar[i];
          if (kol.tur === 'default') {
            varsayilanIndis = i;
          } else {
            const kd = (yield* ifadeDegerlendir(kol.deger)).deger;
            if (Number(kd) === Number(secimDeger)) {
              baslangicIndis = i;
              break;
            }
          }
        }
        if (baslangicIndis === -1) baslangicIndis = varsayilanIndis;
        if (baslangicIndis !== -1) {
          try {
            for (let i = baslangicIndis; i < dugum.kollar.length; i++) {
              for (const d of dugum.kollar[i].deyimler) {
                yield* deyimCalistir(d);
              }
            }
          } catch (s) {
            if (!(s instanceof KirSinyali)) throw s;
          }
        }
        return;
      }

      case 'Kir':
        yield* satirBildir(dugum.satir);
        throw new KirSinyali();

      case 'Devam':
        yield* satirBildir(dugum.satir);
        throw new DevamSinyali();

      case 'Don': {
        yield* satirBildir(dugum.satir);
        if (dugum.ifade) {
          const r = yield* ifadeDegerlendir(dugum.ifade);
          throw new DonusSinyali(r.deger, r.tip, r.isaretci || 0);
        }
        throw new DonusSinyali(0, 'void', 0);
      }
    }
  }

  function* fonksiyonCagir(fn, argDegerler) {
    const yerelKapsam = new Map();
    for (let i = 0; i < fn.parametreler.length; i++) {
      const p = fn.parametreler[i];
      const arg = argDegerler[i];
      if (!p.ad) continue;
      const effIsaretci = (p.isaretci || 0) + (p.diziMi ? 1 : 0);
      yerelKapsam.set(p.ad, {
        ad: p.ad,
        tip: p.tip,
        isaretci: effIsaretci,
        boyutlar: null,
        sabitMi: !!p.sabitMi,
        deger: degerDonustur(arg.deger, p.tip, effIsaretci, fn.satir)
      });
    }
    yigin.push([yerelKapsam]);
    fonkAdYigini.push(fn.ad);
    if (ayrinti) cagriEtiketleri.push(`${fn.ad}(${[...yerelKapsam.values()].map((v) => `${v.ad}=${degerGoruntule(v.deger)}`).join(', ')})`);
    const donusIsaretci = fn.isaretci || 0;
    try {
      for (const d of fn.govde.deyimler) {
        yield* deyimCalistir(d);
      }
      const varsayilanDonus = (fn.donusTipi === 'void' && !donusIsaretci)
        ? 0
        : varsayilanElemanDegeri(fn.donusTipi, donusIsaretci, true);
      return { deger: varsayilanDonus, tip: fn.donusTipi, isaretci: donusIsaretci };
    } catch (s) {
      if (s instanceof DonusSinyali) {
        if (fn.donusTipi === 'void' && !donusIsaretci) {
          return { deger: 0, tip: 'void', isaretci: 0 };
        }
        const donusDeger = degerDonustur(s.deger, fn.donusTipi, donusIsaretci, fn.satir);
        return { deger: donusDeger, tip: fn.donusTipi, isaretci: donusIsaretci };
      }
      throw s;
    } finally {
      yigin.pop();
      fonkAdYigini.pop();
      if (ayrinti) cagriEtiketleri.pop();
    }
  }

  for (const b of ast.bildirimler) {
    if (b.tur === 'Fonksiyon') {
      fonksiyonlar.set(b.ad, b);
    } else if (b.tur === 'Tanim') {
      yield* tanimCalistir(b, globalKapsam, true, false);
    }
  }

  const mainFn = fonksiyonlar.get('main');
  if (!mainFn) throw new CMiniHata("'main' fonksiyonu bulunamadı", 1);

  try {
    const cagriYigini = [fonksiyonCagir(mainFn, [])];
    let gonderilen = undefined;
    let sonuc = { deger: 0, tip: 'int' };
    while (cagriYigini.length > 0) {
      const aktifGen = cagriYigini[cagriYigini.length - 1];
      const adim = aktifGen.next(gonderilen);
      gonderilen = undefined;
      if (adim.done) {
        cagriYigini.pop();
        if (cagriYigini.length === 0) {
          sonuc = adim.value;
        } else {
          gonderilen = adim.value;
        }
      } else {
        const v = adim.value;
        if (v && v.__icCagri) {
          if (cagriYigini.length >= 2500) {
            throw new CMiniHata('Özyineleme çok derine indi (sonsuz olabilir): fonksiyonun durma koşulu yok mu?', v.satir);
          }
          cagriYigini.push(fonksiyonCagir(v.fn, v.degerler));
        } else {
          gonderilen = yield v;
        }
      }
    }
    return { tur: 'bitti', kod: Number(sonuc.deger) | 0 };
  } catch (s) {
    if (s instanceof CikisSinyali) {
      return { tur: 'bitti', kod: s.kod };
    }
    throw s;
  }
}

const CMini = { derle, calistir, CMiniHata };
export default CMini;
