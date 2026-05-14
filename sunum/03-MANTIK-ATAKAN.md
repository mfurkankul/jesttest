# 🎓 ATAKAN — Önce Bunu Oku, Sonra Sun

> **Hedef:** Kendi modülünü ve Jest'in en görsel iki özelliğini (test.each tabloları + snapshot) anlat. Senin bölümün **sunumun görsel olarak en şovlu kısmı.**

---

## BÖLÜM 1: JEST'TE BAZI TEMEL KAVRAMLAR (kısa hatırlatma)

Eğer önce Kerem'in `01-MANTIK-KEREM.md` dosyasını okuduysan, temelleri biliyorsun:
- `test(...)` → bir test yazıyoruz
- `expect(x).toBe(y)` → "x'in y'ye eşit olmasını bekliyorum"
- `describe(...)` → testleri gruplayan kapsayıcı
- `beforeEach(...)` → her testten önce çalışacak hazırlık kodu

Okumadıysan: Yukarıdaki 4 kavram aklında olsun, bu kadar yeter. Senin asıl odaklanacağın şey **iki güçlü Jest özelliği**:

---

## BÖLÜM 2: SENİN ŞOVLU İKİ ÖZELLİĞİN

### ÖZELLİK 1: `test.each` — Tek testte tablo halinde 10+ senaryo

Diyelim ki kupon motorunu test edeceksin:
- 100 TL'lik sepete %10 indirim → 10 TL düşmeli
- 250 TL'lik sepete %20 indirim → 50 TL düşmeli
- 500 TL'lik sepete %15 indirim ama minimum 300 TL gerekiyor → uygulanmalı, 75 TL
- 200 TL'lik sepete %15 indirim ama minimum 300 TL → **uygulanmamalı**, 0 TL
- ... ve böyle 10+ senaryo

Eski usul her senaryo için **ayrı bir test** yazmak gerekirdi. Jest'in `test.each` özelliğiyle, **bunları bir tabloya yazıp tek testle hepsini koşturuyoruz:**

```javascript
test.each`
  subtotal | percent | minBasket | expectedDiscount | scenario
  ${100}   | ${10}   | ${0}      | ${10}            | ${'10% off, no minimum'}
  ${250}   | ${20}   | ${0}      | ${50}            | ${'20% off, no minimum'}
  ${500}   | ${15}   | ${300}    | ${75}            | ${'15% off, minimum reached'}
  ${200}   | ${15}   | ${300}    | ${0}             | ${'15% off, minimum NOT reached'}
`('subtotal=$subtotal, $percent% (min $minBasket) → $expectedDiscount', ({ ... }) => {
  // tek test fonksiyonu
});
```

Çalıştırınca Jest çıktısında **her satır ayrı bir test** olarak gözükür. Sunumda bunu gösterdiğinde sınıf etkilenir çünkü **tek dosyada onlarca testin sıralı yeşilleşmesi görsel olarak çarpıcıdır.**

---

### ÖZELLİK 2: Snapshot Testing — "Çıktım değişti mi?" testi

Senin kupon motorun, sonunda şöyle bir **fatura objesi** üretiyor:
```javascript
{
  subtotal: 1200,
  totalDiscount: 170,
  finalTotal: 1030,
  freeShipping: false,
  appliedCoupons: ['TECH15', 'SAVE20'],
  breakdown: [...]
}
```

**Snapshot testi şunu yapar:**
1. İlk çalıştırmada bu objeyi **fotoğraf gibi diske kaydeder** (`__snapshots__/` klasörüne).
2. Sonraki her test çalıştırmasında, üretilen obje ile diskteki "fotoğraf" karşılaştırılır.
3. **Bir şey değiştiyse test kırmızıya döner.**

**Bu neden değerli?** Düşün ki kod yazarken yanlışlıkla `finalTotal` hesabını bozdun. Senin bir testin sadece `discount`'a bakıyordu, o doğruydu. Ama snapshot tüm objeyi karşılaştırdığı için **`finalTotal` değiştiğinde anında yakalar.** Gözden kaçma riski sıfır.

```javascript
test('should produce a stable invoice for a known scenario', () => {
  const invoice = engine.applyCoupons(cart, [techDiscount, flat]);
  expect(invoice).toMatchSnapshot();  // ← BÜYÜLÜ SATIR
});
```

İlk çalıştırmada Jest "snapshot written" der ve `__snapshots__/DiscountEngine.test.js.snap` dosyası oluşturur. Sonraki çalıştırmalarda otomatik karşılaştırır.

---

## BÖLÜM 3: SENİN MODÜLÜN — Discount Engine

### Ne işe yarar?

E-ticaret sitelerinin **kupon ve indirim motoru.** 5 farklı kupon türünü destekler:

| Tür | Ne yapar? | Örnek |
|---|---|---|
| `PERCENTAGE` | Sepetin tamamına yüzde indirim | %10 indirim |
| `FIXED_AMOUNT` | Sabit TL düşer | 50 TL indirim |
| `CATEGORY_PERCENTAGE` | Sadece belirli kategoriye yüzde indirim | Elektronik ürünlere %15 |
| `BUY_X_GET_Y` | "X al, Y bedava" | 2 al 1 bedava |
| `FREE_SHIPPING` | Kargo ücretini sıfırlar | Ücretsiz kargo |

### Kuponun akıllı özellikleri

- **Minimum sepet:** "Sadece 300 TL üzeri" kuralı. Sepet altındaysa kupon uygulanmaz.
- **Son kullanma tarihi:** Süresi geçmiş kuponlar otomatik geçersiz olur.
- **Birleştirilebilirlik:** Bazı kuponlar başka kuponlarla üst üste binebilir (`combinable: true`). Bazıları (örn. Black Friday %40) **tek başına uygulanır** — onunla başka kupon yoksun.

### `DiscountEngine.applyCoupons(cart, coupons)` ne döner?

Bir **fatura objesi**:
```
subtotal: 1200       ← indirim öncesi
totalDiscount: 170   ← uygulanan toplam indirim
finalTotal: 1030     ← ödenecek tutar
freeShipping: false
appliedCoupons: ['TECH15', 'SAVE20']
breakdown: [...]     ← her kupon ayrı ayrı ne kadar düştü
```

---

## BÖLÜM 4: TEST DOSYANDA NE YAPTIN?

`src/discount/DiscountEngine.test.js` dosyasında **~22 test** var. Şu konular işleniyor:

1. **`PERCENTAGE` kuponlar** → `test.each` tablosu ile 6 farklı senaryo (yüzde, minimum sepet, yuvarlama)
2. **`FIXED_AMOUNT` kuponlar** → Sabit TL düşme, indirimin sepet tutarını geçememesi
3. **`CATEGORY_PERCENTAGE` kuponlar** → Sadece eşleşen kategoriye uygulanma
4. **`BUY_X_GET_Y`** → Döngü hesabı (6 ürün varsa, 2 tanesi bedava)
5. **Süresi geçmiş kuponlar** → Otomatik reddedilme
6. **`applyCoupons` orkestrasyonu** → Birleştirilebilir kuponları üst üste yığma, birleştirilemez olanın diğerlerini iptal etmesi
7. **Negatif final total önleme** → İndirim sepet tutarını geçtiğinde 0'da durması
8. **Duplicate kupon kodu hatası**
9. **Snapshot testleri** → Tüm fatura objesinin sabit kalmasının kontrolü

---

## BÖLÜM 5: SUNUMDA NEDEN SEN ANLATIYORSUN?

İki sebep:

**1. Görsel olarak en çarpıcı bölüm sende.**
`test.each` çalıştığında ekranda 6 ayrı test satırı peş peşe yeşil ✓ ile akar. Snapshot dosyası açıldığında objenin diske kaydedilmiş hali görünür. Hocalar bunu sever çünkü "kod yazmadan otomatik karşılaştırma" konseptini somut görür.

**2. İş mantığı en zengin yer sende.**
Kuponlar, minimum sepet, süre kontrolü, birleştirme kuralları... Gerçek hayat senaryolarına en yakın bölüm. "Bu çocuklar kafalarını çalıştırmış" izlenimi veren kısım.

Hocaya verdiğin mesaj şu olmalı:
> *"Jest sadece basit kontroller yapmaz — yüzlerce senaryoyu tablo halinde işlemenize, karmaşık çıktıları otomatik karşılaştırmanıza, regression'ları yakalamanıza olanak tanır."*

---

## BÖLÜM 6: KENDİ KELİMELERİNLE ÖZET

Sunumdan ÖNCE bunu kafanda netleştir:

> "Ben e-ticaret sisteminin kupon/indirim motorunu hazırladım. 5 farklı kupon türünü destekliyor: yüzde, sabit tutar, kategori bazlı, X-al-Y-bedava, ve ücretsiz kargo. Kuponun minimum sepet, son kullanma tarihi ve diğer kuponlarla birleşip birleşmeme kuralları var.
>
> Bu modül için iki şovlu Jest özelliği kullandım. Birincisi `test.each` — onlarca farklı senaryoyu bir tabloda toplayıp tek testle hepsini koşturmamızı sağlar. İkincisi snapshot testing — üretilen fatura objesini fotoğraf gibi kaydeder, sonraki çalıştırmalarda otomatik karşılaştırarak çıktının değişip değişmediğini yakalar."

Bu paragrafı sunumda söylersen, gerisi `npm test` koşturmak ve ekranı göstermek.

---

## BÖLÜM 7: HAZIR OLDUĞUNU NASIL ANLARSIN?

Şu 5 soruya cevap verebiliyorsan hazırsın:

1. **`test.each` ne yapar?** → Aynı testi farklı verilerle bir tablodan otomatik çalıştırır.
2. **Snapshot testing ne yapar?** → Üretilen çıktıyı diske kaydeder, sonraki çalıştırmalarda otomatik karşılaştırır.
3. **Senin modülün ne yapar?** → 5 farklı kupon türünü uygular, fatura objesi üretir.
4. **Snapshot ne zaman bozulur?** → Üretilen obje, daha önce kaydedilen objeyle eşleşmezse.
5. **Birleştirilemez kupon ne demek?** → `combinable: false` olan kupon, sepete eklenirse diğer tüm kuponlar iptal olur.

Sonra `04-SCRIPT-ATAKAN.md` dosyasında ne söyleyeceğini ezberleyebilirsin. 🚀
