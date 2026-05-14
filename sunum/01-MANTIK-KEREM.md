# 🎓 KEREM — Önce Bunu Oku, Sonra Sun

> **Hedef:** Okumayı bitirdiğinde Jest'in ne olduğunu, sepet modülünün ne yaptığını ve testlerinde tam olarak ne kanıtladığını anlamış olacaksın.

---

## BÖLÜM 1: JEST NEDİR? (En basit anlatımla)

**Test ne demek?** Bir programcı kod yazar. Kodun doğru çalıştığını nasıl ispatlar? Elle deneyebilir ama her seferinde elle denemek yorucu ve hata yapma riski yüksek. Bunun yerine **otomatik testler** yazar — yani "kod şöyleyse, çıktı şu olmalı" diyen küçük kontrol programları.

**Jest, JavaScript için bu küçük kontrol programlarını yazıp çalıştırmamızı sağlayan bir araçtır.** Meta (eski Facebook) tarafından geliştirildi. Bugün React'in resmi test aracı.

### Bir Jest testi nasıl görünür?

```javascript
test('2 + 2 dörttür', () => {
  expect(2 + 2).toBe(4);  // "2+2'nin 4 olmasını bekliyorum"
});
```

Bu kadar. Üç şey var:
1. **`test(...)`** → bir test başlığı veriyoruz (Türkçe ya da İngilizce, fark etmez)
2. **`expect(...)`** → "şunu bekliyorum" diyoruz
3. **`.toBe(...)`** → "şuna eşit olmalı" diyoruz. Buna **matcher** denir. (`toBe`, `toEqual`, `toHaveLength`, `toThrow` gibi farklı matcher'lar var.)

### `npm test` çalıştırınca ne olur?

Jest, projedeki tüm `.test.js` uzantılı dosyaları bulur ve içlerindeki testleri sırayla çalıştırır. Geçenleri yeşil ✓ ile, kalanları kırmızı ✗ ile gösterir. Bir test kırmızıysa, kodda bir yerlerde sorun var demektir.

---

## BÖLÜM 2: SENİN MODÜLÜN — Cart & Inventory

### Ne işe yarar?

Bir e-ticaret sitesinde **sepet** ve **stok yönetimi**. Sen iki sınıf hazırladın:

#### 1) `Cart` sınıfı (`src/cart/Cart.js`)
Kullanıcının alışveriş sepetini temsil eder. Yapabildikleri:
- Ürün ekle (`addItem`)
- Ürün çıkar (`removeItem`)
- Ürünün adetini değiştir (`updateQuantity`)
- Sepeti tamamen boşalt (`clear`)
- Toplam tutarı hesapla (`getSubtotal`)
- Toplam ürün sayısını ver (`getItemCount`)

**Akıllı kısımlar:**
- Aynı ürünü tekrar eklersen ayrı bir satır oluşturmaz, mevcut satırın adetini artırır.
- Adet 0 yaparsan ürün sepetten otomatik çıkar.
- Geçersiz veriler (negatif sayı, ondalıklı sayı, string) gönderilirse **hata fırlatır** — sessizce kabul etmez.

#### 2) `Inventory` sınıfı (`src/cart/Inventory.js`)
Deponun stok takibini yapar. İki tür rakam tutar:
- **`stock`** → depoda kaç adet var
- **`reserved`** → kaç adedi şu anda biri sepetine atmış (henüz ödeme yapmamış)

Yapabildikleri:
- `checkStock` → mevcutta kaç tane var? (stock − reserved)
- `reserveStock` → sepete atılınca rezerve et
- `releaseStock` → kullanıcı vazgeçerse rezervasyonu geri al
- `restock` → depoya yeni mal geldi
- `confirmReservation` → ödeme tamam, rezerveyi gerçek satışa çevir

Bu mantık sayesinde **iki kullanıcı aynı son ürünü almak için yarışırsa**, ikinciye "stok yok" hatası verilir — gerçek e-ticaret siteleri böyle çalışır.

---

## BÖLÜM 3: TEST DOSYALARINDA NE YAPIYORSUN?

İki test dosyan var: `Cart.test.js` ve `Inventory.test.js`. Toplam **~40 test**.

### Sunumda anlatacağın temel kavramlar:

#### 1) `describe` ve `test` ile yapılandırma
```javascript
describe('Cart', () => {           // "Cart sınıfını test ediyoruz"
  describe('addItem', () => {      // alt-grup: addItem fonksiyonu
    test('should add a single product to the cart', () => { ... });
    test('should increase quantity when same product is added twice', () => { ... });
  });
});
```
`describe`, testleri **gruplar**. `test` (veya `it`), tek bir kontrol cümlesidir.

#### 2) `beforeEach` — Her testten önce sıfırlama
```javascript
beforeEach(() => {
  cart = new Cart();  // Her testte yeni, boş bir sepet
});
```
**Neden önemli?** Bir test sepete bir şey eklerse, ikinci test o sepeti boş zannedip yanılmasın diye. Her test **bağımsız** olmalı.

#### 3) Matcher'lar
- `toBe(4)` → birebir eşit (sayılar, stringler için)
- `toEqual({ a: 1 })` → derin eşitlik (objeler için)
- `toHaveLength(2)` → dizinin uzunluğu 2 olsun
- `toThrow('mesaj')` → fonksiyon hata fırlatsın

#### 4) `test.each` — Aynı testi farklı verilerle çalıştırma
```javascript
test.each([
  [0, 'zero quantity'],
  [-1, 'negative quantity'],
  [1.5, 'fractional quantity'],
])('should throw when adding with %s (%s)', (badQuantity) => {
  expect(() => cart.addItem(product, badQuantity)).toThrow();
});
```
**Burada bir test 5 farklı veriyle çalışır.** 5 ayrı test yazmak yerine tablo halinde yazıyoruz. Sunumda bunu **mutlaka vurgula**: "Kod tekrarı yazmadan 5 farklı senaryoyu test ediyorum."

#### 5) `toThrow` — Hata testi
```javascript
expect(() => cart.removeItem('GHOST')).toThrow('Product GHOST not in cart');
```
"Bu kodu çalıştırırsam, **şu hatayı fırlatmasını bekliyorum**." Doğru hataları doğru zamanda fırlatmak, sağlam yazılımın temelidir.

---

## BÖLÜM 4: SUNUMDA NEDEN KEREK ANLATIYORSUN?

**Senin modülün, Jest'in TEMEL özelliklerini gösteriyor.** Atakan ve Furkan'ın modülleri daha ileri (mock, snapshot) ama önce temel anlaşılmadan ileri kavramlar havada kalır. **Sen sunumun temelini atıyorsun.**

Hocaya verdiğin mesaj şu olmalı:
> *"Jest ile bir sınıfın tüm davranışlarını — mutlu yol, hata durumları, kenar durumları — sistematik olarak doğrulayabiliriz. Aynı testi farklı verilerle çalıştırabilir, her testten önce ortamı sıfırlayabiliriz."*

---

## BÖLÜM 5: KENDİ KOD ANLAMINI KENDİ KELİMELERİNLE ÖZETLE

Sunumdan ÖNCE şunu kendi cümlelerinle yazmayı dene (kâğıda ya da kafanda):

> "Ben e-ticaret sisteminin sepet ve stok modülünü hazırladım. Sepet sınıfı ürün ekleme, çıkarma, miktar güncelleme, toplam hesaplama yapabilir. Stok sınıfı ise depodaki gerçek miktarı ve rezerve edilmiş miktarı ayrı tutar; böylece aynı ürünü iki kişi aynı anda satın almaya çalışırsa çakışma yaşanmaz.
>
> Bu modüller için 40'a yakın Jest testi yazdım. `describe` ve `test` ile testleri gruplandırdım, `beforeEach` ile her testten önce sepeti sıfırladım, `test.each` ile birçok kenar durumunu tek bir tablo testinde topladım, `toThrow` ile hatalı verilerin doğru hataları fırlattığını doğruladım."

Bu paragrafı sunumda söylersen — gerisi sadece `npm test` çalıştırıp ekranı göstermek.

---

## BÖLÜM 6: HAZIR OLDUĞUNU NASIL ANLARSIN?

Şu 5 soruya cevap verebiliyorsan hazırsın:

1. **Jest nedir?** → JavaScript için otomatik test çalıştıran bir araç.
2. **`expect` ve `toBe` ne işe yarar?** → "Şunun şuna eşit olmasını bekliyorum" diyen yapı.
3. **`beforeEach` neden gerekli?** → Her testin temiz bir ortamla başlaması için.
4. **`test.each` ne avantaj sağlar?** → Aynı testi farklı verilerle çalıştırıp kod tekrarını azaltır.
5. **Senin modülün ne yapar?** → Sepet (Cart) ve stok (Inventory) yönetimi; 40 test ile doğrulanıyor.

Bu yazıyı 2 kez oku, sonra `02-SCRIPT-KEREM.md` ile sunum metnini ezberlemeye başla. 💪
