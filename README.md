# <img src="atolye-simge.png" alt="" width="48" align="top"> Algoritma Atölyesi

C programlama ve algoritma dersine hazırlanmak için etkileşimli alıştırma sitesi. Kodu tarayıcıda yazıp çalıştırır, testlerle dener ve çıktısını tahmin edersin.

**Canlı site:** <https://ekici.tech/algoritma/>

![Algoritma Atölyesi serbest deneme ekranı](docs/ekran.png)

## Neler var
- **Konular:** ders programları için adım adım hazırlık ekranları
- **Tahmin et:** kodu oku, ne yazacağını söyle, sonra satır satır izle
- **Serbest deneme:** kendi C kodunu yaz ve çalıştır
- **Genel deneme** ve **Günün C Turu**
- Giriş, izin listesi ve yönetim paneli için sunucu kodu

## Klasörler
| Klasör | İçerik |
|---|---|
| `yeni/` | Sitenin arayüzü (düz HTML, CSS, JavaScript) |
| `cmini/` | Küçük C yorumlayıcısı ve testleri |
| `cc/` | Tarayıcıda C derleme (WebAssembly) |
| `sunucu/` | Cloudflare Worker ve veritabanı şeması |

## Kurulum
Gereken: [Node.js](https://nodejs.org) 22 ya da üstü ve [Git](https://git-scm.com). Paket kurmaya gerek yok.

```bash
git clone https://github.com/EnesEkici46/algoritma-ogretici_v01.git
cd algoritma-ogretici_v01
node yeni/sunucu-yerel.mjs
```

Sonra tarayıcıda <http://127.0.0.1:5322/> adresini aç. Yerel sunucuda giriş denetimi yoktur; yalnız kendi bilgisayarından erişilir.

Gerçek C derleyicisinin büyük dosyaları depoda değildir; onlar olmadan programlar `cmini/` yorumlayıcısıyla çalışır. Derleyiciyi eklemek için [cc/HAZIRLA.md](cc/HAZIRLA.md).

## Testler
Her test dosyası tek başına çalışır:

```bash
node cmini/test.js
node yeni/motor/test/calistir.test.mjs
node sunucu/test/guvenlik.test.mjs
```

## Durum
Geliştirme sürüyor.

## İletişim
ekicitech404@gmail.com

## Lisans
Kod [MIT](LICENSE) lisanslıdır. `yeni/icerik/` altındaki ders ve sınav soruları bu lisansın kapsamında değildir. Başkalarına ait kod, simge ve yazı tipi için [NOTICE.md](NOTICE.md).
