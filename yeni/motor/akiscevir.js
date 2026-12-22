// OTOMATİK ÜRETİLDİ: node yeni/araclar/motor-kopyala.mjs — kaynak cmini/akiscevir.js; burada düzenleme yapma.
'use strict';

const boyut = d => {
  const L = (d.metin || '').length * 7.4;
  if (d.tip === 'birles') return { w: 16, h: 16 }; // birleşme noktası: küçük daire
  return d.tip === 'karar'
    ? { w: Math.max(150, L + 70), h: 80 }
    : d.tip === 'dongu'
      ? { w: Math.max(160, L + 60), h: 60 }
      : d.tip === 'bas'
      ? { w: Math.max(110, L + 40), h: 40 }
      : { w: Math.max(130, L + 40), h: 46 };
};

// ==================== 1) koddanDiyagram ====================

function oncelik(dugum) {
  if (!dugum) return 99;
  switch (dugum.tur) {
    case 'Virgul': return 1;
    case 'Atama': return 2;
    case 'Uclu': return 3;
    case 'Mantiksal': return dugum.op === '||' ? 4 : 5;
    case 'Ikili':
      switch (dugum.op) {
        case '|': return 6;
        case '^': return 7;
        case '&': return 8;
        case '==': case '!=': return 9;
        case '<': case '>': case '<=': case '>=': return 10;
        case '<<': case '>>': return 11;
        case '+': case '-': return 12;
        case '*': case '/': case '%': return 13;
        default: return 13;
      }
    case 'Tekli':
    case 'OnEk':
    case 'Adres':
    case 'TipDonusumu':
    case 'BoyutTip':
    case 'BoyutIfade':
      return 14;
    case 'SonEk':
    case 'Cagri':
    case 'DiziErisim':
    case 'Uye':
      return 15;
    default:
      return 16;
  }
}

function metinKacisli(s) {
  return '"' + String(s)
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n')
    .replace(/\t/g, '\\t')
    .replace(/\r/g, '\\r') + '"';
}

function ifadeMetni(dugum, kararMi = false, zorlaOndalik = false) {
  if (!dugum) return '';
  switch (dugum.tur) {
    case 'Sayi': {
      if (dugum.veriTipi === 'char') {
        return `'${String.fromCharCode(dugum.deger)}'`;
      }
      let s = String(dugum.deger);
      if ((zorlaOndalik || dugum.veriTipi === 'float' || dugum.veriTipi === 'double') && !s.includes('.') && !s.includes('e') && !s.includes('E')) {
        s += '.0';
      }
      return s;
    }
    case 'Metin':
      return metinKacisli(dugum.deger);
    case 'Degisken':
      return dugum.ad;
    case 'DiziErisim':
      return `${ifadeMetni(dugum.dizi, false)}[${ifadeMetni(dugum.indis, false)}]`;
    case 'Uye': {
      const ns = ifadeMetni(dugum.nesne, false);
      return `${oncelik(dugum.nesne) < 15 ? '(' + ns + ')' : ns}${dugum.ok ? '->' : '.'}${dugum.ad}`;
    }
    case 'DiziIlk':
      return `{${dugum.elemanlar.map(a => ifadeMetni(a, false)).join(', ')}}`;
    case 'Cagri':
      return `${dugum.ad}(${dugum.argumanlar.map(a => ifadeMetni(a, false)).join(', ')})`;
    case 'Adres':
      return `&${ifadeMetni(dugum.hedef, false)}`;
    case 'TipDonusumu': {
      const ic = ifadeMetni(dugum.ifade, false);
      const par = oncelik(dugum.ifade) < 14 ? `(${ic})` : ic;
      return `(${dugum.hedefTip})${par}`;
    }
    case 'BoyutTip':
      return `sizeof(${dugum.tip})`;
    case 'BoyutIfade':
      return `sizeof(${ifadeMetni(dugum.ifade, false)})`;
    case 'OnEk':
      return `${dugum.op}${ifadeMetni(dugum.hedef, false)}`;
    case 'SonEk':
      return `${ifadeMetni(dugum.hedef, false)}${dugum.op}`;
    case 'Tekli': {
      if (dugum.op === '!' && kararMi) {
        const ic = ifadeMetni(dugum.ifade, true);
        const par = oncelik(dugum.ifade) < 14 ? `(${ic})` : ic;
        return `DEĞİL ${par}`;
      }
      const ic = ifadeMetni(dugum.ifade, kararMi, zorlaOndalik && dugum.op === '-');
      const par = oncelik(dugum.ifade) < 14 ? `(${ic})` : ic;
      return `${dugum.op}${par}`;
    }
    case 'Ikili':
    case 'Mantiksal': {
      const p = oncelik(dugum);
      let sol = ifadeMetni(dugum.sol, kararMi);
      let sag = ifadeMetni(dugum.sag, kararMi);
      if (oncelik(dugum.sol) < p) sol = `(${sol})`;
      if (oncelik(dugum.sag) < p || (oncelik(dugum.sag) === p && ['-', '/', '%'].includes(dugum.op))) {
        sag = `(${sag})`;
      }
      let op = dugum.op;
      if (kararMi) {
        if (op === '==') op = '=';
        else if (op === '!=') op = '≠';
        else if (op === '<=') op = '≤';
        else if (op === '>=') op = '≥';
        else if (op === '&&') op = 'VE';
        else if (op === '||') op = 'VEYA';
      }
      return `${sol} ${op} ${sag}`;
    }
    case 'Uclu':
      return `${ifadeMetni(dugum.kosul, false)} ? ${ifadeMetni(dugum.dogru, false)} : ${ifadeMetni(dugum.yanlis, false)}`;
    case 'Atama':
      return `${ifadeMetni(dugum.sol, false)} ${dugum.op} ${ifadeMetni(dugum.sag, false)}`;
    case 'Virgul':
      return `${ifadeMetni(dugum.sol, false)}, ${ifadeMetni(dugum.sag, false)}`;
    default:
      return '';
  }
}

function islemIfadeMetni(ifade) {
  if (!ifade) return '';
  if (ifade.tur === 'Virgul') {
    return `${islemIfadeMetni(ifade.sol)}; ${islemIfadeMetni(ifade.sag)}`;
  }
  if (ifade.tur === 'OnEk' || ifade.tur === 'SonEk') {
    const h = ifadeMetni(ifade.hedef, false);
    const op = ifade.op === '++' ? '+' : '-';
    return `${h} = ${h} ${op} 1`;
  }
  if (ifade.tur === 'Atama') {
    const sol = ifadeMetni(ifade.sol, false);
    if (ifade.op === '=') {
      const sag = ifadeMetni(ifade.sag, false);
      return `${sol} = ${ifade.sag.tur === 'Virgul' ? '(' + sag + ')' : sag}`;
    }
    const bazOp = ifade.op.slice(0, -1);
    const birlesik = { tur: 'Ikili', op: bazOp, sol: ifade.sol, sag: ifade.sag };
    return `${sol} = ${ifadeMetni(birlesik, false)}`;
  }
  return ifadeMetni(ifade, false);
}

function printfCiktiMetni(argumanlar) {
  if (!argumanlar || argumanlar.length === 0) return null;
  const ilk = argumanlar[0];
  if (ilk.tur !== 'Metin') {
    return `${argumanlar.map(a => ifadeMetni(a, false)).join(', ')} yaz`;
  }
  const bicim = ilk.deger;
  const parcalar = [];
  const re = /%%|%[-0+ #]*(?:\d+|\*)?(?:\.(?:\d+|\*))?(?:hh|h|ll|l|L|z)?[diouxXfeEgGcsp]/g;
  let sonIndis = 0;
  let argIndis = 1;
  let es;

  function duzEkle(ham) {
    const temiz = ham.replace(/[\n\t\r]+/g, ' ').trim();
    if (temiz.length > 0) {
      parcalar.push(`"${temiz}"`);
    }
  }

  while ((es = re.exec(bicim)) !== null) {
    if (es.index > sonIndis) {
      duzEkle(bicim.slice(sonIndis, es.index));
    }
    if (es[0] === '%%') {
      duzEkle('%');
    } else if (argIndis < argumanlar.length) {
      parcalar.push(ifadeMetni(argumanlar[argIndis++], false));
    }
    sonIndis = re.lastIndex;
  }
  if (sonIndis < bicim.length) {
    duzEkle(bicim.slice(sonIndis));
  }
  if (parcalar.length === 0) return null;
  return `${parcalar.join(', ')} yaz`;
}

function scanfGirisMetni(argumanlar) {
  const hedefler = [];
  for (let i = 1; i < argumanlar.length; i++) {
    const arg = argumanlar[i];
    if (arg.tur === 'Adres') {
      hedefler.push(ifadeMetni(arg.hedef, false));
    } else {
      hedefler.push(ifadeMetni(arg, false));
    }
  }
  return `${hedefler.join(', ')} oku`;
}

function fonksiyonKaynagi(kaynak, satir) {
  const satirlar = String(kaynak).split('\n');
  let bas = Math.max(0, (satir || 1) - 1);
  const metin = satirlar.slice(bas).join('\n');
  let derin = 0, basladi = false, i = 0;
  for (; i < metin.length; i++) {
    const c = metin[i];
    if (c === '"' || c === "'") {
      const q = c; i++;
      while (i < metin.length && metin[i] !== q) { if (metin[i] === '\\') i++; i++; }
      continue;
    }
    if (c === '/' && metin[i + 1] === '/') { while (i < metin.length && metin[i] !== '\n') i++; continue; }
    if (c === '/' && metin[i + 1] === '*') { i = metin.indexOf('*/', i + 2); if (i < 0) break; i++; continue; }
    if (c === '{') { derin++; basladi = true; }
    else if (c === '}') { derin--; if (basladi && derin === 0) return metin.slice(0, i + 1).trim(); }
  }
  return null;
}

function tipMetniOlustur(t) {
  return String(t.tip) + '*'.repeat(t.isaretci || 0);
}

function ilkAtamaMetni(ad, tip, ilk, yapilar) {
  const yap = yapilar.find(y => 'struct ' + y.ad === tip);
  const parcalar = [];
  (ilk.elemanlar || []).forEach((e, i) => {
    const u = yap && yap.uyeler[i];
    const hedef = u ? `${ad}.${u.ad}` : `${ad}[${i}]`;
    if (e.tur === 'DiziIlk') parcalar.push(ilkAtamaMetni(hedef, u ? u.tip : '', e, yapilar));
    else if (e.tur === 'Metin' && u && u.boyutlar && u.boyutlar.length) parcalar.push(`strcpy(${hedef}, ${ifadeMetni(e, false)})`);
    else parcalar.push(`${hedef} = ${ifadeMetni(e, false)}`);
  });
  return parcalar.join('; ');
}

function koddanDiyagram(kaynak, CMini) {
  const ast = CMini.derle(kaynak);
  const uyarilar = [];
  const tipler = {}, boyutlar = {};
  const digerFonksiyonlar = [];
  const globalIlkler = [];
  const yapilar = [];
  const fonksiyonlar = [];
  let mainFonk = null;

  for (const b of ast.bildirimler) {
    if (b.tur === 'YapiTanimi') {
      yapilar.push({ ad: b.ad, uyeler: b.uyeler || [] });
    } else if (b.tur === 'Fonksiyon') {
      if (b.ad === 'main') mainFonk = b;
      else {
        digerFonksiyonlar.push(b.ad);
        const kay = fonksiyonKaynagi(kaynak, b.satir);
        if (kay) fonksiyonlar.push(kay);
      }
    } else if (b.tur === 'Tanim') {
      for (const t of b.tanimlar) {
        tipler[t.ad] = tipMetniOlustur(t);
        if (t.boyutlar?.length) boyutlar[t.ad] = t.boyutlar.map(b => ifadeMetni(b));
        if ((!t.boyutlar || t.boyutlar.length === 0) && t.ilkDeger != null) {
          globalIlkler.push(t);
        }
      }
    }
  }

  if (digerFonksiyonlar.length > 0) {
    uyarilar.push(`Fonksiyonlar diyagrama alınmadı: ${digerFonksiyonlar.join(', ')}` + (fonksiyonlar.length ? ' (koda aynen eklenir)' : ''));
  }

  let sonrakiId = 1;
  const dugumler = [];
  const hamOklar = [];
  const sonBaglantilar = [];

  let suankiSatir = 0;
  function dugumOlustur(tip, metin, x, y) {
    const d = { id: sonrakiId++, tip, metin, x, y };
    if (suankiSatir) d.satir = suankiSatir;
    dugumler.push(d);
    return d;
  }

  function okEkle(a, ap, b, bp, et = '', kanalYonu = null) {
    hamOklar.push({ id: sonrakiId++, a, ap, b, bp, et, kanalYonu });
  }

  function bagla(cikislar, hedefId, zorlaKanalYonu = null) {
    for (const c of cikislar) {
      const kYon = zorlaKanalYonu || c.kanalYonu || null;
      const ap = c.ap || (kYon === 'sol' ? 'l' : kYon === 'sag' ? 'r' : 'b');
      const bp = c.bp || (kYon === 'sol' ? 'l' : kYon === 'sag' ? 'r' : 't');
      okEkle(c.id, ap, hedefId, bp, c.et || '', kYon);
    }
  }

  const STEP_Y = 120;

  // İki ya da daha çok yol birleşirken oklar aynı çizgiye binmesin diye birleşme noktası (küçük daire, tip 'birles') konur.
  // Oklar daireye ayrı ayrı girer (soldan gelen sol, sağdan gelen sağ, düz gelen üst noktaya); daireden devamına tek ok çıkar.
  function birlesmeKur(cikislar, x, sonY, dugumListesi) {
    if (cikislar.length < 2) return { cikislar, sonY };
    const j = dugumOlustur('birles', '', x, sonY - 40);
    delete j.satir; // koda karşılık gelmez, satır vurgusuna katılmaz
    dugumListesi.push(j);
    const harita = new Map(dugumler.map(d => [d.id, d]));
    for (const c of cikislar) {
      const kYon = c.kanalYonu || null;
      let bp;
      if (kYon) bp = kYon === 'sol' ? 'l' : 'r';
      else { const kx = harita.get(c.id).x; bp = kx < x ? 'l' : kx > x ? 'r' : 't'; }
      okEkle(c.id, c.ap || 'b', j.id, bp, c.et || '', kYon);
    }
    return { cikislar: [{ id: j.id, ap: 'b', bp: 't', et: '' }], sonY: sonY + 50 };
  }

  function tanimDugumleri(tanimDeyimi, x, y) {
    let giris = null;
    let acik = [];
    let curY = y;
    const altDugumler = [];
    for (const t of tanimDeyimi.tanimlar) {
      tipler[t.ad] = tipMetniOlustur(t);
      if (t.boyutlar?.length) boyutlar[t.ad] = t.boyutlar.map(b => ifadeMetni(b));
      if (t.boyutlar && t.boyutlar.length === 1 && t.ilkDeger && t.ilkDeger.tur === 'DiziIlk' && !t.ilkDeger.elemanlar.some(e => e.tur === 'DiziIlk')) {
        const dz = dugumOlustur('islem', ilkAtamaMetni(t.ad, 'dizi', t.ilkDeger, yapilar), x, curY);
        altDugumler.push(dz);
        if (giris === null) giris = dz.id;
        if (acik.length > 0) bagla(acik, dz.id);
        acik = [{ id: dz.id, ap: 'b', bp: 't', et: '' }];
        curY += STEP_Y;
      } else if (t.boyutlar && t.boyutlar.length === 1 && t.tip === 'char' && t.ilkDeger && t.ilkDeger.tur === 'Metin') {
        const dz = dugumOlustur('islem', `strcpy(${t.ad}, ${ifadeMetni(t.ilkDeger, false)})`, x, curY);
        altDugumler.push(dz);
        if (giris === null) giris = dz.id;
        if (acik.length > 0) bagla(acik, dz.id);
        acik = [{ id: dz.id, ap: 'b', bp: 't', et: '' }];
        curY += STEP_Y;
      } else if ((!t.boyutlar || t.boyutlar.length === 0) && t.ilkDeger != null) {
        const ond = t.tip === 'float' || t.tip === 'double';
        const metin = t.ilkDeger.tur === 'DiziIlk' ? ilkAtamaMetni(t.ad, t.tip, t.ilkDeger, yapilar) : `${t.ad} = ${ifadeMetni(t.ilkDeger, false, ond)}`;
        const d = dugumOlustur('islem', metin, x, curY);
        altDugumler.push(d);
        if (giris === null) giris = d.id;
        if (acik.length > 0) bagla(acik, d.id);
        acik = [{ id: d.id, ap: 'b', bp: 't', et: '' }];
        curY += STEP_Y;
      }
    }
    return { giris, cikislar: acik, sonY: curY, dugumler: altDugumler };
  }

  function deyimListesiYerlestir(deyimler, x, y, baglam) {
    let giris = null;
    let acik = null;
    let curY = y;
    const altDugumler = [];

    for (const d of deyimler) {
      const r = deyimYerlestir(d, x, curY, baglam);
      if (r.giris !== null) {
        if (giris === null) {
          giris = r.giris;
        } else if (acik && acik.length > 0) {
          bagla(acik, r.giris);
        }
        acik = r.cikislar;
        curY = r.sonY;
        for (const nd of r.dugumler) altDugumler.push(nd);
      }
    }
    return {
      giris,
      cikislar: acik === null ? [] : acik,
      sonY: curY,
      dugumler: altDugumler
    };
  }

  function deyimYerlestir(deyim, x, y, baglam) {
    const oncekiSatir = suankiSatir;
    if (deyim && deyim.satir) suankiSatir = deyim.satir;
    try { return deyimYerlestirIc(deyim, x, y, baglam); } finally { suankiSatir = oncekiSatir; }
  }

  function deyimYerlestirIc(deyim, x, y, baglam) {
    if (!deyim || deyim.tur === 'Bos') {
      return { giris: null, cikislar: [], sonY: y, dugumler: [] };
    }

    switch (deyim.tur) {
      case 'Blok':
        return deyimListesiYerlestir(deyim.deyimler, x, y, baglam);

      case 'Tanim':
        return tanimDugumleri(deyim, x, y);

      case 'IfadeDeyimi': {
        const ifd = deyim.ifade;
        if (!ifd) return { giris: null, cikislar: [], sonY: y, dugumler: [] };
        if (ifd.tur === 'Cagri') {
          if (['getch', 'getche', 'getchar', 'system', 'clrscr'].includes(ifd.ad)) {
            return { giris: null, cikislar: [], sonY: y, dugumler: [] };
          }
          if (ifd.ad === 'scanf') {
            const metin = scanfGirisMetni(ifd.argumanlar);
            const d = dugumOlustur('giris', metin, x, y);
            d.kaynak = { metin, tip: d.tip, cagri: ifadeMetni(ifd) };
            return {
              giris: d.id,
              cikislar: [{ id: d.id, ap: 'b', bp: 't', et: '' }],
              sonY: y + STEP_Y,
              dugumler: [d]
            };
          }
          if (ifd.ad === 'printf') {
            const metin = printfCiktiMetni(ifd.argumanlar);
            if (!metin) return { giris: null, cikislar: [], sonY: y, dugumler: [] };
            const d = dugumOlustur('cikti', metin, x, y);
            d.kaynak = { metin, tip: d.tip, cagri: ifadeMetni(ifd) };
            return {
              giris: d.id,
              cikislar: [{ id: d.id, ap: 'b', bp: 't', et: '' }],
              sonY: y + STEP_Y,
              dugumler: [d]
            };
          }
        }
        const metin = islemIfadeMetni(ifd);
        const d = dugumOlustur('islem', metin, x, y);
        return {
          giris: d.id,
          cikislar: [{ id: d.id, ap: 'b', bp: 't', et: '' }],
          sonY: y + STEP_Y,
          dugumler: [d]
        };
      }

      case 'Eger': {
        const kMetin = ifadeMetni(deyim.kosul, true);
        const kDugum = dugumOlustur('karar', kMetin, x, y);
        const yAlt = y + STEP_Y;

        // Önce yanlisKol var mı ve düğüm üretiyor mu kontrol et
        let yanlisSonuc = null;
        if (deyim.yanlisKol) {
          yanlisSonuc = deyimYerlestir(deyim.yanlisKol, 0, yAlt, baglam);
        }

        if (yanlisSonuc && yanlisSonuc.giris !== null) {
          const dogruSonuc = deyimYerlestir(deyim.dogruKol, 0, yAlt, baglam);
          if (dogruSonuc.giris !== null) {
            const dogruMaxSag = Math.max(...dogruSonuc.dugumler.map(d => d.x + boyut(d).w / 2));
            const yanlisMinSol = Math.min(...yanlisSonuc.dugumler.map(d => d.x - boyut(d).w / 2));
            const dxSol = Math.floor(Math.min(-100, -(dogruMaxSag + 30)) / 10) * 10;
            const dxSag = Math.ceil(Math.max(100, -yanlisMinSol + 30) / 10) * 10;

            for (const d of dogruSonuc.dugumler) d.x += x + dxSol;
            for (const d of yanlisSonuc.dugumler) d.x += x + dxSag;

            okEkle(kDugum.id, 'l', dogruSonuc.giris, 't', 'EVET', null);
            okEkle(kDugum.id, 'r', yanlisSonuc.giris, 't', 'HAYIR', null);

            const tumD = [kDugum, ...dogruSonuc.dugumler, ...yanlisSonuc.dugumler];
            const bir = birlesmeKur([...dogruSonuc.cikislar, ...yanlisSonuc.cikislar], x, Math.max(dogruSonuc.sonY, yanlisSonuc.sonY), tumD);
            return { giris: kDugum.id, cikislar: bir.cikislar, sonY: bir.sonY, dugumler: tumD };
          } else {
            // Doğru kol boş, yanlış kol dolu
            for (const d of yanlisSonuc.dugumler) d.x += x;
            okEkle(kDugum.id, 'b', yanlisSonuc.giris, 't', 'HAYIR', null);
            const tumD = [kDugum, ...yanlisSonuc.dugumler];
            const bir = birlesmeKur([
              ...yanlisSonuc.cikislar,
              { id: kDugum.id, ap: 'r', bp: 'r', et: 'EVET', kanalYonu: 'sag' }
            ], x, yanlisSonuc.sonY, tumD);
            return { giris: kDugum.id, cikislar: bir.cikislar, sonY: bir.sonY, dugumler: tumD };
          }
        } else {
          // Else'siz if
          const dogruSonuc = deyimYerlestir(deyim.dogruKol, x, yAlt, baglam);
          if (dogruSonuc.giris !== null) {
            okEkle(kDugum.id, 'b', dogruSonuc.giris, 't', 'EVET', null);
            const tumD = [kDugum, ...dogruSonuc.dugumler];
            const bir = birlesmeKur([
              ...dogruSonuc.cikislar,
              { id: kDugum.id, ap: 'r', bp: 'r', et: 'HAYIR', kanalYonu: 'sag' }
            ], x, dogruSonuc.sonY, tumD);
            return { giris: kDugum.id, cikislar: bir.cikislar, sonY: bir.sonY, dugumler: tumD };
          } else {
            const tumD = [kDugum];
            const bir = birlesmeKur([
              { id: kDugum.id, ap: 'b', bp: 't', et: 'EVET' },
              { id: kDugum.id, ap: 'r', bp: 'r', et: 'HAYIR', kanalYonu: 'sag' }
            ], x, yAlt, tumD);
            return { giris: kDugum.id, cikislar: bir.cikislar, sonY: bir.sonY, dugumler: tumD };
          }
        }
      }

      case 'Ikensel': {
        const kMetin = ifadeMetni(deyim.kosul, true);
        const kDugum = dugumOlustur('dongu', kMetin, x, y);
        const kirCikislar = [];
        const devamCikislar = [];
        const altBaglam = { kirCikislar, devamCikislar };
        const govdeSonuc = deyimYerlestir(deyim.govde, x, y + STEP_Y, altBaglam);

        if (govdeSonuc.giris !== null) {
          okEkle(kDugum.id, 'b', govdeSonuc.giris, 't', 'EVET', null);
          for (const c of [...govdeSonuc.cikislar, ...devamCikislar]) {
            const ap = c.et ? (c.ap || 'l') : 'l';
            const kYon = ap === 'l' ? 'sol' : 'sag';
            const bp = ap === 'l' ? 'l' : 'r';
            okEkle(c.id, ap, kDugum.id, bp, c.et || '', kYon);
          }
        } else {
          okEkle(kDugum.id, 'l', kDugum.id, 'l', 'EVET', 'sol');
        }

        return {
          giris: kDugum.id,
          cikislar: [
            { id: kDugum.id, ap: 'r', bp: 'r', et: 'HAYIR', kanalYonu: 'sag' },
            ...kirCikislar
          ],
          sonY: govdeSonuc.sonY,
          dugumler: [kDugum, ...govdeSonuc.dugumler]
        };
      }

      case 'DonguFor': {
        // tek altıgen "ilk; koşul; artım": gövde sağda, çıkış altta, gövdeden dönüş altıgenin üstüne
        const SAG_ADIM = 300;
        let baslikIlk = '';
        if (deyim.baslangic) {
          const dIs = dugumler.length, oIs = hamOklar.length;
          deyimYerlestir(deyim.baslangic, x, y, baglam);
          baslikIlk = dugumler.splice(dIs).map(d => d.metin).join(', ');
          hamOklar.splice(oIs);
        }
        const kMetin = deyim.kosul ? ifadeMetni(deyim.kosul, true) : '';
        let artimMetni = deyim.artim ? islemIfadeMetni(deyim.artim) : '';
        artimMetni = artimMetni.replace(/^(\w+) = \1 \+ 1$/, '$1++').replace(/^(\w+) = \1 - 1$/, '$1--');
        const kDugum = dugumOlustur('dongu', `${baslikIlk}; ${kMetin}; ${artimMetni}`, x, y);
        const kirCikislar = [];
        const devamCikislar = [];
        const govdeSonuc = deyimYerlestir(deyim.govde, x + SAG_ADIM, y, { kirCikislar, devamCikislar });
        if (govdeSonuc.giris !== null) {
          okEkle(kDugum.id, 'r', govdeSonuc.giris, 'l', '', null);
          for (const c of [...govdeSonuc.cikislar, ...devamCikislar]) {
            const ap = c.ap && c.ap !== 'l' ? c.ap : (c.ap === 'l' ? 'b' : 'r');
            okEkle(c.id, ap, kDugum.id, 't', c.et || '', 'sag');
          }
        } else {
          okEkle(kDugum.id, 'r', kDugum.id, 't', '', 'sag');
        }
        return {
          giris: kDugum.id,
          cikislar: [{ id: kDugum.id, ap: 'b', bp: 't', et: '' }, ...kirCikislar],
          sonY: Math.max(y + STEP_Y, govdeSonuc.giris !== null ? govdeSonuc.sonY : 0),
          dugumler: [kDugum, ...govdeSonuc.dugumler]
        };
      }

      case 'YapIken': {
        const kirCikislar = [];
        const devamCikislar = [];
        const altBaglam = { kirCikislar, devamCikislar };
        const govdeSonuc = deyimYerlestir(deyim.govde, x, y, altBaglam);
        const kMetin = ifadeMetni(deyim.kosul, true);
        const kDugum = dugumOlustur('karar', kMetin, x, govdeSonuc.sonY);
        if (deyim.kosulSatir) kDugum.satir = deyim.kosulSatir;

        if (govdeSonuc.giris !== null) {
          bagla(govdeSonuc.cikislar, kDugum.id);
          for (const dc of devamCikislar) {
            okEkle(dc.id, dc.ap || 'l', kDugum.id, 'l', dc.et || '', (dc.ap || 'l') === 'l' ? 'sol' : 'sag');
          }
          okEkle(kDugum.id, 'l', govdeSonuc.giris, 'l', 'EVET', 'sol');
        } else {
          okEkle(kDugum.id, 'l', kDugum.id, 'l', 'EVET', 'sol');
        }

        return {
          giris: govdeSonuc.giris !== null ? govdeSonuc.giris : kDugum.id,
          cikislar: [
            { id: kDugum.id, ap: 'b', bp: 't', et: 'HAYIR' },
            ...kirCikislar
          ],
          sonY: govdeSonuc.sonY + STEP_Y,
          dugumler: [...govdeSonuc.dugumler, kDugum]
        };
      }

      case 'Secim': {
        // Art arda boş case'leri birleştir
        const gruplar = [];
        let bekleyenKosullar = [];
        let defaultDeyimler = null;

        for (const kol of deyim.kollar) {
          if (kol.tur === 'case') {
            const esitlik = { tur: 'Ikili', op: '==', sol: deyim.ifade, sag: kol.deger };
            bekleyenKosullar.push(ifadeMetni(esitlik, true));
            if (kol.deyimler && kol.deyimler.length > 0) {
              gruplar.push({
                kosulMetni: bekleyenKosullar.join(' VEYA '),
                deyimler: kol.deyimler
              });
              bekleyenKosullar = [];
            }
          } else if (kol.tur === 'default') {
            defaultDeyimler = kol.deyimler || [];
          }
        }
        if (bekleyenKosullar.length > 0) {
          gruplar.push({
            kosulMetni: bekleyenKosullar.join(' VEYA '),
            deyimler: []
          });
        }

        const altDugumler = [];
        const switchKirCikislar = [];
        let curY = y;
        let ilkGiris = null;
        let oncekiHayir = null;
        let asagiDusenCikislar = [];

        for (let i = 0; i < gruplar.length; i++) {
          const g = gruplar[i];
          const kDugum = dugumOlustur('karar', g.kosulMetni, x, curY);
          if (deyim.satir) kDugum.satir = deyim.satir;
          altDugumler.push(kDugum);
          if (ilkGiris === null) ilkGiris = kDugum.id;
          if (oncekiHayir) {
            okEkle(oncekiHayir.id, 'r', kDugum.id, 'r', 'HAYIR', 'sag');
          }
          curY += STEP_Y;

          const kolBaglam = {
            kirCikislar: switchKirCikislar,
            devamCikislar: baglam ? baglam.devamCikislar : []
          };
          const kolSonuc = deyimListesiYerlestir(g.deyimler, x, curY, kolBaglam);
          curY = kolSonuc.sonY;
          for (const d of kolSonuc.dugumler) altDugumler.push(d);

          if (kolSonuc.giris !== null) {
            okEkle(kDugum.id, 'b', kolSonuc.giris, 't', 'EVET', null);
            for (const ac of asagiDusenCikislar) {
              okEkle(ac.id, ac.ap || 'l', kolSonuc.giris, 'l', ac.et || '', 'sol');
            }
            asagiDusenCikislar = kolSonuc.cikislar;
          } else {
            asagiDusenCikislar.push({ id: kDugum.id, ap: 'b', bp: 't', et: 'EVET' });
          }

          oncekiHayir = kDugum;
        }

        if (defaultDeyimler && defaultDeyimler.length > 0) {
          const kolBaglam = {
            kirCikislar: switchKirCikislar,
            devamCikislar: baglam ? baglam.devamCikislar : []
          };
          const defSonuc = deyimListesiYerlestir(defaultDeyimler, x, curY, kolBaglam);
          curY = defSonuc.sonY;
          for (const d of defSonuc.dugumler) altDugumler.push(d);

          if (defSonuc.giris !== null) {
            if (ilkGiris === null) ilkGiris = defSonuc.giris;
            if (oncekiHayir) {
              okEkle(oncekiHayir.id, 'r', defSonuc.giris, 'r', 'HAYIR', 'sag');
              oncekiHayir = null;
            }
            for (const ac of asagiDusenCikislar) {
              okEkle(ac.id, ac.ap || 'l', defSonuc.giris, 'l', ac.et || '', 'sol');
            }
            asagiDusenCikislar = defSonuc.cikislar;
          }
        }

        const sonCikislar = [...switchKirCikislar, ...asagiDusenCikislar];
        if (oncekiHayir) {
          sonCikislar.push({ id: oncekiHayir.id, ap: 'r', bp: 'r', et: 'HAYIR', kanalYonu: 'sag' });
        }

        return {
          giris: ilkGiris,
          cikislar: sonCikislar,
          sonY: curY,
          dugumler: altDugumler
        };
      }

      case 'Kir': {
        return {
          giris: null,
          cikislar: [],
          sonY: y,
          dugumler: [],
          ozel: 'kir'
        };
      }

      case 'Devam': {
        return {
          giris: null,
          cikislar: [],
          sonY: y,
          dugumler: [],
          ozel: 'devam'
        };
      }

      case 'Don': {
        return {
          giris: null,
          cikislar: [],
          sonY: y,
          dugumler: [],
          ozel: 'don'
        };
      }

      default:
        return { giris: null, cikislar: [], sonY: y, dugumler: [] };
    }
  }

  // Kir, Devam, Don deyimlerini acik cikislari yakalayacak sekilde sarmala
  const asilDeyimListesiYerlestir = deyimListesiYerlestir;
  deyimListesiYerlestir = function (deyimler, x, y, baglam) {
    let giris = null;
    let acik = null;
    let curY = y;
    const altDugumler = [];

    for (const d of deyimler) {
      if (d.tur === 'Kir') {
        if (acik && acik.length > 0 && baglam && baglam.kirCikislar) {
          for (const c of acik) {
            baglam.kirCikislar.push({
              id: c.id,
              ap: c.et ? (c.ap || 'r') : 'r',
              bp: 'r',
              et: c.et || '',
              kanalYonu: (c.et && c.ap === 'l') ? 'sol' : 'sag'
            });
          }
        }
        acik = [];
        break;
      }
      if (d.tur === 'Devam') {
        if (acik && acik.length > 0 && baglam && baglam.devamCikislar) {
          for (const c of acik) {
            baglam.devamCikislar.push({
              id: c.id,
              ap: c.et ? (c.ap || 'l') : 'l',
              bp: 'l',
              et: c.et || '',
              kanalYonu: (c.et && c.ap === 'r') ? 'sag' : 'sol'
            });
          }
        }
        acik = [];
        break;
      }
      if (d.tur === 'Don') {
        if (acik && acik.length > 0) {
          for (const c of acik) {
            sonBaglantilar.push(c);
          }
        }
        acik = [];
        break;
      }

      const r = deyimYerlestir(d, x, curY, baglam);
      if (r.ozel === 'kir') {
        if (acik && acik.length > 0 && baglam && baglam.kirCikislar) {
          for (const c of acik) {
            baglam.kirCikislar.push({
              id: c.id,
              ap: c.et ? (c.ap || 'r') : 'r',
              bp: 'r',
              et: c.et || '',
              kanalYonu: (c.et && c.ap === 'l') ? 'sol' : 'sag'
            });
          }
        }
        acik = [];
        break;
      }
      if (r.ozel === 'devam') {
        if (acik && acik.length > 0 && baglam && baglam.devamCikislar) {
          for (const c of acik) {
            baglam.devamCikislar.push({
              id: c.id,
              ap: c.et ? (c.ap || 'l') : 'l',
              bp: 'l',
              et: c.et || '',
              kanalYonu: (c.et && c.ap === 'r') ? 'sag' : 'sol'
            });
          }
        }
        acik = [];
        break;
      }
      if (r.ozel === 'don') {
        if (acik && acik.length > 0) {
          for (const c of acik) {
            sonBaglantilar.push(c);
          }
        }
        acik = [];
        break;
      }

      if (r.giris !== null) {
        if (giris === null) {
          giris = r.giris;
        } else if (acik && acik.length > 0) {
          bagla(acik, r.giris);
        }
        acik = r.cikislar;
        curY = r.sonY;
        for (const nd of r.dugumler) altDugumler.push(nd);
      }
    }

    return {
      giris,
      cikislar: acik === null ? [] : acik,
      sonY: curY,
      dugumler: altDugumler
    };
  };

  // Tek deyimli kol (ör. if (cond) continue; veya if (cond) break; veya if (cond) return 0;) için:
  const asilDeyimYerlestir = deyimYerlestir;
  deyimYerlestir = function (deyim, x, y, baglam) {
    if (deyim && ['Kir', 'Devam', 'Don'].includes(deyim.tur)) {
      return deyimListesiYerlestir([deyim], x, y, baglam);
    }
    if (deyim && deyim.tur === 'Eger') {
      // Eger'in dogruKol veya yanlisKol'u doğrudan Kir/Devam/Don ise özel bağla
      const kMetin = ifadeMetni(deyim.kosul, true);
      const kDugum = dugumOlustur('karar', kMetin, x, y);
      if (deyim.satir) kDugum.satir = deyim.satir;
      const yAlt = y + STEP_Y;

      function kolCoz(kol, varsayilanAp, et, xKol) {
        if (!kol) return { tur: 'bos', et };
        const tek = kol.tur === 'Blok' && kol.deyimler.length === 1 ? kol.deyimler[0] : kol;
        if (tek.tur === 'Kir') return { tur: 'kir', et };
        if (tek.tur === 'Devam') return { tur: 'devam', et };
        if (tek.tur === 'Don') return { tur: 'don', et };
        const s = deyimListesiYerlestir(kol.tur === 'Blok' ? kol.deyimler : [kol], xKol, yAlt, baglam);
        return { tur: 'normal', sonuc: s, et };
      }

      const dK = kolCoz(deyim.dogruKol, 'l', 'EVET', 0);
      const yK = kolCoz(deyim.yanlisKol, 'r', 'HAYIR', 0);

      const dNormalDolu = dK.tur === 'normal' && dK.sonuc.giris !== null;
      const yNormalDolu = yK.tur === 'normal' && yK.sonuc.giris !== null;

      if (dNormalDolu && yNormalDolu) {
        const dogruMaxSag = Math.max(...dK.sonuc.dugumler.map(d => d.x + boyut(d).w / 2));
        const yanlisMinSol = Math.min(...yK.sonuc.dugumler.map(d => d.x - boyut(d).w / 2));
        const dxSol = Math.floor(Math.min(-100, -(dogruMaxSag + 30)) / 10) * 10;
        const dxSag = Math.ceil(Math.max(100, -yanlisMinSol + 30) / 10) * 10;

        for (const d of dK.sonuc.dugumler) d.x += x + dxSol;
        for (const d of yK.sonuc.dugumler) d.x += x + dxSag;

        okEkle(kDugum.id, 'l', dK.sonuc.giris, 't', 'EVET', null);
        okEkle(kDugum.id, 'r', yK.sonuc.giris, 't', 'HAYIR', null);

        const tumD = [kDugum, ...dK.sonuc.dugumler, ...yK.sonuc.dugumler];
        const bir = birlesmeKur([...dK.sonuc.cikislar, ...yK.sonuc.cikislar], x, Math.max(dK.sonuc.sonY, yK.sonuc.sonY), tumD);
        return { giris: kDugum.id, cikislar: bir.cikislar, sonY: bir.sonY, dugumler: tumD };
      }

      const acikCikislar = [];
      const altDugumler = [kDugum];
      let sonY = yAlt;

      function ozelKolBagla(kBilgi, port, kYon) {
        if (kBilgi.tur === 'kir' && baglam && baglam.kirCikislar) {
          baglam.kirCikislar.push({ id: kDugum.id, ap: port, bp: port, et: kBilgi.et, kanalYonu: kYon });
        } else if (kBilgi.tur === 'devam' && baglam && baglam.devamCikislar) {
          baglam.devamCikislar.push({ id: kDugum.id, ap: port, bp: port, et: kBilgi.et, kanalYonu: kYon });
        } else if (kBilgi.tur === 'don') {
          sonBaglantilar.push({ id: kDugum.id, ap: port, bp: port, et: kBilgi.et, kanalYonu: kYon });
        } else {
          acikCikislar.push({ id: kDugum.id, ap: port, bp: port === 'b' ? 't' : port, et: kBilgi.et, kanalYonu: kYon });
        }
      }

      if (dNormalDolu && !yNormalDolu) {
        for (const d of dK.sonuc.dugumler) d.x += x;
        okEkle(kDugum.id, 'b', dK.sonuc.giris, 't', 'EVET', null);
        acikCikislar.push(...dK.sonuc.cikislar);
        altDugumler.push(...dK.sonuc.dugumler);
        sonY = dK.sonuc.sonY;
        ozelKolBagla(yK, 'r', 'sag');
      } else if (!dNormalDolu && yNormalDolu) {
        for (const d of yK.sonuc.dugumler) d.x += x;
        okEkle(kDugum.id, 'b', yK.sonuc.giris, 't', 'HAYIR', null);
        acikCikislar.push(...yK.sonuc.cikislar);
        altDugumler.push(...yK.sonuc.dugumler);
        sonY = yK.sonuc.sonY;
        ozelKolBagla(dK, 'l', 'sol');
      } else {
        // İkisi de düğüm üretmedi (ör. if (cond) continue; veya if (cond) break;)
        if (dK.tur === 'devam' || dK.tur === 'don') {
          ozelKolBagla(dK, 'l', 'sol');
          ozelKolBagla(yK, 'b', null);
        } else if (dK.tur === 'kir') {
          ozelKolBagla(dK, 'r', 'sag');
          ozelKolBagla(yK, 'b', null);
        } else {
          ozelKolBagla(dK, 'b', null);
          ozelKolBagla(yK, 'r', 'sag');
        }
      }

      const bir = birlesmeKur(acikCikislar, x, sonY, altDugumler);
      return {
        giris: kDugum.id,
        cikislar: bir.cikislar,
        sonY: bir.sonY,
        dugumler: altDugumler
      };
    }
    return asilDeyimYerlestir(deyim, x, y, baglam);
  };

  const baslaDugum = dugumOlustur('bas', 'BAŞLA', 300, 40);
  let curY = 40 + STEP_Y;
  let acik = [{ id: baslaDugum.id, ap: 'b', bp: 't', et: '' }];

  for (const gt of globalIlkler) {
    const ond = gt.tip === 'float' || gt.tip === 'double';
    const metin = gt.ilkDeger.tur === 'DiziIlk' ? ilkAtamaMetni(gt.ad, gt.tip, gt.ilkDeger, yapilar) : `${gt.ad} = ${ifadeMetni(gt.ilkDeger, false, ond)}`;
    const d = dugumOlustur('islem', metin, 300, curY);
    bagla(acik, d.id);
    acik = [{ id: d.id, ap: 'b', bp: 't', et: '' }];
    curY += STEP_Y;
  }

  if (mainFonk && mainFonk.govde) {
    const mSonuc = deyimYerlestir(mainFonk.govde, 300, curY, { kirCikislar: [], devamCikislar: [] });
    if (mSonuc.giris !== null) {
      bagla(acik, mSonuc.giris);
      acik = mSonuc.cikislar;
      curY = mSonuc.sonY;
    }
  }

  const sonDugum = dugumOlustur('bas', 'SON', 300, curY);
  const tumSonCikislar = [...acik, ...sonBaglantilar];
  const dugumMap = new Map(dugumler.map(d => [d.id, d]));

  for (const c of tumSonCikislar) {
    const kaynak = dugumMap.get(c.id);
    // Kaynak ile SON arasında aynı x'te başka bir düğüm varsa kanal kullan
    const aradaDugumVar = dugumler.some(
      d => d.id !== c.id && d.id !== sonDugum.id &&
        d.y > kaynak.y && d.y < sonDugum.y &&
        Math.abs(d.x - kaynak.x) < 100
    );
    if (c.kanalYonu) {
      okEkle(c.id, c.ap || (c.kanalYonu === 'sol' ? 'l' : 'r'), sonDugum.id, c.bp || (c.kanalYonu === 'sol' ? 'l' : 'r'), c.et || '', c.kanalYonu);
    } else if (aradaDugumVar && kaynak.x === sonDugum.x) {
      okEkle(c.id, 'l', sonDugum.id, 'l', c.et || '', 'sol');
    } else {
      okEkle(c.id, c.ap || 'b', sonDugum.id, c.bp || 't', c.et || '', null);
    }
  }

  // Kanal koordinatlarını hesapla (içten dışa doğru)
  const kanalliOklar = hamOklar
    .filter(o => o.kanalYonu !== null)
    .map(o => {
      const a = dugumMap.get(o.a);
      const b = dugumMap.get(o.b);
      return {
        ok: o,
        ya: Math.min(a.y, b.y),
        yb: Math.max(a.y, b.y),
        span: Math.abs(b.y - a.y)
      };
    })
    .sort((x, y) => x.span - y.span);

  const atananSolKanallar = [];
  const atananSagKanallar = [];

  for (const item of kanalliOklar) {
    const { ok, ya, yb } = item;
    const ilgiliDugumler = dugumler.filter(d => d.y >= ya && d.y <= yb);
    const hedefXler = hamOklar.filter(o => o !== ok && ilgiliDugumler.some(d => d.id === o.a))
      .map(o => dugumler.find(d => d.id === o.b)).filter(Boolean).map(d => d.x);
    if (ok.kanalYonu === 'sol') {
      ok.ap = 'l';
      const minSolKenar = Math.min(...ilgiliDugumler.map(d => d.x - boyut(d).w / 2), ...hedefXler);
      let hedefKanal = Math.floor((minSolKenar - 30) / 10) * 10;
      for (const prev of atananSolKanallar) {
        if (!(yb < prev.ya || ya > prev.yb)) {
          hedefKanal = Math.min(hedefKanal, prev.kanal - 20);
        }
      }
      ok.kanal = hedefKanal;
      atananSolKanallar.push({ ya, yb, kanal: hedefKanal });
    } else {
      if (ok.ap === 'l') ok.ap = 'r';
      const maxSagKenar = Math.max(...ilgiliDugumler.map(d => d.x + boyut(d).w / 2), ...hedefXler);
      let hedefKanal = Math.ceil((maxSagKenar + 30) / 10) * 10;
      for (const prev of atananSagKanallar) {
        if (!(yb < prev.ya || ya > prev.yb)) {
          hedefKanal = Math.max(hedefKanal, prev.kanal + 20);
        }
      }
      ok.kanal = hedefKanal;
      atananSagKanallar.push({ ya, yb, kanal: hedefKanal });
    }
  }

  const ok = hamOklar.map(o => {
    const res = { id: o.id, a: o.a, ap: o.ap, b: o.b, bp: o.bp, et: o.et };
    if (o.kanal != null) res.kanal = o.kanal;
    return res;
  });

  // Birleşme noktaları: bir şekle yukarıdan iki ya da daha çok ok giriyorsa (if/else sonu, return/break, vb.)
  // oklar aynı çizgiye binmesin diye hedefin hemen üstüne küçük bir daire (tip 'birles') konur.
  // Oklar daireye ayrı ayrı girer (soldan gelen sol, sağdan gelen sağ, düz gelen üst noktaya), daireden hedefe tek ok gider.
  {
    let enBuyukId = Math.max(0, ...dugumler.map(d => d.id), ...ok.map(o => o.id));
    const islenen = new Set();
    for (let guvenlik = 0; guvenlik < 500; guvenlik++) {
      const harita = new Map(dugumler.map(d => [d.id, d]));
      const hedef = dugumler
        .filter(d => d.tip !== 'birles' && !islenen.has(d.id))
        .sort((p, q) => p.y - q.y)
        .find(d => ok.filter(o => o.b === d.id && harita.get(o.a).y < d.y).length >= 2);
      if (!hedef) break;
      islenen.add(hedef.id);
      const y0 = hedef.y;
      for (const d of dugumler) if (d.y >= y0) d.y += 80; // daireye ve hedefle arasına yer aç
      const j = { id: ++enBuyukId, tip: 'birles', metin: '', x: hedef.x, y: y0 - 10 };
      dugumler.push(j);
      for (const o of ok) {
        if (o.b !== hedef.id || harita.get(o.a).y >= y0) continue; // geri dönen oklar hedefe bağlı kalır
        if (o.kanal == null) {
          const kx = harita.get(o.a).x;
          o.bp = kx < j.x ? 'l' : kx > j.x ? 'r' : 't';
        }
        o.b = j.id;
      }
      ok.push({ id: ++enBuyukId, a: j.id, ap: 'b', b: hedef.id, bp: 't', et: '' });
    }
  }

  return {
    D: { dug: dugumler, ok, tipler, boyutlar, yapilar, fonksiyonlar },
    uyarilar
  };
}

// ==================== 2) diyagramdanKod ====================

function trBuyuk(s) {
  return String(s || '').trim().toLocaleUpperCase('tr-TR').replace(/I/g, 'İ');
}

function baslaMi(d) {
  return d && d.tip === 'bas' && /^BA[SŞ]LA$/.test(trBuyuk(d.metin));
}

function sonMu(d) {
  return d && d.tip === 'bas' && /^(SON|BİTİR|BİTİŞ|BİTTİ)$/.test(trBuyuk(d.metin));
}

const C_ANAHTARLAR = new Set([
  'int', 'long', 'short', 'unsigned', 'float', 'double', 'char', 'void',
  'if', 'else', 'while', 'do', 'for', 'switch', 'case', 'default',
  'break', 'continue', 'return', 'sizeof'
]);

const DIYAGRAM_KELIMELER = new Set([
  'VE', 'VEYA', 'DEĞİL', 'DEGİL', 'DEGIL', 'OKU', 'YAZ', 'GİR', 'GİRİŞ', 'YAZDIR'
]);

const MATH_FONKSIYONLAR = new Set([
  'sqrt', 'pow', 'fabs', 'sin', 'cos', 'tan', 'log', 'log10', 'exp', 'floor', 'ceil'
]);

function kosulCevir(metin) {
  let s = String(metin || '').trim().replace(/\?\s*$/, '').trim();
  let sonuc = '';
  let i = 0;
  const n = s.length;

  while (i < n) {
    const c = s[i];
    if (c === '"' || c === "'") {
      const t = c;
      sonuc += s[i++];
      while (i < n && s[i] !== t) {
        if (s[i] === '\\' && i + 1 < n) sonuc += s[i++];
        sonuc += s[i++];
      }
      if (i < n) sonuc += s[i++];
      continue;
    }
    if (s.slice(i, i + 2) === '<>') {
      sonuc += ' != ';
      i += 2;
      continue;
    }
    if (['<=', '>=', '!=', '==', '&&', '||', '<<', '>>'].includes(s.slice(i, i + 2))) {
      sonuc += ` ${s.slice(i, i + 2)} `;
      i += 2;
      continue;
    }
    if (c === '≠') { sonuc += ' != '; i++; continue; }
    if (c === '≤') { sonuc += ' <= '; i++; continue; }
    if (c === '≥') { sonuc += ' >= '; i++; continue; }
    if (c === '=') { sonuc += ' == '; i++; continue; }
    if (/[a-zA-Z_çğıöşüÇĞİÖŞÜ]/.test(c)) {
      let w = '';
      while (i < n && /[a-zA-Z0-9_çğıöşüÇĞİÖŞÜ]/.test(s[i])) w += s[i++];
      const b = trBuyuk(w);
      if (b === 'VE') sonuc += ' && ';
      else if (b === 'VEYA') sonuc += ' || ';
      else if (b === 'DEĞİL' || b === 'DEGİL' || b === 'DEGIL') sonuc += '!';
      else sonuc += w;
      continue;
    }
    sonuc += c;
    i++;
  }
  return sonuc.replace(/\s+/g, ' ').replace(/!\s+/g, '!').trim();
}

function kosulTersCevir(cKosul) {
  const s = cKosul.trim();
  // Basit karşılaştırma mı? (&& veya || içermiyorsa)
  if (!s.includes('&&') && !s.includes('||')) {
    const m = s.match(/^([^<>=!]+?)\s*(==|!=|<=|>=|<|>)\s*([^<>=!]+)$/);
    if (m) {
      const tersOp = {
        '==': '!=',
        '!=': '==',
        '<': '>=',
        '>=': '<',
        '>': '<=',
        '<=': '>'
      }[m[2]];
      if (tersOp) return `${m[1].trim()} ${tersOp} ${m[3].trim()}`;
    }
    if (s.startsWith('!(') && s.endsWith(')')) {
      return s.slice(2, -1).trim();
    }
  }
  return `!(${s})`;
}

function ustDuzeyBol(metin, ayirici) {
  const parcalar = [];
  let akt = '';
  let par = 0, kos = 0;
  let tirnak = null;
  for (let i = 0; i < metin.length; i++) {
    const c = metin[i];
    if (tirnak) {
      akt += c;
      if (c === '\\' && i + 1 < metin.length) akt += metin[++i];
      else if (c === tirnak) tirnak = null;
      continue;
    }
    if (c === '"' || c === "'") {
      tirnak = c;
      akt += c;
      continue;
    }
    if (c === '(') par++;
    else if (c === ')') par = Math.max(0, par - 1);
    else if (c === '[') kos++;
    else if (c === ']') kos = Math.max(0, kos - 1);

    if (c === ayirici && par === 0 && kos === 0) {
      parcalar.push(akt.trim());
      akt = '';
    } else {
      akt += c;
    }
  }
  if (akt.trim().length > 0) parcalar.push(akt.trim());
  return parcalar;
}

function girisDegiskenleriCoz(metin) {
  let s = String(metin || '').trim();
  s = s.replace(/^(oku|gir|giriş|okunur)\b\s*/i, '');
  s = s.replace(/\s*\b(oku|gir|girilir|okunur)$/i, '');
  return ustDuzeyBol(s, ',').map(x => x.trim().replace(/^&/, '').trim()).filter(Boolean);
}

function ciktiParcalariCoz(metin) {
  let s = String(metin || '').trim();
  s = s.replace(/^(yaz|yazdır|çıktı)\b\s*/i, '');
  s = s.replace(/\s*\b(yaz|yazdır)$/i, '');
  return ustDuzeyBol(s, ',');
}

function islemParcalariCoz(metin) {
  const ham = ustDuzeyBol(String(metin || ''), ';');
  return ham.map(p => p.replace(/←|<-/g, '=').replace(/;\s*$/, '').trim()).filter(Boolean);
}

function metindenDegiskenleriTopla(ifadeStr, kayitEkle, diziEkle, mathUsedRef) {
  let i = 0;
  const s = String(ifadeStr || '');
  const n = s.length;
  let yapiSonraki = false;
  while (i < n) {
    const c = s[i];
    if (c === '"' || c === "'") {
      const t = c;
      i++;
      while (i < n && s[i] !== t) {
        if (s[i] === '\\') i++;
        i++;
      }
      i++;
      continue;
    }
    if (/[a-zA-Z_]/.test(c)) {
      let w = '';
      while (i < n && /[a-zA-Z0-9_]/.test(s[i])) w += s[i++];
      if (w === 'struct') { yapiSonraki = true; continue; }
      if (yapiSonraki) { yapiSonraki = false; continue; }
      let j = i;
      while (j < n && /\s/.test(s[j])) j++;
      if (s[j] === '(') {
        if (MATH_FONKSIYONLAR.has(w)) mathUsedRef.used = true;
        continue;
      }
      if (C_ANAHTARLAR.has(w) || DIYAGRAM_KELIMELER.has(trBuyuk(w))) continue;
      { let k = i - w.length - 1; while (k >= 0 && /[ \t]/.test(s[k])) k--;
        if (k >= 0 && (s[k] === '.' || (s[k] === '>' && s[k - 1] === '-'))) continue; }
      kayitEkle(w);
      if (s[j] === '[') diziEkle(w);
      continue;
    }
    i++;
  }
}

function ifadeTipiBul(e, tipler, yapilar) {
  let m = String(e).trim().replace(/^&/, '');
  let yildiz = 0;
  while (m[0] === '*') { yildiz++; m = m.slice(1).trim(); }
  const ilk = m.match(/^([a-zA-Z_][a-zA-Z0-9_]*)/);
  if (!ilk || !tipler || !tipler[ilk[1]]) return null;
  let tum = tipler[ilk[1]];
  let yl = (tum.match(/[*]+$/) || [''])[0].length;
  let baz = tum.replace(/[*]+$/, '');
  let boyut = 0;
  let kalan = m.slice(ilk[0].length);
  const re = /^\s*(?:\[[^\]]*\]|(?:->|\.)\s*([a-zA-Z_][a-zA-Z0-9_]*))/;
  let es;
  while ((es = kalan.match(re))) {
    if (es[1]) {
      const yap = yapilar.find(y => 'struct ' + y.ad === baz);
      const u = yap && yap.uyeler.find(x => x.ad === es[1]);
      if (!u) return null;
      baz = u.tip; yl = u.isaretci || 0; boyut = (u.boyutlar || []).length;
    } else if (boyut > 0) boyut--; else if (yl > 0) yl--;
    kalan = kalan.slice(es[0].length);
  }
  yl = Math.max(0, yl - yildiz);
  return { baz, seviye: yl + boyut };
}

// Altıgen (döngü) düğümünü klasik çözüm biçimine açar: "ilk; koşul; artım" başlığı üç düğüme bölünür,
// EVET/HAYIR yoksa gövde = döngüye geri dönebilen ok, çıkış = diğeri. Yan çizgili dikdörtgen işlem sayılır.
function donguGenislet(D) {
  const dug = (D.dug || []).map(d => ({ ...d }));
  const ok = (D.ok || []).map(o => ({ ...o }));
  let sid = 1 + Math.max(0, ...dug.map(d => d.id), ...ok.map(o => o.id));
  // BAŞLA'dan derinlik öncelikli gezinerek geri oklar (yığındaki düğüme dönen oklar) bulunur
  const geriOk = new Set();
  const bas = dug.find(baslaMi);
  if (bas) {
    const durum = new Map();
    const gez = (u) => {
      durum.set(u, 1);
      for (const o of ok) {
        if (o.a !== u) continue;
        if (durum.get(o.b) === 1) geriOk.add(o.id);
        else if (!durum.has(o.b)) gez(o.b);
      }
      durum.set(u, 2);
    };
    gez(bas.id);
  }
  // o.b'den başlayıp d'ye geri dönen bir ok görüyorsak bu ok döngünün gövdesine gider
  const govdeMi = (d, o) => {
    const goruldu = new Set([o.b]), st = [o.b];
    while (st.length) {
      const u = st.pop();
      if (ok.some(e => e.a === u && e.b === d.id && geriOk.has(e.id))) return true;
      if (u === d.id) continue;
      for (const e of ok) if (e.a === u && !goruldu.has(e.b)) { goruldu.add(e.b); st.push(e.b); }
    }
    return false;
  };
  for (const d of dug) {
    if (d.tip === 'alt') { d.tip = 'islem'; continue; }
    if (d.tip !== 'dongu') continue;
    d.tip = 'karar';
    const cikis = ok.filter(o => o.a === d.id);
    if (cikis.length === 2 && !cikis.some(o => /^(EVET|HAYIR)$/i.test(o.et || ''))) {
      const sag = cikis.filter(o => o.ap === 'r');
      for (const o of cikis) {
        const gövde = sag.length === 1 ? sag[0] === o : govdeMi(d, o);
        o.et = gövde ? 'EVET' : 'HAYIR';
      }
    }
    const parca = (d.metin || '').split(';');
    if (parca.length !== 3) continue;
    const [ilk, kos, art] = parca.map(s => s.trim());
    d.metin = kos || '1';
    const girenler = ok.filter(o => o.b === d.id);
    if (ilk) {
      const n = { id: sid++, tip: 'islem', metin: ilk, x: d.x, y: d.y - 80 };
      dug.push(n);
      for (const o of girenler) if (!geriOk.has(o.id)) o.b = n.id;
      ok.push({ id: sid++, a: n.id, ap: 'b', b: d.id, bp: 't', et: '' });
    }
    if (art) {
      const n = { id: sid++, tip: 'islem', metin: art, x: d.x, y: d.y + 160 };
      dug.push(n);
      for (const o of girenler) if (geriOk.has(o.id)) o.b = n.id;
      ok.push({ id: sid++, a: n.id, ap: 'b', b: d.id, bp: 't', et: '' });
    }
  }
  return { ...D, dug, ok };
}

// Birleşme noktaları (tip 'birles') kodda yer tutmaz: gelen oklar doğrudan daireden çıkan okun hedefine bağlanır.
function birlesmeleriKaldir(D) {
  if (!(D.dug || []).some(d => d.tip === 'birles')) return D;
  const dug = D.dug.map(d => ({ ...d }));
  let ok = (D.ok || []).map(o => ({ ...o }));
  for (let guvenlik = 0; guvenlik < 500; guvenlik++) {
    const j = dug.find(d => d.tip === 'birles');
    if (!j) break;
    const cikan = ok.filter(o => o.a === j.id);
    const gelen = ok.filter(o => o.b === j.id);
    if (cikan.length > 1) throw new Error('Birleşme noktasından yalnız bir ok çıkmalı.');
    if (cikan.length === 0 && gelen.length) throw new Error('Birleşme noktasından çıkan ok yok; oklar bir şekle bağlanmalı.');
    if (cikan.length === 1) {
      const hedef = cikan[0].b;
      if (hedef === j.id) throw new Error('Birleşme noktası kendine bağlanamaz.');
      for (const o of gelen) { o.b = hedef; o.bp = cikan[0].bp; }
      ok = ok.filter(o => o !== cikan[0]);
    }
    dug.splice(dug.indexOf(j), 1);
  }
  return { ...D, dug, ok };
}

function diyagramdanKod(D) {
  D = donguGenislet(birlesmeleriKaldir(D));
  const uyarilar = [];
  const dugumMap = new Map();
  for (const d of (D.dug || [])) dugumMap.set(d.id, d);

  const baslaDugum = (D.dug || []).find(baslaMi);
  if (!baslaDugum) {
    throw new Error('Diyagramda BAŞLA yok.');
  }

  const gidenOklar = new Map();
  const gelenOkSayisi = new Map();
  for (const d of D.dug) {
    gidenOklar.set(d.id, []);
    gelenOkSayisi.set(d.id, 0);
  }
  for (const o of (D.ok || [])) {
    if (gidenOklar.has(o.a)) gidenOklar.get(o.a).push(o);
    if (gelenOkSayisi.has(o.b)) gelenOkSayisi.set(o.b, gelenOkSayisi.get(o.b) + 1);
  }

  // Karar ve normal düğümlerin çıkış oklarını doğrula ve çöz
  const kararCikisMap = new Map();
  function ilerikiHedefler(id) {
    const d = dugumMap.get(id);
    if (!d || sonMu(d)) return [];
    const oklar = gidenOklar.get(id) || [];
    if (d.tip === 'karar') {
      if (kararCikisMap.has(id)) {
        const kc = kararCikisMap.get(id);
        return [kc.evet, kc.hayir];
      }
      if (oklar.length !== 2) {
        throw new Error(`"${d.metin}" karar şeklinden 2 ok çıkmalı (mevcut: ${oklar.length}).`);
      }
      const et0 = trBuyuk(oklar[0].et);
      const et1 = trBuyuk(oklar[1].et);
      let evet = oklar[0].b, hayir = oklar[1].b;
      if (et0 === 'EVET' || et1 === 'HAYIR') {
        evet = oklar[0].b; hayir = oklar[1].b;
      } else if (et0 === 'HAYIR' || et1 === 'EVET') {
        evet = oklar[1].b; hayir = oklar[0].b;
      } else {
        uyarilar.push(`"${d.metin}" karar şeklinin oklarında EVET/HAYIR etiketi eksik; ilk ok EVET sayıldı.`);
      }
      kararCikisMap.set(id, { evet, hayir });
      return [evet, hayir];
    } else {
      if (oklar.length === 0) {
        throw new Error(`"${d.metin}" şeklinden çıkan ok yok.`);
      }
      if (oklar.length > 1) {
        uyarilar.push(`"${d.metin}" şeklinden birden fazla ok çıkıyor; ilki alındı.`);
      }
      return [oklar[0].b];
    }
  }

  // BAŞLA'dan erişilebilir düğümleri bul
  const erisilen = [];
  const erisilenSet = new Set();
  function dfsErisim(id) {
    if (erisilenSet.has(id)) return;
    const d = dugumMap.get(id);
    if (!d) return;
    erisilenSet.add(id);
    erisilen.push(id);
    for (const h of ilerikiHedefler(id)) {
      dfsErisim(h);
    }
  }
  dfsErisim(baslaDugum.id);

  // Dominator hesabı
  const preds = new Map();
  for (const id of erisilen) preds.set(id, []);
  for (const id of erisilen) {
    for (const h of ilerikiHedefler(id)) {
      if (preds.has(h)) preds.get(h).push(id);
    }
  }

  const dom = new Map();
  dom.set(baslaDugum.id, new Set([baslaDugum.id]));
  for (const id of erisilen) {
    if (id !== baslaDugum.id) dom.set(id, new Set(erisilen));
  }
  let degisti = true;
  while (degisti) {
    degisti = false;
    for (const id of erisilen) {
      if (id === baslaDugum.id) continue;
      const ps = preds.get(id) || [];
      let yeni = null;
      for (const p of ps) {
        const dp = dom.get(p);
        if (!dp) continue;
        if (yeni === null) yeni = new Set(dp);
        else {
          for (const x of yeni) if (!dp.has(x)) yeni.delete(x);
        }
      }
      if (yeni === null) yeni = new Set();
      yeni.add(id);
      const eski = dom.get(id);
      if (yeni.size !== eski.size) {
        dom.set(id, yeni);
        degisti = true;
      }
    }
  }

  // DFS ile geri kenarları (back-edges) bul ve indirgenebilirliği (reducibility) denetle
  const gri = new Set();
  const siyah = new Set();
  const geriKenarlar = []; // { u, v } (u -> v, v loop header)
  function dfsGeriKenar(u) {
    gri.add(u);
    for (const v of ilerikiHedefler(u)) {
      if (gri.has(v)) {
        if (!dom.get(u).has(v)) {
          const dV = dugumMap.get(v);
          throw new Error(`"${dV ? dV.metin : v}" şekline birden fazla yerden giriliyor; bu diyagram if/while yapısına çevrilemiyor.`);
        }
        geriKenarlar.push({ u, v });
      } else if (!siyah.has(v)) {
        dfsGeriKenar(v);
      }
    }
    gri.delete(u);
    siyah.add(u);
  }
  dfsGeriKenar(baslaDugum.id);

  // Her döngü başlığı için doğal döngü düğümlerini (natural loop) hesapla
  const donguMap = new Map(); // headerId -> { headerId, kaynaklar: Set<uId>, dugumler: Set<id> }
  for (const { u, v } of geriKenarlar) {
    if (!donguMap.has(v)) {
      donguMap.set(v, { headerId: v, kaynaklar: new Set(), dugumler: new Set([v]) });
    }
    const info = donguMap.get(v);
    info.kaynaklar.add(u);
    const yigin = [u];
    while (yigin.length > 0) {
      const x = yigin.pop();
      if (!info.dugumler.has(x)) {
        info.dugumler.add(x);
        for (const p of (preds.get(x) || [])) {
          yigin.push(p);
        }
      }
    }
  }

  // Döngü içindeki bir düğüme döngü dışından (header hariç) giriş var mı kontrol et
  for (const [headerId, info] of donguMap.entries()) {
    for (const x of info.dugumler) {
      if (x === headerId) continue;
      for (const p of (preds.get(x) || [])) {
        if (!info.dugumler.has(p)) {
          const dX = dugumMap.get(x);
          throw new Error(`"${dX ? dX.metin : x}" şekline birden fazla yerden giriliyor; bu diyagram if/while yapısına çevrilemiyor.`);
        }
      }
    }
  }

  // Değişkenleri ve tipleri çıkar
  const gorulmeSirasi = [];
  const gorulduSet = new Set();
  const diziSet = new Set();
  const mathUsedRef = { used: false };
  const atamalar = []; // { solDeg, sagMetin }

  function degiskenKaydet(ad) {
    if (!gorulduSet.has(ad)) {
      gorulduSet.add(ad);
      gorulmeSirasi.push(ad);
    }
  }
  function diziKaydet(ad) {
    diziSet.add(ad);
  }

  for (const id of erisilen) {
    const d = dugumMap.get(id);
    if (!d || d.tip === 'bas') continue;
    if (d.tip === 'giris') {
      for (const v of girisDegiskenleriCoz(d.metin)) {
        metindenDegiskenleriTopla(v, degiskenKaydet, diziKaydet, mathUsedRef);
      }
    } else if (d.tip === 'cikti') {
      for (const p of ciktiParcalariCoz(d.metin)) {
        if (!(p.startsWith('"') && p.endsWith('"'))) {
          metindenDegiskenleriTopla(p, degiskenKaydet, diziKaydet, mathUsedRef);
        }
      }
    } else if (d.tip === 'karar') {
      const ck = kosulCevir(d.metin);
      metindenDegiskenleriTopla(ck, degiskenKaydet, diziKaydet, mathUsedRef);
    } else if (d.tip === 'islem') {
      for (const p of islemParcalariCoz(d.metin)) {
        metindenDegiskenleriTopla(p, degiskenKaydet, diziKaydet, mathUsedRef);
        const es = p.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=(?!=)\s*(.+)$/);
        if (es) {
          atamalar.push({ solDeg: es[1], sagMetin: es[2] });
        }
      }
    }
  }

  const degiskenTipleri = {};
  const cikarimSet = new Set();
  for (const ad of gorulmeSirasi) {
    if (D.tipler && D.tipler[ad]) {
      degiskenTipleri[ad] = D.tipler[ad];
    } else {
      degiskenTipleri[ad] = 'int';
      cikarimSet.add(ad);
    }
  }

  function ifadeFloatMi(ifadeStr) {
    const s = String(ifadeStr || '').replace(/"(?:\\.|[^"\\])*"/g, '');
    if (/\d+\.\d+/.test(s)) return true;
    if (/\(\s*(float|double)\s*\)/.test(s)) return true;
    if (/\b(sqrt|pow|fabs|sin|cos|tan|log|log10|exp|floor|ceil)\s*\(/.test(s)) return true;
    const kelimeler = s.match(/\b[a-zA-Z_][a-zA-Z0-9_]*\b/g) || [];
    for (const k of kelimeler) {
      if (degiskenTipleri[k] === 'float' || degiskenTipleri[k] === 'double') return true;
    }
    return false;
  }

  let tipDegisti = true;
  while (tipDegisti) {
    tipDegisti = false;
    for (const { solDeg, sagMetin } of atamalar) {
      if (cikarimSet.has(solDeg) && degiskenTipleri[solDeg] === 'int') {
        if (ifadeFloatMi(sagMetin) || sagMetin.includes('/')) {
          degiskenTipleri[solDeg] = 'float';
          tipDegisti = true;
        }
      }
    }
  }

  // İleri (geri kenarsız) DAG üzerinde erişilebilirlik ve post-dominator yardımcıları
  const geriKenarSet = new Set(geriKenarlar.map(g => `${g.u}->${g.v}`));
  function ileriHedefler(id) {
    const d = dugumMap.get(id);
    if (!d || sonMu(d)) return [];
    return ilerikiHedefler(id).filter(h => !geriKenarSet.has(`${id}->${h}`));
  }

  // Bir düğümden ileri kenarlarla (stopSet düğümlerinde durarak) ulaşılan düğümler ve post-dominator hesabı
  const SINK = -999;
  function birlesmeNoktasiBul(b1, b2, stopIds) {
    if (b1 === b2) return b1;
    const d1 = dugumMap.get(b1), d2 = dugumMap.get(b2);
    if (sonMu(d1) && sonMu(d2)) return SINK;

    // Alt graf düğümlerini topla
    const dugumler = new Set([SINK]);
    function topla(Bas) {
      const q = [Bas];
      while (q.length > 0) {
        const u = q.pop();
        const uNorm = sonMu(dugumMap.get(u)) ? SINK : u;
        if (dugumler.has(uNorm)) continue;
        dugumler.add(uNorm);
        if (stopIds.has(uNorm)) continue;
        const hs = ileriHedefler(u);
        for (const h of hs) {
          q.push(h);
        }
      }
    }
    topla(b1);
    topla(b2);

    const tumListe = Array.from(dugumler);
    const pdom = new Map();
    for (const u of tumListe) {
      if (u === SINK || stopIds.has(u)) {
        pdom.set(u, new Set([u]));
      } else {
        const hs = ileriHedefler(u).map(h => sonMu(dugumMap.get(h)) ? SINK : h);
        if (hs.length === 0) pdom.set(u, new Set([u]));
        else pdom.set(u, new Set(tumListe));
      }
    }

    let ch = true;
    while (ch) {
      ch = false;
      for (const u of tumListe) {
        if (u === SINK || stopIds.has(u)) continue;
        const hs = ileriHedefler(u).map(h => sonMu(dugumMap.get(h)) ? SINK : h);
        if (hs.length === 0) continue;
        let yeni = null;
        for (const h of hs) {
          const ph = pdom.get(h);
          if (!ph) continue;
          if (yeni === null) yeni = new Set(ph);
          else {
            for (const x of yeni) if (!ph.has(x)) yeni.delete(x);
          }
        }
        if (yeni === null) yeni = new Set();
        yeni.add(u);
        if (yeni.size !== pdom.get(u).size) {
          pdom.set(u, yeni);
          ch = true;
        }
      }
    }

    const n1 = sonMu(d1) ? SINK : b1;
    const n2 = sonMu(d2) ? SINK : b2;
    const p1 = pdom.get(n1) || new Set();
    const p2 = pdom.get(n2) || new Set();
    const ortak = [];
    for (const x of p1) {
      if (p2.has(x)) ortak.push(x);
    }
    if (ortak.length === 0) return SINK;
    // Immediate post-dominator: ortaklar içindeki diğer tüm ortaklar tarafından post-dominate edilen düğüm
    for (const aday of ortak) {
      const pa = pdom.get(aday) || new Set();
      if (ortak.every(o => pa.has(o))) return aday;
    }
    return ortak[0];
  }

  function ileriErisirMi(kaynak, hedef, sinirSet) {
    if (kaynak === hedef) return true;
    const gor = new Set();
    const q = [kaynak];
    while (q.length > 0) {
      const u = q.pop();
      if (u === hedef) return true;
      if (gor.has(u) || sinirSet.has(u)) continue;
      gor.add(u);
      for (const h of ileriHedefler(u)) {
        q.push(h);
      }
    }
    return false;
  }

  function forAtamaCoz(dugum) {
    if (!dugum || dugum.tip !== 'islem') return null;
    const parcalar = islemParcalariCoz(dugum.metin);
    if (parcalar.length !== 1) return null;
    const m = parcalar[0].match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=(?!=)\s*(.+)$/);
    if (!m) return null;
    return { deg: m[1], ifade: m[2].trim(), tam: `${m[1]} = ${m[2].trim()}` };
  }

  function forArtimCoz(dugum, deg) {
    if (!dugum || dugum.tip !== 'islem') return null;
    const parcalar = islemParcalariCoz(dugum.metin);
    if (parcalar.length !== 1) return null;
    const s = parcalar[0].replace(/\s+/g, '');
    if (s === `${deg}++` || s === `++${deg}` || s === `${deg}=${deg}+1` || s === `${deg}+=1`) {
      return `${deg}++`;
    }
    if (s === `${deg}--` || s === `--${deg}` || s === `${deg}=${deg}-1` || s === `${deg}-=1`) {
      return `${deg}--`;
    }
    const mArt = parcalar[0].match(new RegExp(`^${deg}\\s*=\\s*${deg}\\s*([+\\-])(?!>)\\s*(.+)$`));
    if (mArt) {
      return `${deg} = ${deg} ${mArt[1]} ${mArt[2].trim()}`;
    }
    const mBilesik = parcalar[0].match(new RegExp(`^${deg}\\s*([+\\-]=)\\s*(.+)$`));
    if (mBilesik) {
      const op = mBilesik[1][0];
      return `${deg} = ${deg} ${op} ${mBilesik[2].trim()}`;
    }
    return null;
  }

  function islemSatiriUret(parca) {
    const es = parca.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=(?!=)\s*(.+)$/);
    if (es) {
      const sol = es[1];
      let sag = es[2].trim();
      const tip = degiskenTipleri[sol];
      if (!D.tipler?.[sol] && (tip === 'float' || tip === 'double') && sag.includes('/') && !ifadeFloatMi(sag)) {
        // Tamsayı bölmesini önlemek için böleni .0 yap veya (float) ekle
        if (/\/\s*\d+\b(?!\.)/.test(sag)) {
          sag = sag.replace(/\/\s*(\d+)\b(?!\.)/, '/ $1.0');
        } else {
          sag = `(float)(${sag.replace(/\//, ') /')}`;
        }
      }
      return `${sol} = ${sag};`;
    }
    return `${parca};`;
  }

  function basitDugumSatirlari(d) {
    // Şeklin etiketi biçim belirteçlerini içermez. Düzenlenmediyse kaynak çağrıyı koru.
    if (d.kaynak?.tip === d.tip && d.kaynak?.metin === d.metin && d.kaynak?.cagri)
      return [d.kaynak.cagri + ';'];
    if (d.tip === 'giris') {
      const degs = girisDegiskenleriCoz(d.metin);
      const fmts = degs.map(v => {
        if (/[.]|->|^[*]/.test(v)) {
          const ty = ifadeTipiBul(v, D.tipler, D.yapilar || []);
          if (ty) {
            if (ty.baz === 'char' && ty.seviye === 1) return '%s';
            if (ty.seviye === 0) {
              if (ty.baz === 'float') return '%f';
              if (ty.baz === 'double') return '%lf';
              if (ty.baz === 'char') return ' %c';
            }
          }
          return '%d';
        }
        const baz = v.split('[')[0].trim();
        const t = degiskenTipleri[baz] || 'int';
        if (t === 'float') return '%f';
        if (t === 'double') return '%lf';
        if (t === 'char') return ' %c';
        return '%d';
      });
      const args = degs.map(v => {
        if (/[.]|->|^[*]/.test(v)) {
          const ty = ifadeTipiBul(v, D.tipler, D.yapilar || []);
          if (ty && ty.baz === 'char' && ty.seviye === 1) return v;
        }
        return `&${v}`;
      });
      return [`scanf("${fmts.join(' ')}", ${args.join(', ')});`];
    }
    if (d.tip === 'cikti') {
      const parcalar = ciktiParcalariCoz(d.metin);
      const bicimParcalari = [];
      const args = [];
      for (const p of parcalar) {
        if (p.startsWith('"') && p.endsWith('"')) {
          const ic = p.slice(1, -1).replace(/\s+$/, '');
          if (ic.length > 0) bicimParcalari.push(ic);
        } else {
          const baz = p.split('[')[0].trim();
          let fmt = '%d';
          const ty2 = /[.]|->|^[*]/.test(p) ? ifadeTipiBul(p, D.tipler, D.yapilar || []) : null;
          if (ty2 && ty2.baz === 'char' && ty2.seviye === 1) {
            fmt = '%s';
          } else if (ty2 && ty2.baz === 'char' && ty2.seviye === 0) {
            fmt = '%c';
          } else if (ty2 && ty2.seviye === 0 && (ty2.baz === 'float' || ty2.baz === 'double')) {
            fmt = '%.2f';
          } else if (ty2) {
            fmt = '%d';
          } else if (degiskenTipleri[baz] === 'char' && /^[a-zA-Z_][a-zA-Z0-9_]*(\[.*\])?$/.test(p)) {
            fmt = '%c';
          } else if (ifadeFloatMi(p)) {
            fmt = '%.2f';
          }
          bicimParcalari.push(fmt);
          args.push(p);
        }
      }
      const bicimStr = `${bicimParcalari.join(' ')}\\n`;
      if (args.length > 0) {
        return [`printf("${bicimStr}", ${args.join(', ')});`];
      }
      return [`printf("${bicimStr}");`];
    }
    if (d.tip === 'islem') {
      const parcalar = islemParcalariCoz(d.metin);
      return parcalar.map(islemSatiriUret);
    }
    return [];
  }

  let ziyaretSayaci = 0;
  const ZIYARET_SINIRI = 5000;
  const islenenDoWhileBasliklari = new Set();

  // Kod satırı nesneleri: { girinti, metin, dugumIdler }
  function bolgeUret(basId, durSet, girinti, donguBaglam) {
    const satirlar = [];
    let cur = basId;

    while (cur !== null && cur !== undefined && cur !== SINK) {
      if (++ziyaretSayaci > ZIYARET_SINIRI) {
        throw new Error('Sonsuz döngü sınırı aşıldı; diyagram yapılandırılamıyor.');
      }

      const d = dugumMap.get(cur);
      if (!d) break;

      if (durSet.has(cur)) break;

      if (sonMu(d)) {
        if (donguBaglam || !durSet.has(SINK)) {
          satirlar.push({ girinti, metin: 'return 0;', dugumIdler: [d.id] });
        }
        break;
      }

      if (baslaMi(d)) {
        const hs = ilerikiHedefler(cur);
        cur = hs.length > 0 ? hs[0] : null;
        continue;
      }

      // 1) cur bir do-while başlığı mı? (tip !== 'karar' ve donguMap.has(cur))
      if (d.tip !== 'karar' && donguMap.has(cur) && !islenenDoWhileBasliklari.has(cur)) {
        const dInfo = donguMap.get(cur);
        const kaynaklar = Array.from(dInfo.kaynaklar);
        const kararKaynak = kaynaklar.find(k => dugumMap.get(k) && dugumMap.get(k).tip === 'karar');
        if (kararKaynak !== undefined) {
          islenenDoWhileBasliklari.add(cur);
          const kDugum = dugumMap.get(kararKaynak);
          const kc = kararCikisMap.get(kararKaynak) || { evet: ilerikiHedefler(kararKaynak)[0], hayir: ilerikiHedefler(kararKaynak)[1] };
          let kosulStr = kosulCevir(kDugum.metin);
          let cikisId = kc.hayir;
          if (kc.hayir === cur) {
            kosulStr = kosulTersCevir(kosulStr);
            cikisId = kc.evet;
          }

          satirlar.push({ girinti, metin: 'do {', dugumIdler: [cur] });
          const icDur = new Set(durSet);
          icDur.add(kararKaynak);
          if (cikisId != null) icDur.add(cikisId);
          const icBaglam = {
            headerId: cur,
            continueId: kararKaynak,
            exitId: cikisId,
            dugumler: dInfo.dugumler
          };
          const govdeSat = bolgeUret(cur, icDur, girinti + 1, icBaglam);
          satirlar.push(...govdeSat);
          satirlar.push({ girinti, metin: `} while (${kosulStr});`, dugumIdler: [kararKaynak] });
          islenenDoWhileBasliklari.delete(cur);
          cur = cikisId;
          continue;
        }
      }

      // 2) cur bir while/for döngü başlığı mı? (tip === 'karar' ve donguMap.has(cur))
      if (d.tip === 'karar' && donguMap.has(cur)) {
        const dInfo = donguMap.get(cur);
        const hs = ilerikiHedefler(cur);
        const kc = kararCikisMap.get(cur);
        const evetIcinde = dInfo.dugumler.has(kc.evet);
        const hayirIcinde = dInfo.dugumler.has(kc.hayir);

        let govdeId = kc.evet;
        let cikisId = kc.hayir;
        let kosulStr = kosulCevir(d.metin);

        if (evetIcinde && hayirIcinde) {
          uyarilar.push(`"${d.metin}" döngüsü SON'a ulaşmıyor; while (1) üretildi.`);
          kosulStr = '1';
          cikisId = null;
        } else if (!evetIcinde && hayirIcinde) {
          govdeId = kc.hayir;
          cikisId = kc.evet;
          kosulStr = kosulTersCevir(kosulStr);
        }

        // For tanıma kontrolü:
        // - satirlar'ın son elemanı tek atamalı bir başlangıç işlemi mi?
        // - o başlangıç düğümüne yalnızca 1 ok mu giriyor?
        // - döngüye dışarıdan yalnız o başlangıç düğümünden mi giriliyor?
        // - döngünün tek geri kenar kaynağı artım işlemi mi?
        let forOldu = false;
        const kaynaklar = Array.from(dInfo.kaynaklar);
        if (satirlar.length > 0 && kaynaklar.length === 1 && cikisId !== null) {
          const sonSatir = satirlar[satirlar.length - 1];
          const initId = sonSatir.tekIslemDugumId;
          const disPreds = (preds.get(cur) || []).filter(p => !dInfo.dugumler.has(p));
          if (initId !== undefined && gelenOkSayisi.get(initId) === 1 && disPreds.length === 1 && disPreds[0] === initId) {
            const initBilgi = forAtamaCoz(dugumMap.get(initId));
            const artimId = kaynaklar[0];
            if (initBilgi && artimId !== cur) {
              const deg = initBilgi.deg;
              const artimStr = forArtimCoz(dugumMap.get(artimId), deg);
              const degReg = new RegExp(`\\b${deg}\\b`);
              if (artimStr && degReg.test(kosulStr)) {
                // For olarak birleştir!
                satirlar.pop(); // init satırını çıkar
                satirlar.push({
                  girinti,
                  metin: `for (${initBilgi.tam}; ${kosulStr}; ${artimStr}) {`,
                  dugumIdler: [initId, cur, artimId]
                });
                const icDur = new Set(durSet);
                icDur.add(artimId);
                icDur.add(cur);
                if (cikisId != null) icDur.add(cikisId);
                const icBaglam = {
                  headerId: cur,
                  continueId: artimId,
                  exitId: cikisId,
                  dugumler: dInfo.dugumler
                };
                if (govdeId !== artimId) {
                  const govdeSat = bolgeUret(govdeId, icDur, girinti + 1, icBaglam);
                  satirlar.push(...govdeSat);
                }
                satirlar.push({ girinti, metin: '}', dugumIdler: [] });
                cur = cikisId;
                forOldu = true;
              }
            }
          }
        }

        if (forOldu) continue;

        satirlar.push({
          girinti,
          metin: `while (${kosulStr}) {`,
          dugumIdler: [cur]
        });
        const icDur = new Set(durSet);
        icDur.add(cur);
        if (cikisId != null) icDur.add(cikisId);
        const icBaglam = {
          headerId: cur,
          continueId: cur,
          exitId: cikisId,
          dugumler: dInfo.dugumler
        };
        const govdeSat = bolgeUret(govdeId, icDur, girinti + 1, icBaglam);
        satirlar.push(...govdeSat);
        satirlar.push({ girinti, metin: '}', dugumIdler: [] });
        cur = cikisId;
        continue;
      }

      // 3) Döngü olmayan karar: if / else
      if (d.tip === 'karar') {
         ilerikiHedefler(cur);
        const kc = kararCikisMap.get(cur);
        let evetH = kc.evet;
        let hayirH = kc.hayir;
        let kosulStr = kosulCevir(d.metin);

        // Döngü içinde bir kol doğrudan continue veya break yapıyorsa kontrol et
        if (donguBaglam) {
          const evetContinue = (evetH === donguBaglam.continueId || evetH === donguBaglam.headerId);
          const hayirContinue = (hayirH === donguBaglam.continueId || hayirH === donguBaglam.headerId);
          const evetBreak = (evetH === donguBaglam.exitId);
          const hayirBreak = (hayirH === donguBaglam.exitId);

          if (evetContinue && !hayirContinue && !ileriErisirMi(hayirH, evetH, new Set())) {
            // Hayır kolu gövdede devam ediyor, evet kolu doğrudan continue
          }
          if ((evetContinue || evetBreak) && !hayirContinue && !hayirBreak) {
            const deyimStr = evetContinue ? 'continue;' : 'break;';
            satirlar.push({ girinti, metin: `if (${kosulStr}) {`, dugumIdler: [cur] });
            satirlar.push({ girinti: girinti + 1, metin: deyimStr, dugumIdler: [] });
            satirlar.push({ girinti, metin: '}', dugumIdler: [] });
            cur = hayirH;
            continue;
          }
          if ((hayirContinue || hayirBreak) && !evetContinue && !evetBreak) {
            // Eğer evetH'den hayirH'ye ulaşılmıyorsa (yani hayirH normal birleşme noktası değilse)
            const sinir = new Set([donguBaglam.headerId, donguBaglam.continueId, donguBaglam.exitId].filter(Boolean));
            if (!ileriErisirMi(evetH, hayirH, sinir)) {
              const deyimStr = hayirContinue ? 'continue;' : 'break;';
              satirlar.push({ girinti, metin: `if (${kosulTersCevir(kosulStr)}) {`, dugumIdler: [cur] });
              satirlar.push({ girinti: girinti + 1, metin: deyimStr, dugumIdler: [] });
              satirlar.push({ girinti, metin: '}', dugumIdler: [] });
              cur = evetH;
              continue;
            }
          }
        }

        const birlesme = birlesmeNoktasiBul(evetH, hayirH, durSet);
        const kolDur = new Set(durSet);
        if (birlesme !== null && birlesme !== undefined) kolDur.add(birlesme);

        // Doğru kol boşsa koşulu ters çevir
        const evetBos = (evetH === birlesme) || (sonMu(dugumMap.get(evetH)) && birlesme === SINK);
        const hayirBos = (hayirH === birlesme) || (sonMu(dugumMap.get(hayirH)) && birlesme === SINK);

        if (evetBos && !hayirBos) {
          kosulStr = kosulTersCevir(kosulStr);
          evetH = hayirH;
          hayirH = birlesme;
        }

        const evetSat = bolgeUret(evetH, kolDur, girinti + 1, donguBaglam);
        const guncelHayirBos = (hayirH === birlesme) || (sonMu(dugumMap.get(hayirH)) && birlesme === SINK);
        const hayirSat = guncelHayirBos ? [] : bolgeUret(hayirH, kolDur, girinti + 1, donguBaglam);

        satirlar.push({ girinti, metin: `if (${kosulStr}) {`, dugumIdler: [cur] });
        satirlar.push(...evetSat);
        if (hayirSat.length > 0) {
          // else if birleştirmesi
          if (hayirSat.length >= 2 && hayirSat[0].metin.startsWith('if (') && hayirSat[hayirSat.length - 1].metin === '}') {
            satirlar.push({
              girinti,
              metin: `} else ${hayirSat[0].metin}`,
              dugumIdler: hayirSat[0].dugumIdler
            });
            for (let k = 1; k < hayirSat.length; k++) {
              satirlar.push({
                girinti: hayirSat[k].girinti - 1,
                metin: hayirSat[k].metin,
                dugumIdler: hayirSat[k].dugumIdler
              });
            }
          } else {
            satirlar.push({ girinti, metin: '} else {', dugumIdler: [] });
            satirlar.push(...hayirSat);
            satirlar.push({ girinti, metin: '}', dugumIdler: [] });
          }
        } else {
          satirlar.push({ girinti, metin: '}', dugumIdler: [] });
        }

        cur = birlesme === SINK ? null : birlesme;
        continue;
      }

      // 4) Basit düğüm (giris, cikti, islem)
      const uretilen = basitDugumSatirlari(d);
      for (let i = 0; i < uretilen.length; i++) {
        satirlar.push({
          girinti,
          metin: uretilen[i],
          dugumIdler: i === 0 ? [d.id] : [],
          tekIslemDugumId: (d.tip === 'islem' && uretilen.length === 1) ? d.id : undefined
        });
      }

      const hs = ilerikiHedefler(cur);
      const sonraki = hs.length > 0 ? hs[0] : null;
      if (donguBaglam && sonraki !== null) {
        if (sonraki === donguBaglam.continueId || sonraki === donguBaglam.headerId) {
          if (!durSet.has(sonraki)) {
            satirlar.push({ girinti, metin: 'continue;', dugumIdler: [] });
          }
          break;
        }
        if (sonraki === donguBaglam.exitId) {
          satirlar.push({ girinti, metin: 'break;', dugumIdler: [] });
          break;
        }
      }
      cur = sonraki;
    }

    return satirlar;
  }

  const govdeSatirlari = bolgeUret(baslaDugum.id, new Set([SINK]), 1, null);

  // Tam C kodunu ve eşleme tablosunu oluştur
  const tumSatirlar = [];
  tumSatirlar.push({ girinti: 0, metin: '#include <stdio.h>', dugumIdler: [] });
  if (mathUsedRef.used) {
    tumSatirlar.push({ girinti: 0, metin: '#include <math.h>', dugumIdler: [] });
  }
  if ((D.dug || []).some(d => /\b(malloc|calloc|realloc|free)\s*\(/.test(d.metin))) {
    tumSatirlar.push({ girinti: 0, metin: '#include <stdlib.h>', dugumIdler: [] });
  }
  tumSatirlar.push({ girinti: 0, metin: '', dugumIdler: [] });
  if (D.yapilar && D.yapilar.length) {
    if (D.yapilar.some(y => y.uyeler.some(u => u.tip === 'char' && (u.boyutlar || []).length))) {
      tumSatirlar.splice(1, 0, { girinti: 0, metin: '#include <string.h>', dugumIdler: [] });
    }
    for (const y of D.yapilar) {
      tumSatirlar.push({ girinti: 0, metin: `struct ${y.ad} {`, dugumIdler: [] });
      for (const u of y.uyeler) {
        const dz = (u.boyutlar || []).map(b => `[${b}]`).join('');
        tumSatirlar.push({ girinti: 1, metin: `${u.tip} ${'*'.repeat(u.isaretci || 0)}${u.ad}${dz};`, dugumIdler: [] });
      }
      tumSatirlar.push({ girinti: 0, metin: '};', dugumIdler: [] });
      tumSatirlar.push({ girinti: 0, metin: '', dugumIdler: [] });
    }
  }
  for (const f of (D.fonksiyonlar || [])) {
    for (const ln of f.split('\n')) tumSatirlar.push({ girinti: 0, metin: ln.replace(/\s+$/, ''), dugumIdler: [] });
    tumSatirlar.push({ girinti: 0, metin: '', dugumIdler: [] });
  }
  tumSatirlar.push({ girinti: 0, metin: 'int main() {', dugumIdler: [baslaDugum.id] });

  // Değişken tanımları (ilk görülme sırasına göre tip başına bir satır)
  const tipSirasi = [];
  const tipGruplari = new Map();
  for (const ad of gorulmeSirasi) {
    const tTam = degiskenTipleri[ad] || 'int';
    const t = tTam.replace(/[*]+$/, '');
    const yld = '*'.repeat(tTam.length - t.length);
    if (!tipGruplari.has(t)) {
      tipGruplari.set(t, []);
      tipSirasi.push(t);
    }
    const boyut = D.boyutlar?.[ad];
    const ek = Array.isArray(boyut) ? boyut.map(b => '[' + (b || '100') + ']').join('') : diziSet.has(ad) ? '[100]' : '';
    tipGruplari.get(t).push(yld + ad + ek);
  }
  for (const t of tipSirasi) {
    tumSatirlar.push({
      girinti: 1,
      metin: `${t} ${tipGruplari.get(t).join(', ')};`,
      dugumIdler: []
    });
  }
  if (tipSirasi.length > 0) {
    tumSatirlar.push({ girinti: 0, metin: '', dugumIdler: [] });
  }

  tumSatirlar.push(...govdeSatirlari);

  const sonDugumIdler = (D.dug || []).filter(sonMu).map(d => d.id);
  tumSatirlar.push({ girinti: 1, metin: 'return 0;', dugumIdler: sonDugumIdler });
  tumSatirlar.push({ girinti: 0, metin: '}', dugumIdler: [] });

  const eslesme = {};
  const kodSatirlari = tumSatirlar.map((s, idx) => {
    const satirNo = idx + 1;
    for (const id of (s.dugumIdler || [])) {
      if (eslesme[id] === undefined) {
        eslesme[id] = satirNo;
      }
    }
    const bosluk = s.metin ? '    '.repeat(s.girinti) : '';
    return bosluk + s.metin;
  });

  return {
    kod: kodSatirlari.join('\n'),
    uyarilar,
    eslesme
  };
}

const AkisCevir = { koddanDiyagram, diyagramdanKod };
export default AkisCevir;
