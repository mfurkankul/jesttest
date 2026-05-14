# 🎤 KEREM — SUNUM SCRİPTİ (4-5 dk)

> **NOT:** Bu yazı **saniye saniye ne diyeceğini** ve **ne yapacağını** içerir.
> Köşeli parantezler `[ ]` aksiyondur. Kalın yazılar konuşma metnidir.
> 2-3 kez prova et, doğal hissedene kadar.

---

## 🟢 BAŞLAMADAN ÖNCE HAZIRLIK (sunum başlamadan önce)

1. VS Code açık olsun, `src/cart/Cart.js` ve `src/cart/Cart.test.js` ayrı sekmelerde
2. Terminal açık, proje klasöründe (`JEST (Java Script Framework) Ödevi`)
3. Yazı tipi büyütülmüş olsun (Ctrl + `+`)

---

## 🎬 SUNUM BAŞLIYOR — FURKAN SENİ ÇAĞIRINCA

**[Ekranı sen aldın, terminal açık]**

### [00:00 — 00:15] AÇILIŞ

> *"Teşekkürler Furkan. Merhaba, ben Kerem Özalay. Şimdiye kadar Furkan, Jest'in ne olduğunu ve nasıl çalıştığını anlattı. Ben **size canlı bir örnek üzerinden temel Jest özelliklerini** göstereceğim."*

### [00:15 — 00:30] MODÜLÜN TANITIMI

> *"Ben e-ticaret sistemimizin **sepet ve stok modülünü** yazdım. İki sınıf var: birincisi `Cart` — yani alışveriş sepeti. İkincisi `Inventory` — yani depo stok takibi. Bu iki sınıfa toplam **40'a yakın test** yazdım."*

**[`src/cart/Cart.js` dosyasını aç]**

> *"Bu Cart sınıfının kendisi. Ürün ekleme, çıkarma, miktar güncelleme, toplam hesaplama gibi fonksiyonları var. Şimdi gelin asıl konuya — bu kodun **doğru çalıştığını nasıl ispatlıyoruz?**"*

### [00:30 — 01:00] TEST DOSYASINA GEÇİŞ

**[`src/cart/Cart.test.js` dosyasını aç, en üste git]**

> *"Karşınızda test dosyası. Üç önemli kavramı tanıtacağım:"*

**[Satır 3-5'i göster — `describe('Cart', ...)` bloğu]**

> *"Birincisi `describe`. Testleri **gruplamak** için kullanılır. Burada 'Cart sınıfını test ediyorum' diyorum. İçinde de alt gruplar var: `addItem`, `removeItem`, `totals` gibi. Bu, raporu okurken testleri konularına göre takip etmemizi sağlıyor."*

**[`beforeEach` satırını göster]**

```javascript
beforeEach(() => {
  cart = new Cart();
});
```

> *"İkincisi `beforeEach`. Her testten önce çalışır. Burada her testte sepeti sıfırlıyorum. Çünkü testler **birbirinden bağımsız** olmalı — birinde sepete eklediğim ürün, diğerini bozmamalı."*

**[İlk birkaç testi göster, mesela `should start empty`]**

> *"Üçüncüsü `expect` ve **matcher**'lar. Burada `cart.isEmpty()` çağrıldığında **true dönmesini bekliyorum** diyorum. `toBe` sayısal veya boolean eşitlik için kullanılır. Başka matcher'lar da var: `toEqual` objeler için, `toHaveLength` diziler için, `toThrow` hata bekleyenler için."*

### [01:00 — 02:00] CANLI ÇALIŞTIRMA

> *"Şimdi bu testleri çalıştırıyorum."*

**[Terminale geç, yaz:]**
```bash
npm run test:cart
```

**[Test çıktısı yeşil ✓'larla aksın, ekrana göster]**

> *"Gördüğünüz gibi 40'tan fazla test, hepsi yeşil. Her satır bir test. Şuna dikkatinizi çekmek istiyorum — bu **uzun listeye** bakın."*

**[`should throw when adding with X` satırlarını göster — test.each'in çıktısı]**

> *"Bu 5 satır aslında **tek bir test** ama 5 farklı veriyle çalışıyor. Buna **`test.each`** denir. Şimdi koduna bakalım."*

### [02:00 — 02:45] `test.each` VURGULAMASI

**[`Cart.test.js` dosyasında `test.each` bloğuna geri dön — yaklaşık satır 60]**

```javascript
test.each([
  [0,    'zero quantity'],
  [-1,   'negative quantity'],
  [1.5,  'fractional quantity'],
  ['2',  'string quantity'],
  [null, 'null quantity'],
])('should throw when adding with %s (%s)', (badQuantity) => {
  expect(() => cart.addItem(laptop, badQuantity)).toThrow(
    /Quantity must be a positive integer/
  );
});
```

> *"İşte bu bloğa bakın. 5 farklı kötü girdi: sıfır, negatif, ondalık, string, null. Hepsi için aynı kontrolü yapıyorum — 'pozitif tamsayı değilse hata fırlatsın'. Eski usul her biri için ayrı test yazsam **5 kez kod tekrarı** olurdu. `test.each` ile **tek tabloda** topladım."*

> *"Bu çok önemli çünkü gerçek hayatta bir fonksiyona 50 farklı girdi gönderebilirsiniz. Hepsi için ayrı test yazmak yerine tablo halinde toplamak hem **temiz kod** hem de **kapsamlı test** demek."*

### [02:45 — 03:30] HATA TESTİ

**[`should throw when product is missing` testini göster]**

```javascript
test('should throw when product is missing', () => {
  expect(() => cart.addItem(null, 1)).toThrow('Product is required');
});
```

> *"Bir de hata testi. `toThrow`, fonksiyonun **belirli bir hata mesajıyla patlamasını** bekler. Yani sadece 'mutlu yol'u test etmiyoruz — kullanıcı yanlış veri gönderdiğinde sistemin **doğru hatayı** verdiğini de doğruluyoruz. Bu, sağlam yazılımın temeli."*

### [03:30 — 04:00] KAPANIŞ

**[Terminale geç, çıktıyı son kez aşağı kaydır]**

> *"Özetle: Jest'le bir sınıfın tüm davranışlarını sistematik olarak test edebiliyoruz. `describe` ile gruplandırdım, `beforeEach` ile temiz başlangıç sağladım, `test.each` ile kod tekrarı yapmadan birçok senaryoyu kapsadım, `toThrow` ile hata durumlarını doğruladım."*

> *"Şimdi sözü Atakan'a bırakıyorum. O size daha **görsel olarak çarpıcı** iki özelliği gösterecek: `test.each` tabloları ve **snapshot testing**."*

**[Atakan ekranı devralır]**

---

## ⚠️ EĞER SORU GELİRSE

**S: "Bu test isimleri neden Türkçe değil de İngilizce?"**
C: *"Yazılım dünyasında kod ve test isimleri standart olarak İngilizce yazılır. Hatta `should...` kalıbı Jest topluluğunun yaygın yazım stilidir. Bu, dünyada herhangi bir geliştiricinin kodu okuyabilmesini sağlar."*

**S: "Tüm bunları gerçekten sen mi yazdın?"**
C: *"Grupça oturup tartıştık, sepet modülünün sorumluluğu bende. Furkan yapı kararlarında, Atakan ile birlikte test yazma yöntemlerinde fikir alışverişi yaptık."*

**S: "`test.each` ve normal `test` arasındaki performans farkı var mı?"**
C: *"Jest tarafında her satır aslında ayrı bir test olarak çalışıyor, hızda fark yok. Asıl fayda **okunabilirlik** ve **kod tekrarı önleme.**"*

**S: "Bilmiyorum, soru zor"** (en güvenli)
C: *"Bu konunun daha detayını Furkan açıklayabilir."* [Furkan'a bak]

---

## 🟢 SUNUM ÖNCESİ 5 KEZ TEKRARLAYACAĞIN CÜMLELER

Bunları ezberle, gerisi göze gelsin:

1. *"Ben e-ticaret sisteminin sepet ve stok modülünü yazdım."*
2. *"`describe` testleri gruplamak için, `beforeEach` her testten önce temizlik için, `test.each` aynı testi farklı verilerle çalıştırmak için."*
3. *"`toThrow` ile hata durumlarını da test ediyorum, sadece mutlu yolu değil."*
4. *"5 farklı kötü girdiyi tek tabloda topladım, kod tekrarı yapmadan kapsamlı test."*
5. *"Şimdi sözü Atakan'a bırakıyorum."*

Bunlar aklındaysa, **sunumu rahat yaparsın.** 💪
