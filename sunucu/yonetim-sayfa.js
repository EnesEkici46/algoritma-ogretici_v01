// Not: bu dosya bir şablon dizgesidir; içindeki betikte ters tırnak ve dolar-süslü kullanılmaz.
export function yonetimGirisSayfasi(onek, acik, hata = false) {
  const islem = acik ? `
    <p>Yönetim için tanımlı Google hesabınla giriş yap.</p>
    <a class="google-dugme" href="${onek}/yonetim/google"><span class="google-simge"><img src="${onek}/google-g.png" width="18" height="18" alt=""></span><span>Google ile devam et</span></a>` : "<p>Yönetici girişi henüz yapılandırılmamış.</p>";
  return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="icon" type="image/png" href="${onek}/atolye-simge.png">
  <title>Yönetici girişi · Algoritma Atölyesi</title>
  <script>try{var t=JSON.parse(localStorage.getItem('aa2:tema'));if(t==='acik'||t==='koyu')document.documentElement.dataset.tema=t}catch(e){}</script>
  <style>
  :root{color-scheme:light;--z:#f8faff;--m:#0f172a;--s:#4b5563;--c:#d1d5db;--v:#1d4ed8;--h:#a92743;--google-y:#fff;--google-c:#747775;--google-m:#1f1f1f}
  @media(prefers-color-scheme:dark){:root:not([data-tema="acik"]){color-scheme:dark;--z:#0f1115;--m:#f3f4f6;--s:#9ca3af;--c:#4b5563;--v:#93c5fd;--h:#f2c5cd;--google-y:#131314;--google-c:#8e918f;--google-m:#e3e3e3}}
  :root[data-tema="koyu"]{color-scheme:dark;--z:#0f1115;--m:#f3f4f6;--s:#9ca3af;--c:#4b5563;--v:#93c5fd;--h:#f2c5cd;--google-y:#131314;--google-c:#8e918f;--google-m:#e3e3e3}
  *{box-sizing:border-box}body{min-height:100vh;min-height:100dvh;display:grid;place-items:center;margin:0;padding:32px clamp(20px,6vw,48px);color:var(--m);background:radial-gradient(ellipse 560px 340px at 50% 8%,color-mix(in srgb,var(--v) 11%,transparent),transparent),var(--z);font:16px/1.55 system-ui,sans-serif}
  main{width:min(100%,390px)}.marka{display:flex;align-items:center;gap:10px;color:var(--s);font-size:.88rem;font-weight:700;margin-bottom:28px}.marka img{flex:none}
  h1{margin:0;line-height:1.12;letter-spacing:-.045em;font-size:clamp(30px,6vw,39px)}p{margin:10px 0 24px;color:var(--s)}
  .google-dugme{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:50px;border:1px solid transparent;border-radius:10px;padding:10px 12px;cursor:pointer;text-align:center;text-decoration:none}
  .google-dugme{background:var(--google-y);color:var(--google-m);border-color:var(--google-c);font:500 14px/20px "Google Sans",system-ui,sans-serif}
  .google-simge{display:grid;place-items:center;width:26px;height:26px;flex:none;border-radius:6px;background:#fff}
  .google-dugme:hover{background:color-mix(in srgb,var(--google-y) 92%,var(--google-m))}
  .hata{color:var(--h)}.aydinlatma{color:var(--s);font-size:.835rem;text-underline-offset:3px}.alt{border-top:1px solid var(--c);margin:24px 0 0;padding-top:14px}
  :focus-visible{outline:2px solid var(--v);outline-offset:4px}
  </style></head><body><main><div class="marka"><img src="${onek}/atolye-simge.png" width="40" height="40" alt="">Algoritma Atölyesi</div>
  <h1>Yönetici girişi</h1>${hata ? `<p class="hata" role="alert">Google hesabı doğrulanamadı. Yönetim için tanımlı hesabı seç.</p>` : ""}${islem}
  <footer class="alt"><a class="aydinlatma" href="${onek}/kvkk">Kişisel veriler hakkında aydınlatma metni</a></footer></main></body></html>`;
}

export const yonetimSayfasi = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<link rel="icon" type="image/png" href="atolye-simge.png">
<title>Algoritma Atölyesi · Panel</title>
<script>try{var t=JSON.parse(localStorage.getItem('aa2:tema'));if(t==='acik'||t==='koyu')document.documentElement.dataset.tema=t}catch(e){}</script>
<style>
:root{color-scheme:light;--z:#f2f2f7;--y:#fff;--m:#1d1d1f;--s:#55555c;--k:#dcdce4;--v:#006acc;--d:#007aff;--kt:#ac1522}
@media(prefers-color-scheme:dark){:root:not([data-tema="acik"]){color-scheme:dark;--z:#101116;--y:#1c1c1f;--m:#fff;--s:#b0b0bb;--k:#363641;--v:#9bc9ff;--d:#3f8ef7;--kt:#ffa8aa}}
:root[data-tema="koyu"]{color-scheme:dark;--z:#101116;--y:#1c1c1f;--m:#fff;--s:#b0b0bb;--k:#363641;--v:#9bc9ff;--d:#3f8ef7;--kt:#ffa8aa}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:radial-gradient(ellipse 560px 360px at top left,color-mix(in srgb,var(--d) 14%,transparent),transparent),var(--z);color:var(--m);font:1rem/1.5 system-ui,sans-serif}
main{width:min(100%,60rem);margin-inline:auto;padding:clamp(20px,5vw,54px) clamp(16px,4vw,32px)}
header{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;border-bottom:1px solid var(--k);padding-bottom:20px}
.marka,.araclar{display:flex;align-items:center;gap:10px}.araclar{flex-wrap:wrap}
.marka img{flex:none}.marka p{margin:0;color:var(--s);font-size:.84rem;font-weight:650}
h1{margin:0;font-size:clamp(1.6rem,4vw,2.2rem);line-height:1.15;letter-spacing:-.035em}
button{min-height:42px;border:1px solid var(--k);border-radius:12px;background:var(--y);color:inherit;padding:0 13px;cursor:pointer;font:650 .875rem system-ui,sans-serif}
button:hover{border-color:var(--v)}button:disabled{opacity:.5;cursor:default}
button[aria-pressed="true"]{border-color:var(--v);color:var(--v)}
:focus-visible{outline:3px solid var(--v);outline-offset:3px}
.kartlar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:24px 0 0}
.kart{background:var(--y);border:1px solid var(--k);border-top:3px solid var(--d);border-radius:18px;padding:clamp(16px,3.5vw,28px)}
dt{font-weight:680;color:var(--s)}
dd{margin:5px 0 0;font-size:clamp(2rem,7vw,4rem);line-height:1.1;font-weight:790;font-variant-numeric:tabular-nums;letter-spacing:-.04em;overflow-wrap:anywhere}
.kart p{margin:10px 0 0;color:var(--s);font-size:.85rem}
.tur-onizleme{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:18px;border-top-width:1px}
.tur-onizleme h2{margin:0;font-size:1.1rem}.tur-onizleme a{color:var(--v);font-weight:650;text-underline-offset:3px}
.hata-panel{margin-top:18px;border-top-width:1px}
.hata-ust{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.hata-ust h2{margin:0;font-size:1.1rem}
.hata-ust select{color:inherit;background:var(--y);border:1px solid var(--k);border-radius:10px;padding:8px;font:inherit}
.hata-listesi{list-style:none;margin:12px 0 0;padding:0}
.hata-listesi li{border-top:1px solid var(--k);padding:12px 0}
.hata-listesi p{margin:4px 0 0;overflow-wrap:anywhere}
.hata-baslik{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
#durum{color:var(--kt);font-size:.9rem}#durum[hidden]{display:none}
html[data-yazi="1"]{font-size:112.5%}html[data-yazi="2"]{font-size:128%}
html.kontrast:root{--z:#000;--y:#000;--m:#fff;--s:#eee;--k:#fff;--v:#7dd3fc;--d:#7dd3fc;--kt:#ffabaa}
@media(max-width:420px){.kartlar{grid-template-columns:1fr;gap:12px}}
</style>
</head>
<body>
<main>
<header>
  <div class="marka"><img src="atolye-simge.png" alt="" width="44" height="44"><div><p>Algoritma Atölyesi</p><h1>Yönetim paneli</h1></div></div>
  <div class="araclar">
    <button id="yaziK" type="button" aria-label="Yazıyı küçült">A−</button>
    <button id="yaziB" type="button" aria-label="Yazıyı büyüt">A+</button>
    <button id="kontrast" type="button" aria-pressed="false">Yüksek kontrast</button>
    <button id="yenile" type="button">Yenile</button>
    <button id="cik" type="button">Çıkış</button>
  </div>
</header>
<dl class="kartlar">
  <div class="kart"><dt>Toplam ziyaretçi</dt><dd id="ziyaretci">—</dd><p>Numarasız giren tarayıcılar</p></div>
  <div class="kart"><dt>Şu an aktif</dt><dd id="aktif">—</dd><p>Son iki dakikadaki yaklaşık tarayıcı sayısı</p></div>
</dl>
<section class="kart tur-onizleme" aria-labelledby="tur-baslik">
  <h2 id="tur-baslik">Günün C Turu</h2>
  <a href="./index.html#/gunun-c-turu/onizleme" target="_blank" rel="noopener">Soruları önizle</a>
</section>
<section class="kart hata-panel" aria-labelledby="hata-baslik">
  <div class="hata-ust">
    <h2 id="hata-baslik">Hata raporu</h2>
    <label>Aralık <select id="hata-aralik">
      <option value="24">Son 24 saat</option>
      <option value="168">Son 7 gün</option>
      <option value="336">Son 14 gün</option>
    </select></label>
  </div>
  <p id="hata-ozet" role="status">Rapor yükleniyor…</p>
  <p>Aynı sekmede aynı hata 30 saniye içinde bir kez sayılır. Bilgiler 14 gün saklanır.</p>
  <ul id="hata-listesi" class="hata-listesi"></ul>
</section>
<p id="durum" role="status" hidden></p>
</main>
<script>
(function(){
  const bul = id => document.getElementById(id);
  const onek = location.pathname.startsWith('/algoritma/') ? '/algoritma' : '';
  const yonetim = onek + '/yonetim';
  const bicim = new Intl.NumberFormat('tr-TR');
  const ayar = { yazi: 0, kontrast: false };
  try {
    const eski = JSON.parse(localStorage.getItem('panel-gorunum'));
    if (eski) {
      ayar.yazi = Math.max(0, Math.min(2, eski.yazi | 0));
      ayar.kontrast = !!eski.kontrast;
    }
  } catch {}
  function gorunum() {
    document.documentElement.dataset.yazi = ayar.yazi;
    document.documentElement.classList.toggle('kontrast', ayar.kontrast);
    bul('yaziK').disabled = ayar.yazi === 0;
    bul('yaziB').disabled = ayar.yazi === 2;
    bul('kontrast').setAttribute('aria-pressed', String(ayar.kontrast));
    try { localStorage.setItem('panel-gorunum', JSON.stringify(ayar)); } catch {}
  }
  function durum(metin) {
    bul('durum').textContent = metin;
    bul('durum').hidden = !metin;
  }
  let hataIstek = 0;
  const hataSaat = new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
  });
  async function hatalariYenile() {
    const sira = ++hataIstek;
    const liste = bul('hata-listesi');
    const ozet = bul('hata-ozet');
    try {
      const saat = bul('hata-aralik').value;
      const yanit = await fetch(onek + '/api/yonetim/hatalar?saat=' + saat, {
        credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(10000),
      });
      if (sira !== hataIstek) return;
      if (yanit.status === 401 || yanit.status === 403) { location.replace(yonetim); return; }
      if (!yanit.ok) throw new Error();
      const { toplam, satirlar, sinirli } = await yanit.json();
      if (sira !== hataIstek) return;
      const satirlarHtml = satirlar.map(s => {
        const satir = document.createElement('li');
        const baslik = document.createElement('div'); baslik.className = 'hata-baslik';
        const ad = document.createElement('strong'); ad.textContent = s.hata;
        const adet = document.createElement('span'); adet.textContent = bicim.format(s.adet) + ' kez';
        baslik.append(ad, adet);
        const ayrinti = document.createElement('p');
        ayrinti.textContent = [s.kaynak === 'worker' ? 'Worker' : 'Tarayıcı', s.ekran, s.islem, 'Sürüm ' + s.surum, s.kod].join(' · ');
        const zaman = document.createElement('p');
        zaman.textContent = 'İlk ' + hataSaat.format(s.ilk * 3600000) + ' · Son ' + hataSaat.format(s.son * 3600000) + ' (saat bazında)';
        satir.append(baslik, ayrinti, zaman);
        return satir;
      });
      liste.replaceChildren(...satirlarHtml);
      ozet.textContent = toplam ? bicim.format(toplam) + ' hata kaydı' + (sinirli ? ' · En sık 100 hata grubu' : '') : 'Bu aralıkta hata kaydı yok.';
    } catch {
      if (sira !== hataIstek) return;
      liste.replaceChildren();
      ozet.textContent = 'Hata raporu yüklenemedi. Yenile ile tekrar dene.';
    }
  }
  async function yenile() {
    const dugme = bul('yenile');
    if (dugme.disabled) return;
    dugme.disabled = true;
    try {
      const yanit = await fetch(onek + '/api/yonetim/ozet', { credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(10000) });
      if (yanit.status === 401 || yanit.status === 403) { location.replace(yonetim); return; }
      if (!yanit.ok) throw new Error('Sayaçlar yüklenemedi');
      const { anonimSayisi, aktif } = await yanit.json();
      bul('ziyaretci').textContent = bicim.format(anonimSayisi);
      bul('aktif').textContent = bicim.format(aktif);
      durum('');
    } catch {
      durum('Sayaçlar yüklenemedi. Yenile ile tekrar dene.');
    } finally {
      dugme.disabled = false;
    }
  }
  bul('cik').addEventListener('click', async function() {
    this.disabled = true;
    try {
      const yanit = await fetch(yonetim + '/cikis', { method: 'POST', credentials: 'same-origin', signal: AbortSignal.timeout(10000) });
      if (!yanit.ok) throw new Error('Çıkış yapılamadı');
      location.replace(yonetim);
    } catch {
      durum('Çıkış yapılamadı. Tekrar dene.');
      this.disabled = false;
    }
  });
  bul('yaziK').addEventListener('click', () => { ayar.yazi--; gorunum(); });
  bul('yaziB').addEventListener('click', () => { ayar.yazi++; gorunum(); });
  bul('kontrast').addEventListener('click', () => { ayar.kontrast = !ayar.kontrast; gorunum(); });
  bul('yenile').addEventListener('click', () => { yenile(); hatalariYenile(); });
  bul('hata-aralik').addEventListener('change', hatalariYenile);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) yenile(); });
  setInterval(() => { if (!document.hidden) yenile(); }, 15000);
  gorunum();
  yenile();
  hatalariYenile();
})();
</script>
</body>
</html>`;
