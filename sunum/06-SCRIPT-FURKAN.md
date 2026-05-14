# 🎤 FURKAN — SUNUM SCRİPTİ (10-12 dk toplam)

> Sen sunumun **omurgasısın**. Açılış, geçişler, kendi modülün ve kapanış sende.
> Bu yazı **3 ayrı bölümü** kapsıyor: AÇILIŞ, KENDİ DEMON, KAPANIŞ.

---

## 🟢 SUNUMDAN ÖNCE TÜM HAZIRLIKLAR

### Yazılım kurulumu
- [ ] `npm install` çalıştırılmış olsun
- [ ] `npm test` ile 100/100 testin geçtiği son kez doğrulanmış olsun
- [ ] VS Code'da `Cart.js`, `DiscountEngine.test.js`, `PaymentService.js`, `PaymentService.test.js`, `integration.test.js` sekmeleri açık
- [ ] Terminal proje klasöründe, font büyük
- [ ] Tarayıcı `http://localhost:8080` için hazır (sunum sırasında `npm run ui` çalıştıracaksın)
- [ ] PPT dosyası ekrana yansıtmaya hazır

### Backup planları
- Demo donarsa: önceden çekilmiş ekran kayıtları/ekran görüntüleri laptopta olsun
- Wi-Fi gerekmiyor — tüm testler offline çalışır

---

# 📑 BÖLÜM 1: AÇILIŞ (~8-10 dk, sen yöneteceksin)

## [00:00 — 00:30] GİRİŞ

> *"Herkese merhabalar. Biz Grup 7'yiz. Ben Muzaffer Furkan Kul, yanımdaki arkadaşlarım Kerem Özalay ve Atakan Ergitürk. Bugün sizlere **Jest, yani JavaScript Testing Framework**'ünü anlatacağız."*

> *"Sunumumuz iki kısımdan oluşacak: önce teorik kısımda Jest nedir, neden ihtiyaç var, nasıl kullanılır göreceğiz. Sonra **canlı bir demo** ile her birimiz Jest'in farklı bir özelliğini sergileyeceğiz. Toplamda 100 test, %97 code coverage, üç modüllü bir e-ticaret sistemi hazırladık."*

## [00:30 — 02:00] NEDEN TEST?

**[PPT: "Why Do We Test?" slaytı]**

> *"Yazılım kalitesi neden bu kadar önemli? Şöyle bir örnek vereyim: 1996'da Ariane 5 roketinin ilk uçuşunda küçük bir tip dönüşüm hatası roketi 40 saniyede patlattı — yaklaşık **370 milyon dolar zarar**. NASA Mars Climate Orbiter, ölçü birimi karışıklığı yüzünden Mars'a çakıldı."*

> *"Tabii bizler roket yazmıyoruz. Ama düşünün — bir e-ticaret sitesinde indirim hesabı yanlışsa, müşteri tutarın yarısını öder, şirket batar. Bir banka uygulamasında transfer iki kez işlenirse, müşteri davadır."*

> *"İşte bu yüzden testler **otomatik** olmalı. Elle test edilen kod, ürün büyüdükçe imkansızlaşır. Otomatik testler, her commit'te tüm sistemi saniyeler içinde doğrular."*

## [02:00 — 03:30] JEST NEDİR?

**[PPT: "What is Jest?" slaytı]**

> *"Jest, **Meta — eski adıyla Facebook — tarafından geliştirilen, JavaScript için açık kaynak bir test framework'üdür**. 2014'te React'in test ihtiyaçları için doğdu, bugün **dünyada en yaygın kullanılan JavaScript test aracıdır**."*

> *"Jest'in farklılığı, **'all-in-one'** olmasıdır. Diğer framework'lerde — Mocha gibi — assertion, mocking, coverage için ayrı paketler gerekir. Jest tek paket altında hepsi gelir: assertion engine, mocking, snapshot, coverage, watch mode."*

**[PPT: Karşılaştırma tablosu (Jest vs Mocha vs Jasmine vs Vitest)]**

> *"Alternatifleri: Mocha + Chai daha modüler ama kurulum karmaşık. Jasmine Jest'in atası. Vitest yeni nesil, Vite ekosistemi için. Biz Jest'i seçtik çünkü **endüstri standardı** ve **kurulumu en kolay**."*

## [03:30 — 05:00] KURULUM VE İLK TEST — CANLI

**[Terminale geç]**

> *"Jest kurmak tek komut:"*

```bash
npm install --save-dev jest
```

> *"İlk testimizi yazalım. Diyelim bir toplama fonksiyonumuz var:"*

**[Sana özel basit bir `live-demo.js` dosyası varmış gibi davran — ya da `Cart.js`'i göster]**

```javascript
function add(a, b) { return a + b; }
```

> *"Bunu test etmek için yanına bir `.test.js` dosyası açıyoruz:"*

```javascript
const add = require('./live-demo');

test('2 + 2 equals 4', () => {
  expect(add(2, 2)).toBe(4);
});
```

> *"Üç kavram: `test(...)` — test fonksiyonu. `expect(...)` — beklenti. `.toBe(...)` — eşitlik kontrolü. Buna **matcher** denir. Jest'te 30'dan fazla farklı matcher var: `toBe`, `toEqual`, `toHaveLength`, `toContain`, `toThrow`, `toBeCloseTo`, vs."*

```bash
npm test
```

**[Yeşil ✓ göster]**

> *"İşte bu kadar basit. Şimdi bunu **gerçek bir projeye** ölçeklediğimizde neler oluyor — onu göreceğiz. Üç arkadaş, üç modül, **100 test**."*

## [05:00 — 07:00] PROJE TANITIMI

**[PPT: Mimari diyagram — Cart, Discount, Payment, Order, Integration]**

> *"Projemiz adı **TrendyShop** — bir mini e-ticaret sipariş motoru. Üç ana modül:"*

> *"**Birincisi sepet ve stok yönetimi** — Kerem yazdı. Kullanıcı sepete ürün ekler, çıkarır, depodaki stok takip edilir."*

> *"**İkincisi indirim ve kupon motoru** — Atakan yazdı. 5 farklı kupon türü, minimum sepet, son kullanma tarihi, kupon birleştirme kuralları."*

> *"**Üçüncüsü ödeme, kargo ve sipariş orkestrasyonu** — ben yazdım. Üçüncü parti ödeme sağlayıcısına HTTP istekleri, retry mantığı, kargo ücreti hesaplama, ve bir başarısızlık olursa stokları geri serbest bırakma."*

> *"Ayrıca bir **entegrasyon test'i** yazdım — bu üç modülün birlikte uçtan uca doğru çalıştığını ispatlar."*

## [07:00 — 08:00] KEREM'E GEÇİŞ

> *"Şimdi her arkadaşım kendi modülünü anlatacak ve canlı testlerini çalıştıracak. Önce Kerem temel Jest kavramlarını gösterecek, sonra Atakan görsel olarak en şovlu iki özelliği — `test.each` tablolarını ve snapshot testing'i. Son olarak ben mock'lama ve entegrasyon test'lerini göstereceğim."*

> *"Buyur Kerem."*

**[Kerem ekranı devralır — 4-5 dk]**
**[Sonra Atakan — 4-5 dk]**
**[Sonra sen geri alacaksın]**

---

# 📑 BÖLÜM 2: SENİN KENDİ DEMON (~5 dk, Atakan'dan sonra)

## [00:00 — 00:20] ATAKAN'DAN GEÇİŞ

**[Atakan biter, sana döner]**

> *"Teşekkürler Atakan. Şimdi gelelim **benim modülüme** ve Jest'in en güçlü silahına: **mocking**."*

## [00:20 — 01:00] MOCKİNG NEDİR?

> *"Düşünün, ödeme servisimizi test edeceğiz. Test her çalıştığında **gerçek bir karta para çekemeyiz** — saçma olur. Aynı şekilde kargo API'sini her test için çağırmak yavaş ve maliyetli. İşte burada **mocking** devreye girer."*

> *"Mock, gerçek bir bağımlılığın yerine geçen **sahte bir versiyondur**. Bizim koduna o sahte versiyonu vererek 'gerçek varmış gibi' test ederiz."*

## [01:00 — 02:30] PAYMENT SERVICE — MOCK CANLI

**[`src/payment/PaymentService.test.js` aç, en üste git]**

```javascript
jest.mock('axios');
const axios = require('axios');
```

> *"Şu **iki satıra** dikkat. `jest.mock('axios')` — bu, axios paketinin **tamamını sahte bir versiyonla değiştirir**. Bu dosyadaki hiçbir kod artık gerçek HTTP isteği yapmaz."*

**[Aşağıya scroll, `should resolve with transactionId` testini göster]**

```javascript
axios.post.mockResolvedValue({
  data: { transactionId: 'TXN-001' },
});

const result = await service.charge(validCard, 250);

expect(result.transactionId).toBe('TXN-001');
expect(axios.post).toHaveBeenCalledWith(
  expect.stringContaining('/charge'),
  expect.objectContaining({ amount: 250, currency: 'TRY' }),
  expect.objectContaining({ timeout: 5000 })
);
```

> *"Burada `axios.post.mockResolvedValue` ile sahte yanıt veriyorum. Sonra `service.charge()` çağırıyorum — bu fonksiyon içinde axios.post kullanır, ama gerçek API'ye değil, sahte versiyona gider. Dönen objeyi doğruluyorum."*

> *"Daha güzeli — `expect(axios.post).toHaveBeenCalledWith(...)`. Bu satır şunu doğrular: 'Gateway gerçekten **doğru parametrelerle** çağrıldı mı? URL'de `/charge` var mı? Tutar 250 mi? Timeout 5 saniye mi?' Yani sadece sonucu değil, **sürecin tüm parametrelerini** doğruluyorum."*

```bash
npm run test:payment
```

**[Yeşil ✓ akışını göster]**

## [02:30 — 03:30] RETRY ŞOVUNUN BAŞI

**[Aynı dosyada `should retry on transient network error` testini göster]**

```javascript
axios.post
  .mockRejectedValueOnce(new Error('ECONNRESET'))
  .mockResolvedValueOnce({ data: { transactionId: 'TXN-RETRY' } });

const result = await service.charge(validCard, 500);

expect(result.transactionId).toBe('TXN-RETRY');
expect(result.attempt).toBe(2);
expect(axios.post).toHaveBeenCalledTimes(2);
```

> *"Şu zincirleme yapıya dikkat. `mockRejectedValueOnce` — **ilk çağrıda** hata atar. `mockResolvedValueOnce` — **ikinci çağrıda** başarılı olur. Bu sayede 'geçici ağ hatasında otomatik retry' davranışımı test ediyorum."*

> *"Gerçek hayatta — kullanıcı internet bağlantısı zayıfladı, ilk istek koptu. Sistem otomatik olarak ikinci denemeyi yapmalı, ekrana kırmızı hata göstermeden. İşte bu davranışı **gerçek bir ağ hatası yaratmadan** ispatlıyorum."*

## [03:30 — 04:30] KASTEN KIR ŞOVU

**[`src/payment/PaymentService.js` dosyasını aç, `charge` fonksiyonundaki retry loop'u bul]**

```javascript
for (let attempt = 0; attempt <= this.retries; attempt++) {
```

> *"Şimdi kasten bir bug yapayım. Bu `<=` yerine `<` yazıyorum — yani toplam deneme sayısı bir azalıyor:"*

**[Değişikliği yap, kaydet]**

```bash
npm run test:payment
```

**[Bazı testler kırmızı patlar]**

> *"İşte! `should fail after exhausting retries` testi kırmızı, çünkü beklediğim retry sayısı tutmadı. Sistem benim hatamı **anında yakaladı**. Şimdi düzeltiyorum..."*

**[Eski haline döndür, kaydet]**

```bash
npm run test:payment
```

**[Hepsi yeşile döner]**

> *"Düzeldi, hepsi yeşil. **İşte testlerin asıl değeri bu.** Kodu değiştirdiğinizde, beklenmeyen bir şeyi bozarsanız, testler size 5 saniye içinde söyler."*

## [04:30 — 05:30] INTEGRATION — ŞOVUN DORUĞU

**[`src/integration.test.js` dosyasını aç]**

> *"Son olarak **entegrasyon testi**. Bu test, üç modülün — Kerem'in Cart'ı, Atakan'ın DiscountEngine'i, benim OrderService'im — **birlikte doğru çalıştığını** ispatlar. Sadece dışarıdaki HTTP çağrıları mock'lanıyor; içerideki tüm sınıflar gerçek."*

**[Test akışını göster — `should complete a realistic purchase` test'i, koddaki adımları kabaca anlat]**

> *"Sepet oluşturuyoruz, ürünler ekliyoruz — Kerem'in Cart'ı çalışıyor. Sonra kupon uyguluyoruz — Atakan'ın DiscountEngine'i çalışıyor. Sonra siparişi veriyoruz — benim OrderService'im çalışıyor. Hepsi gerçek nesneler."*

```bash
npm run test:integration
```

**[Yeşil ✓ göster]**

> *"3 modül, 1 entegrasyon testi, hepsi yeşil. **Sistem ayakta.**"*

---

# 📑 BÖLÜM 3: KAPANIŞ (~3 dk)

## [00:00 — 01:00] COVERAGE RAPORU

> *"Son olarak, bu testlerin **kodun ne kadarını gerçekten doğruladığını** ölçeyim."*

```bash
npm run test:coverage
```

**[Coverage tablosu açılır]**

> *"İşte bakın. Genel ortalama **%97 statement, %92 branch, %100 fonksiyon coverage**. Bu sayı **'kodumun %97'si testler tarafından çalıştırılıyor'** demek."*

> *"%100 yapmadık çünkü %100 coverage = %100 doğruluk değil. Bilinçli bir denge — eksik kalan %3, genelde teorik dal durumları."*

## [01:00 — 02:00] HTML UI BONUS

```bash
npm run ui
```

**[Tarayıcı açılır, TrendyShop UI gözükür]**

> *"Bonus olarak küçük bir arayüz hazırladık. **Bu sayfanın her butonu, testlerle korunmuş aynı sınıfları kullanır.** Sepete ürün ekleyin..."*

**[Birkaç ürün ekle, kupon uygula, siparişi tamamla]**

> *"Altta yeşil terminal, modüllerin sırayla çalıştığını gösteriyor. Test edilmiş kod, **gerçekten** üretimde kullanılabilir."*

## [02:00 — 02:45] KAPANIŞ KONUŞMASI

**[PPT: Kapanış slaytı]**

> *"Özetle: Jest, sadece basit kontroller yapmaz. **`describe`/`test` ile yapı, `beforeEach` ile izolasyon, `test.each` ile parametrelendirme, snapshot ile regression koruma, `jest.mock` ile bağımlılık izolasyonu, integration testleri ile uçtan uca doğrulama** — hepsi tek paket."*

> *"Biz **100 test**, **%97 coverage**, **3 modüllü gerçek bir sistem** ve **canlı çalışan bir arayüz** hazırladık. Test edilen kod, **değişikliğe açık koddur** — çünkü bozduğunuzda anında size söyleniyor."*

> *"Soru-cevap için hazırız. Bizi dinlediğiniz için teşekkürler."*

**[Alkış, soru-cevap]**

---

## ⚠️ EĞER SORU GELİRSE — KILAVUZ

`05-MANTIK-FURKAN.md` Bölüm 4'te tüm olası soruların cevaplarını yazdım. Sunumdan önce **bu bölümü 2 kez oku**.

En kritik 3 soru:

**S: "Mock'la testin gerçek değeri ne?"**
C: *"Mock yan etkileri izole etmek için. Biz iş mantığını test ediyoruz. Gerçek gateway için ayrıca E2E testler yapılır."*

**S: "%100 coverage olmalı mı?"**
C: *"Hayır. Coverage testin **kapsamını** gösterir, **kalitesini** değil."*

**S: "Bu sistemi nasıl CI'ya entegre ederiz?"**
C: *"`npm test` her commit'te çalıştırılır, başarısızsa pipeline durur. GitHub Actions için 5 satır YAML yeterli."*

---

## 🟢 SUNUMDAN ÖNCE SON KEZ ÇALIŞTIRACAĞIN KOMUTLAR

```bash
npm install              # bağımlılıklar tamam mı
npm test                 # 100/100 yeşil mi
npm run test:coverage    # %97 görüyor muyum
npm run ui               # arayüz açılıyor mu
```

Bu 4 komut başarılıysa, **sunumun garantili çalışır.** 🎯
