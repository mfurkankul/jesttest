# 🎓 FURKAN — Sen de Oku (Smiley'i hak ettin 😄)

> **Hedef:** Sunumun en kritik bölümünü sen yöneteceksin. Açılışı, kapanışı, soru-cevap savunmasını sen kovalayacaksın. Bu yazı sana bütünü hatırlatır.

---

## BÖLÜM 1: BÜTÜN PROJEYE GENEL BAKIŞ

Sen e-ticaret sisteminin **en zor üç bölümünü** üstlendin:

### 1) `PaymentService` — Ödeme Servisi
Üçüncü parti bir ödeme sağlayıcısına (iyzico/Stripe benzeri) **mock'lanan** HTTP istekleri yapar:
- `charge(card, amount)` → kart bilgileri ve tutar ile ödeme alır
- `refund(transactionId)` → iade işlemi
- **Luhn algoritması** ile kart numarası doğrulama (gerçek finans dünyasının standart algoritması)
- **Retry mantığı** → geçici hatada otomatik tekrar dener (max retries kadar)
- **4xx vs 5xx ayrımı** → kart reddedildiyse retry YAPMAZ, ama bağlantı koparsa retry YAPAR

### 2) `ShippingService` — Kargo Servisi
Şehir bazlı kargo ücreti hesaplar. Yine **mock'lanan** bir rates API'sine istek atar:
- `calculateCost({ city, weightKg })` → kg başı ücret × ağırlık + (>10kg ise 25 TL surcharge)
- `trackOrder(trackingNumber)` → kargo durumu sorgulama

### 3) `OrderService` — Sipariş Orkestrasyonu
Tüm modülleri birleştiren **glue layer**:
1. Sepetteki her ürün için stok rezerve eder (Kerem'in `Inventory` sınıfı)
2. Kuponları uygular (Atakan'ın `DiscountEngine` sınıfı)
3. Kargo ücretini hesaplar (`ShippingService`)
4. Ödemeyi alır (`PaymentService`)
5. Rezervasyonları kalıcı satışa çevirir
6. **Herhangi bir adım başarısız olursa, rezerve edilen stokları geri serbest bırakır (rollback)**

### 4) `integration.test.js` — Uçtan Uca Entegrasyon Testi
Bu **showpiece**'in. Gerçek Cart + gerçek Inventory + gerçek DiscountEngine + gerçek OrderService kullanır, sadece axios HTTP çağrıları mock'lanır. Tüm sistemin uçtan uca doğru çalıştığını ispatlar.

---

## BÖLÜM 2: SENİN ANLATACAĞIN ŞOVLU JEST ÖZELLİKLERİ

### ÖZELLİK 1: `jest.mock` — En Güçlü Jest Silahı

```javascript
jest.mock('axios');  // ← BÜYÜLÜ SATIR
const axios = require('axios');
```

Bu iki satır, `axios` paketinin **tamamını sahte bir versiyonla değiştirir.** Bundan sonra `axios.post`, `axios.get` artık gerçek HTTP isteği yapmaz; biz onlara ne döneceklerini söyleriz:

```javascript
axios.post.mockResolvedValue({ data: { transactionId: 'TXN-001' } });
```

"Şimdi `axios.post` her çağrıldığında bu objeyi döndürsün." Böylece **gerçek ödeme sağlayıcısına istek atmadan ödeme akışını test edebiliyoruz.** Eğer mock'lamasaydık, her test çalıştırışta gerçekten bir karta para çekmemiz gerekirdi — saçma.

### ÖZELLİK 2: `mockResolvedValueOnce` Zinciri (Retry Test'i)

```javascript
axios.post
  .mockRejectedValueOnce(new Error('ECONNRESET'))      // 1. çağrı: hata
  .mockResolvedValueOnce({ data: { transactionId: 'TXN-RETRY' } });  // 2. çağrı: başarılı
```

İlk çağrıda hata fırlatır, ikinci çağrıda başarılı olur. Bu sayede **retry mantığının doğru çalıştığını** ispatlıyorsun. Bu, mock'lamanın "vay" dedirten kısmı.

### ÖZELLİK 3: `expect.objectContaining` ve Spy Doğrulama

```javascript
expect(axios.post).toHaveBeenCalledWith(
  expect.stringContaining('/charge'),
  expect.objectContaining({ cardLast4: '4242' }),
  expect.objectContaining({ timeout: 5000 })
);
```

Bu satır şunu doğrular: "axios.post çağrıldı, ilk argümanı '/charge' içeren bir URL, ikinci argümanı `cardLast4: '4242'` içeren bir obje, üçüncü argümanı `timeout: 5000` içeren bir obje olarak." Yani **sahte API'nin doğru parametrelerle çağrıldığını** ispatlıyorsun. Bu, gerçek dünyada en kritik şey — yanlış parametreyle çağrılan API yanlış sonuç döndürür.

### ÖZELLİK 4: `jest.fn()` Spy'lar

`OrderService` testlerinde tüm bağımlılıkları (`inventory`, `paymentService`, vs.) **sahte spy'larla** değiştirdin:

```javascript
inventory = {
  reserveStock: jest.fn(),
  releaseStock: jest.fn(),
  confirmReservation: jest.fn(),
};
```

`jest.fn()` "izlenebilir sahte fonksiyon" üretir. Sonra:
```javascript
expect(inventory.releaseStock).toHaveBeenCalledWith('P1', 1);
```
"Ödeme başarısız olduğunda releaseStock çağrılmış mı?" Bu **rollback davranışının** ispatı.

### ÖZELLİK 5: Integration Test — Şovun Doruğu

`integration.test.js` dosyan, Atakan'ın ve Kerem'in modüllerini **GERÇEK olarak** kullanır. Sadece axios mock'lanır. Yani:
- Gerçek Cart oluşturuluyor
- Gerçek ürünler ekleniyor
- Gerçek DiscountEngine ile kupon uygulanıyor
- Gerçek OrderService akışı çalışıyor
- Sonunda **stokların doğru miktarda azaldığını** doğruluyorsun

Bu test geçerse, **3 modül birbiriyle uyumlu çalışıyor demektir.** Hocayı bununla vuracaksın.

---

## BÖLÜM 3: SUNUM AKIŞINDA SENİN ROLÜN

Sen sunumun **omurgasısın.** Şu üç yeri sen kovalayacaksın:

### A) AÇILIŞ (0–10 dk)
- Yazılım testi neden gerekli? Neden Jest?
- Jest'in temel kavramları (`test`, `expect`, matcher'lar)
- `npm install jest` ile başlayan kurulum
- Canlı yazıp tek bir testin nasıl yazıldığını göstermek (1-2 dk)

### B) KENDİ MODÜLÜN DEMOSU (~5 dk)
- `npm run test:payment` çalıştır
- Kart doğrulama (Luhn), retry mantığı, mock'lanmış API çağrıları
- **"Kasten Kır" şovu:** `PaymentService.js` içindeki `for (let attempt = 0; attempt <= this.retries; attempt++)` satırını `for (let attempt = 0; attempt < 1; attempt++)` yap → retry testi kırılır → düzelt → testler yeşile döner
- `npm run test:integration` çalıştır → tüm sistemin birlikte çalıştığını göster

### C) KAPANIŞ (~2 dk)
- `npm run test:coverage` çalıştır → coverage tablosunu göster (`%97`)
- HTML UI'yı aç (`npm run ui`) → "Bu sayfa testlerle korunmuş aynı kodu kullanıyor" de
- Q&A — soruları sen savuştur, Kerem ve Atakan'a refleksle yönlendir gerekirse

---

## BÖLÜM 4: SORU GELİRSE — KISA SAVUNMA KILAVUZU

Hoca sınıftan veya kendisinden gelebilecek olası sorular:

**S: "Mock'la testin gerçek değeri ne? Sahte sonuç döndürüyorsunuz, ne ispatlamış oluyorsunuz?"**
C: Mock, **yan etkilerini izole etmek için** kullanılır. Biz iş mantığını test ediyoruz — örneğin "iade akışı doğru parametrelerle gateway'i çağırıyor mu?" sorusu önemli; gerçek paranın çekilip çekilmemesi konumuz değil. Gerçek gateway entegrasyonu için ayrıca **E2E testler** ya da **staging environment testleri** yapılır. Bu Jest'in görevi değil — burada amaç **birim ve entegrasyon seviyesinde** doğruluk.

**S: "Snapshot testleri neden yararlı?"**
C: Karmaşık çıktıların **regression testi** için ideal. Manuel olarak tüm alanları tek tek `expect` ile yazmak yerine, çıktının tamamını fotoğrafla — bir alan bile değişse anında yakalar. Ama snapshot'ların "kayıt cihazı" olduğunu unutmamak gerek — kötü snapshot kötü davranışı da sabitler. Bu yüzden snapshot'ları **incelemeden onaylamamak** gerekir.

**S: "Coverage %100 olmalı mı?"**
C: Hayır, **%100 coverage = %100 doğruluk değildir.** Önemli olan kritik yolların ve hata durumlarının test edilmesi. Biz %97'ye ulaştık; geriye kalanlar genelde teorik dal durumları — bilinçli bir seçim.

**S: "Neden axios kullandınız, fetch yetmez miydi?"**
C: axios endüstri standardı, interceptor desteği, daha temiz API, retry/timeout konfigürasyonu kolay. Ayrıca Node.js + browser'da aynı API. Mock'lama açısından `jest.mock('axios')` tek satırlık.

**S: "Bu testler sürekli entegrasyona (CI) entegre edilebilir mi?"**
C: Evet. `npm test` komutu non-zero exit code döndürür eğer test başarısızsa. GitHub Actions, GitLab CI, Jenkins gibi sistemlerde her commit'te otomatik çalışır.

**S: "Jest yerine başka ne kullanılabilirdi?"**
C: Vitest (Vite ekosistemine yakın, daha hızlı), Mocha + Chai (daha modüler, daha eski), Jasmine (Jest'in atası). Jest'in avantajı **all-in-one** olması — assertion + mocking + snapshot + coverage tek pakette.

---

## BÖLÜM 5: KENDİ KENDİNE SAVUNMA KONTROLÜ

Şu 7 soruya 1 cümlelik cevap üretebilmeli olmalısın:

1. **`jest.mock('axios')` ne yapar?** → axios paketinin tamamını sahte bir versiyonla değiştirir.
2. **`mockResolvedValue` vs `mockResolvedValueOnce` farkı?** → İlki her çağrıda aynı değeri döndürür, ikincisi sadece bir sonraki çağrıyı tutar.
3. **Neden retry mantığı yazdın?** → Geçici ağ hataları gerçek dünyada normaldir, kullanıcıyı hemen kırmızı ekrana atmak yerine 1-2 deneme yapmak UX standardıdır.
4. **Integration test ile unit test farkı nedir?** → Unit test bir sınıfı izole eder; integration test birden çok sınıfın birlikte doğru çalıştığını gösterir.
5. **Rollback ne demek bu projede?** → Ödeme başarısız olursa rezerve edilen stoklar serbest bırakılır; sistem tutarlı kalır.
6. **`jest.fn()` ne işe yarar?** → Çağrı parametrelerini ve sayısını kaydeden sahte bir fonksiyon üretir.
7. **`expect.objectContaining` ne işe yarar?** → Obje karşılaştırmalarında "bu alanları içersin yeter, fazlasına bakma" demek için.

---

## BÖLÜM 6: SUNUMDAN ÖNCE SON KONTROL

- [ ] Bu yazıyı okudum
- [ ] `02-SCRIPT-KEREM.md`, `04-SCRIPT-ATAKAN.md`, `06-SCRIPT-FURKAN.md` dosyalarını incelendim
- [ ] `npm test` çalıştırdım, 100 test geçiyor
- [ ] `npm run test:coverage` çalıştırdım, %97'yi gördüm
- [ ] `npm run ui` çalıştırdım, sayfa açıldı
- [ ] "Kasten Kır" oyununu deneme yapıp prova ettim
- [ ] Kerem ve Atakan kendi script'lerini ezberlemiş

İyi sunumlar! 🚀
