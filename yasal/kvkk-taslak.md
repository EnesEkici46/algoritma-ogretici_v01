# KVKK Aydınlatma Metni — Algoritma Atölyesi — TASLAK

> **Durum:** taslak v2 (2026-11-20; v2 = karar 2-3-4 koda işlendi, sürüm 15e1e939). **Hukuki görüş değildir.** Siteye "kesin metin" olarak girmeden önce
> KVKK bilen bir avukat / danışman kontrol etmeli.
>
> **Kaynaklar** (resmî birleşik metinler; bu taslakta **yeniden indirilmedi**,
> **2026-10-10'da** okunan hâller kullanıldı — uzman, o tarihten sonra değişiklik olup olmadığına baksın):
> - 6698 sayılı Kişisel Verilerin Korunması Kanunu (son büyük değişiklik: 7499 sayılı Kanun, RG 12/3/2024; md. 6 ve
>   md. 9 değişik, yürürlük 1/6/2024) — mevzuat.gov.tr. Aşağıda **KVKK**.
> - Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ (RG 10/3/2018-30356,
>   değişik RG 28/4/2019-30758). Aşağıda **AT**.
> - Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ (RG 10/3/2018-30356). Aşağıda **BT**.
> - KVKK Çerez Uygulamaları Hakkında Rehber (Kurum, 2022). Aşağıda **ÇR**.
>
> **Gerçek veri envanteri (koddan, sürüm 15e1e939, 2026-11-20):** aşağıdaki "Envanter" bölümü. Metindeki her kalem
> oraya bağlıdır; kod yeni bir veri, çerez, depolama anahtarı ya da dış istek eklerse bu metin aynı işte güncellenir
> (AT md. 5/1-b).
>
> **İşaretler:** `[[BOŞLUK: …]]` henüz bilinmeyen bilgi · `[[KARAR: …]]` verilecek karar (yanında öneri) ·
> `[[UZMAN: …]]` hukuki yorum gerekir · `> Dayanak` satırları siteye girmez.

---

## Envanter (koddan; siteye girmez)

**Sunucu (Cloudflare Worker + D1 veritabanı, `sunucu/index.js`):**

| Tablo / kayıt | Alanlar | Ne zaman yazılır | Ne kadar durur | Kod |
|---|---|---|---|---|
| `ogrenciler` | okul numarası, bölüm (isteğe bağlı), ilk/son giriş zamanı, giriş sayısı | numarayla giriş | son girişten 1 yıl | `index.js:63`, `giris()`, `temizlik()` |
| `girisler` | zaman ve tek kullanımlık rastgele etiket. Geçmiş numarasız giriş kayıtları da bulunabilir | yeni kayıt yalnız numaralı girişte yazılır | 90 gün | `giris()`, `temizlik()` |
| `redler` | yazılan numara, bölüm, zaman | kısıtlama açıkken listede olmayan numara | 90 gün | `index.js:69`, `giris()` |
| `sayac` | yalnız iki toplam sayı: numarasız giren tarayıcı sayısı, numarasız giriş sayısı (kişi başı kayıt yok) | numarasız giriş | — (kişisel veri değil) | `index.js` `hazir()`, `anonimGiris()` |
| `aktiflik` | 30 saniyelik dönemlere göre toplu grup işaretleri | numarasız oturumun sayfası görünürken | son iki dakika sayılır, önceki toplu işaretler temizlikte silinir | `aktiflikYokla()`, `ozet()`, `temizlik()` |
| `ziyaretler` (eski) | 2026-11-20'ye kadarki kişi başı rastgele kimlikler | — | ilk istekte toplam sayaca taşınıp **silindi**; tablo boş | `hazir()` göç bloğu |
| `izinli` | okul numarası, yöneticinin kısa notu (`aciklama`), eklenme zamanı | yönetici ekler | yönetici silene kadar | `index.js:66`, yönetim API |
| `sifreler` | okul numarası, tuz, PBKDF2 özeti (şifrenin kendisi yok), ayarlanma zamanı, yanlış deneme sayısı/zamanı | yönetici numaraya şifre koyar | yönetici silene kadar | `index.js:71` |
| `sifre_hata` | okul numarası, **IP'nin anahtarlı özetinin ilk 16 karakteri** (IP açık hâliyle yok), sayı, zaman | şifreli numarada yanlış şifre | 1 gün | `index.js:72`, `giris()` |
| `ayar` | site ayarları | — | — | kişisel veri yok |

- **Çerezler** (HttpOnly, SameSite=Lax, ekici.tech'te `Path=/algoritma`): `oturum` = okul numarası + bitiş + imza, **30 gün**;
  `ziyaret` = **kimlik içermez**: yalnız `v` + bitiş + imza ("bu tarayıcı numarasız devam etti ve sayıldı"), **180 gün**
  (`ziyaretCerezi`, `ziyaretVar`). Eski biçim (rastgele kimlikli) çerezler süreleri dolana kadar kabul edilir ama
  kimlik sunucuda artık saklanmaz. `aa-aktif` aktif sayımı için paylaşılan rastgele grup numarasını ve imzasını tutar. Son yoklamadan 30 dakika sonra süresi dolar.
- **IP adresi:** hız sınırı için Cloudflare'in sayacına anahtar olarak verilir (`hizAsildi`), sunucu kodu saklamaz.
  Yanlış şifrede yalnız anahtarlı özetin ilk 16 karakteri 1 gün tutulur.
- **Barındırma:** Cloudflare (Workers, D1, CDN). Cloudflare'in kendi altyapı kayıtları: `[[BOŞLUK]]`.
  Worker gözlem/log ayarı (`observability`, `logpush`) `wrangler.jsonc`'ta **yok**.
- **Dış istek / üçüncü taraf:** yok. CSP `default-src 'self'; connect-src 'self'` (`yayin.mjs`), yazı tipi/analitik/reklam yok.
  C derleyicisi tarayıcıda çalışır (`cc/`); yazılan kod sunucuya gitmez.

**Tarayıcı (yalnız ziyaretçinin cihazında; bize gönderilmez):**
- `localStorage`: `okul-no`, `okul-bolum` (giriş formunu hatırlamak, `giris.html`), `ayar-tema`, `ayar-yazi`
  (görünüm), `a3d`, `akis-tuval2` (3B / akış şeması tercihi ve çizimi), kod yazma taslağı (`yAnahtar`, `index.html`).
- `sessionStorage`: `gonderildi` (aynı oturumda girişin bir kez sayılması, `giris.html`).
- `localStorage.aa2:gunun-c-turu`: Günün C Turu için son oynanan gün, soru sırası ve doğru, yanlış ya da pas sonuçları.
- Yönetim paneli (yalnız site yöneticisi): `localStorage.panel-gorunum`, kısa süreli Google doğrulama çerezi ve yönetici oturum çerezi. D1'de yönetici oturumunun özeti ve bitiş zamanı tutulur.

---

## Ziyaretçinin okuyacağı metin

### Kısaca

Algoritma Atölyesi, C programlamaya çalışan öğrenciler için hazırlanmış **gayriresmî** bir çalışma sitesi. Site herkese
açıkken **numara yazmadan** girersin. Site sınıfla sınırlandırılırsa okul numarasıyla giriş yapılır. Bu durumda numaran, bölümün ve giriş
zamanların kaydedilir; bunu kaç kişinin siteyi kullandığını görmek ve girişi korumak için yapıyoruz. Adını,
e-postanı, telefonunu istemiyoruz; reklam ya da izleme aracı kullanmıyoruz. Yazdığın C kodu senin tarayıcında
çalışır, bize gelmez.

> Dayanak: KVKK md. 10/1 (aydınlatma kapsamı), AT md. 5/1-f (açık, anlaşılır, sade dil).

### Veri sorumlusu

Bu siteyi Enes Ekici kişisel olarak yürütüyor ("ben"). Kişisel verilerin konusunda veri sorumlusu benim.

- **İletişim:** [[BOŞLUK: iletişim e-postası — öneri: ekicitech404@gmail.com (Cloudflare Email Routing ile Gmail'e yönlenir)]]
- [[UZMAN: gerçek kişi veri sorumlusunun açık adresini metne yazması gerekir mi, e-posta yeterli mi?]]

> Dayanak: KVKK md. 10/1-a; AT md. 4/1-a (veri sorumlusunun kimliği), BT md. 5 (başvuru kanalı).

### Hangi verileri, neden işliyorum

**Okul numaranla girersen:**
- okul numaran ve (yazarsan) bölümün,
- ilk ve son giriş zamanın, kaç kez girdiğin.

Bunları, siteye kimin girebileceğini belirlemek (giriş listesi açıkken), girişini hatırlamak ve siteyi kaç kişinin,
hangi bölümlerden kullandığını görmek için işliyorum.

**Numara yazmadan girersen** sunucuda tarayıcı ve giriş toplamları tutulur. Sayfa görünürken tarayıcı, yaklaşık aktif
sayısını hesaplamak için rastgele bir grubun işaretlenmesini ister. Bu işaretler 30 saniyelik dönemler için topluca
tutulur. Aktif sayısı son iki dakikadaki işaretlerden hesaplanır.

**Giriş listesinde olmayan bir numara yazarsan** (liste açıkken): yazılan numara, bölüm ve zaman 90 gün tutulur.
Hocana ya da bana "neden giremiyorum" diye yazdığında yanlış yazılmış numarayı bulabilmek için.

**Numarana şifre konduysa:** şifren hiçbir zaman açık hâliyle saklanmaz, yalnızca geri çevrilemeyen bir özeti tutulur.
Yanlış şifre denendiğinde, deneme sayısını tutmak için IP adresinin geri çevrilemeyen kısa bir özeti **1 gün**
saklanır; böylece başkası yanlış deneyerek senin girişini kilitleyemez.

> Dayanak: KVKK md. 4/2 (amaçla bağlantılı, sınırlı ve ölçülü), md. 10/1-b (amaç), AT md. 4/1-b.
> Envanter: `ogrenciler`, `girisler` (kimliksiz), `redler`, `ziyaretler`, `sifreler`, `sifre_hata`.

### Hukuki sebep ve nasıl toplanıyor

Veriler, giriş ekranında senin yazdığın bilgilerden ve siteyi kullanırken tarayıcının gönderdiği çerezlerden,
otomatik yollarla toplanır. Hukuki sebebim:
- girişini sağlamak ve hatırlamak için: [[UZMAN: KVKK md. 5/2-c (sözleşmenin kurulması/ifası — ücretsiz site
  kullanımı) mı, 5/2-f (meşru menfaat) mi?]]
- kullanım sayısını görmek, sayacın şişirilmesini ve şifre denemelerini engellemek için: veri sorumlusunun meşru
  menfaati (KVKK md. 5/2-f), [[UZMAN: meşru menfaat dengesi bu kullanım için yeterli mi?]]

Açık rızana dayanmıyorum. Okul numarası yalnızca sınıf erişimi açıkken istenir.

> Dayanak: KVKK md. 5/2-c ve 5/2-f, md. 10/1-e (toplama yöntemi ve hukuki sebep), AT md. 4/1-e.

### Kimlere aktarılıyor

Verilerini kimseyle paylaşmıyorum, satmıyorum. Yönetim paneli ziyaretçi ve aktif tarayıcı toplamlarını gösterir. Panel yalnız tanımlı yönetici Google hesabımla açılır. Öğrenciler numarasız giriş veya sınıf erişimi üzerinden devam eder.

Site **Cloudflare** altyapısında çalışır (sunucu, veritabanı, ağ). Cloudflare, Inc. ABD merkezli bir şirkettir ve
veriler yurt dışındaki sunucularda işlenebilir. Veritabanı Cloudflare'in Doğu Avrupa bölgesindeki (EEUR) sunucularında durur.

[[UZMAN: Bu bir yurt dışı aktarım (KVKK md. 9, 7499 ile değişik). Türkiye için yeterlilik kararı yoksa: Cloudflare'in
veri işleme sözleşmesi Kurul'un standart sözleşmesi yerine geçer mi; standart sözleşme imzalanıp 5 iş günü içinde
Kurum'a bildirilmesi mi gerekir; yoksa md. 9/6 "arızi" istisna mı uygulanır? Metindeki cümle bu karara göre değişir.]]

> Dayanak: KVKK md. 8, md. 9 (yurt dışı aktarım), md. 10/1-c (kime, hangi amaçla aktarılabileceği), AT md. 4/1-c.
> Envanter: barındırma Cloudflare, dış istek yok (CSP).

### Ne kadar saklıyorum

| Veri | Süre |
|---|---|
| Giriş saati kayıtları (kimliksiz, numaran yazılmaz) | 90 gün |
| Reddedilen numara denemeleri | 90 gün |
| Yanlış şifre deneme özeti | 1 gün |
| Öğrenci kaydı (numara, bölüm, ilk/son giriş, sayı) | Son girişten 1 yıl |
| Numarasız giriş | Toplam sayaçlar ve toplu aktiflik işaretleri |
| Giriş listesi ve numara şifreleri | Ben listeden çıkarana kadar |
| Oturum çerezi / ziyaret çerezi | 30 gün / 180 gün |
| Aktiflik çerezi | Son aktiflik yoklamasından sonra 30 dakika |

Süresi dolan kayıtlar otomatik silinir.

> Dayanak: KVKK md. 4/2-ç (gerekli süre kadar muhafaza), md. 7 (silme). Envanter: `temizlik()` 90 gün / 1 gün /
> `ogrenciler` 1 yıl (her istekte %2 olasılıkla çalışır; süre dolan kayıt en geç birkaç gün içinde silinir —
> [[UZMAN: bu gecikme kabul edilebilir mi]]).

### Çerezler ve tarayıcında tutulanlar

Atölyenin kullandığı çerezler yalnız bu siteye gönderilir.
- **oturum** — numarayla girdiysen girişini 30 gün hatırlar. Zorunlu çerezdir; olmazsa her sayfada yeniden giriş gerekir.
- **ziyaret** — numarasız devam etmeyi seçtiysen bunu 180 gün hatırlar; giriş ekranı her seferinde karşına çıkmaz ve
  aynı tarayıcı iki kez sayılmaz. İçinde seni tanımlayan bir bilgi yok.
  [[UZMAN: kimlik içermeyen, kullanıcının seçimini hatırlayan bu çerez ÇR'ye göre işlevsel/zorunlu sayılıp açık
  rıza gerektirmez mi? Sayımı engellememe yan amacı bunu değiştirir mi?]]
- **aa-aktif** — tarayıcının yaklaşık aktif sayısına katılması için başka tarayıcılarla da paylaşılabilen rastgele bir
  grup numarası kullanır. Son aktiflik yoklamasından 30 dakika sonra süresi dolar.

Bunların dışında tarayıcının kendi hafızasında (local storage) şunlar tutulur ve **bize gönderilmez**: giriş
ekranına yazdığın numara ve bölüm (bir dahaki sefere hazır gelsin diye), tema/yazı boyutu, akış şeması çizimin ve
yazdığın kod taslağı ve Günün C Turu ilerlemesi. Tarayıcı verilerini sildiğinde kaybolurlar.

> Dayanak: ÇR (zorunlu çerez / açık rıza ayrımı); local storage ÇR kapsamında açıkça yok —
> [[UZMAN: benzetme doğru mu]]. Envanter: `oturumCerezi`, `ziyaretCerezi`, `giris.html` `okul-no`/`okul-bolum`,
> `index.html` `ayar-*`, `a3d`, `akis-tuval2`, kod taslağı.

### Hakların

KVKK'nın 11. maddesine göre benden şunları isteyebilirsin:
- verinin işlenip işlenmediğini, işlendiyse bilgisini,
- işleme amacını ve amaca uygun kullanılıp kullanılmadığını,
- yurt içinde ya da yurt dışında kimlere aktarıldığını,
- eksik ya da yanlışsa düzeltilmesini,
- silinmesini ya da yok edilmesini, ve bunların aktarılan kişilere bildirilmesini,
- yalnız otomatik sistemlerle analiz edilmesi sonucunda aleyhine bir sonuç çıkmasına itiraz etmeyi,
- kanuna aykırı işleme yüzünden zarara uğradıysan zararın giderilmesini.

Başvurunu yukarıdaki e-postaya yazabilirsin; **en geç 30 gün içinde**, ücretsiz yanıtlarım. Okul numaranla
başvurursan, numaranın sana ait olduğunu doğrulamak için ek bilgi isteyebilirim.

> Dayanak: KVKK md. 11 (haklar), md. 13 (başvuru, 30 gün, kural olarak ücretsiz), md. 10/1-ç, AT md. 4/1-ç,
> BT md. 5-6 (başvuru usulü, kimlik doğrulama).

### Değişiklikler

Sitenin topladığı veriler değişirse bu metni güncellerim; en üstteki tarih son güncellemeyi gösterir.

> Dayanak: AT md. 5/1-b (işleme amacı değişirse önce aydınlatma).

---

## Kararlar

## Uzmana sorulacaklar

1. **Yurt dışı aktarım (KVKK md. 9):** Cloudflare (ABD) altyapısı için hangi yol? Standart sözleşme + 5 iş günü içinde
   Kurum'a bildirim mi, Cloudflare DPA yeterli mi, "arızi" istisna uygulanabilir mi? Gayriresmî, ücretsiz bir öğrenci
   sitesi için en uygun ve en az yük getiren yol hangisi? — Metnin "kimlere aktarılıyor" bölümü buna bağlı.
2. **Hukuki sebep:** numaralı giriş için 5/2-c mi 5/2-f mi; numarasız giriş seçeneği varken numara "isteğe bağlı"
   sayılır mı? — Yanlış sebep metni geçersiz kılabilir.
3. **`ziyaret` çerezi:** kimlik taşımayan, "numarasız devam et" seçimini hatırlayan bu çerez Çerez Rehberi'ne göre
   işlevsel/zorunlu mu, açık rıza mı ister? Aynı tarayıcının iki kez sayılmasını önleme yan amacı bunu değiştirir mi?
   — Bant gerekip gerekmediği buna bağlı.
4. **Local storage:** Çerez Rehberi'ni benzetmeyle uygulamak doğru mu; bize gönderilmeyen yerel veriler için aydınlatma
   yeterli mi?
5. **Gerçek kişi veri sorumlusu:** açık adres yazmak zorunlu mu; VERBİS kaydı gerekir mi (gerçek kişi, ticari değil,
   özel nitelikli veri yok)? — Kişisel adresin yayınlanması mahremiyet sorunu.
6. **Okul numarası:** üniversite numarası tek başına kişisel veri sayılır (belirlenebilir kişi) — öyle kabul edildi;
   uzman, bölüm bilgisiyle birlikte ek bir yükümlülük doğurup doğurmadığını teyit etsin.
7. **Güncellik:** kaynaklar 2026-10-10'da okunan hâller; o tarihten sonra KVKK, AT, BT ya da Çerez Rehberi'nde
   değişiklik var mı?

## Siteye girerken

- Metin `giris.html` altına "Aydınlatma metni" bağlantısıyla, ayrı bir sayfa olarak girer (öneri: `/algoritma/kvkk`,
  `yayin.mjs` ile `dist/`'e kopyalanan statik HTML). Sayfa bu taslağın **"Ziyaretçinin okuyacağı metin"**
  bölümünden **araçla** üretilir; `> Dayanak` satırları, envanter, kararlar ve uzman soruları ayıklanır. Elle kopyalama yok.
- Uzman onayına kadar sayfanın en üstünde **"TASLAK — uzman kontrolünde"** etiketi durur (karar 5).
  `[[…]]` işaretli tek bir yer kalırsa sayfa yayına çıkmaz.
- Uzman onayından sonra: etiket kalkar, durum bloğuna onay tarihi ve onaylayan yazılır.
- Kod değişikliği gerektiren kararlar (2, 3, 4) verilince aynı işte `sunucu/index.js` `temizlik()` ve çerez kodu
  güncellenir, envanter tablosu yeniden çıkarılır.
