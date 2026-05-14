# 🎤 ATAKAN — SUNUM SCRİPTİ (4-5 dk)

> **NOT:** Bu yazı **saniye saniye ne diyeceğini** ve **ne yapacağını** içerir.
> Köşeli parantezler `[ ]` aksiyondur. Kalın yazılar konuşma metnidir.
> Sen sunumun **görsel olarak en şovlu** bölümünü yapacaksın — heyecan ve enerji önemli.

---

## 🟢 BAŞLAMADAN ÖNCE HAZIRLIK

1. VS Code açık olsun, şu dosyalar ayrı sekmelerde:
   - `src/discount/DiscountEngine.test.js`
   - `src/discount/__snapshots__/DiscountEngine.test.js.snap` (test ilk çalıştıktan sonra oluşur)
2. Terminal hazır, proje klasöründe
3. Font büyük olsun

---

## 🎬 SUNUM BAŞLIYOR — KEREM SENİ ÇAĞIRINCA

### [00:00 — 00:20] AÇILIŞ

> *"Teşekkürler Kerem. Merhaba, ben Atakan Ergitürk. Kerem size Jest'in temel kavramlarını ve `test.each`'in basit kullanımını gösterdi. Ben size **Jest'in iki en güçlü görsel özelliğini** göstereceğim: **gelişmiş `test.each` tabloları** ve **snapshot testing**."*

### [00:20 — 00:45] MODÜLÜN TANITIMI

> *"Ben bizim e-ticaret sistemimizin **kupon ve indirim motorunu** yazdım. Beş farklı kupon türü destekliyor: yüzde indirim, sabit tutar, kategori bazlı, X-al-Y-bedava, ve ücretsiz kargo. Bu kuponların **birleşip birleşmemesi**, **minimum sepet** kuralı, **son kullanma tarihi** kontrolleri var."*

### [00:45 — 01:45] `test.each` TABLO ŞOVUNUN BAŞLANGICI

**[`src/discount/DiscountEngine.test.js` dosyasını aç, `test.each\`...\`` bloğuna git — yaklaşık satır 20]**

> *"Şuna bakın. Bu, Jest'in **template literal table** yazım stili. Excel tablosu gibi görünüyor:"*

```javascript
test.each`
  subtotal | percent | minBasket | expectedDiscount | scenario
  ${100}   | ${10}   | ${0}      | ${10}            | ${'10% off, no minimum'}
  ${250}   | ${20}   | ${0}      | ${50}            | ${'20% off, no minimum'}
  ${500}   | ${15}   | ${300}    | ${75}            | ${'15% off, minimum reached'}
  ${200}   | ${15}   | ${300}    | ${0}             | ${'15% off, minimum NOT reached'}
  ${1000}  | ${50}   | ${0}      | ${500}           | ${'50% off (half price)'}
  ${99.99} | ${10}   | ${0}      | ${10}            | ${'rounding edge case'}
`('subtotal=$subtotal with $percent% (min $minBasket) → discount $expectedDiscount', (params) => {
  // ... tek test fonksiyonu
});
```

> *"İlk satır kolon başlıkları. Sonraki her satır bir test senaryosu. Burada 6 farklı durum var: %10 indirim, %20 indirim, minimum sepet kontrolüyle uygulanan, **minimum sepete ulaşmayan ve uygulanmayan**, yarı fiyat, yuvarlama kenar durumu."*

> *"Şimdi çalıştırınca ne olduğunu görelim..."*

**[Terminale geç, yaz:]**
```bash
npm run test:discount
```

**[Çıktıda 6 ardışık yeşil ✓ aksın. Hepsini göster.]**

> *"İşte bakın! 6 ayrı test, hepsi yeşil. Eski usul **6 ayrı test fonksiyonu** yazmam gerekirdi. Burada tablodan otomatik üretildi. Yeni bir senaryo eklemek istiyorum — tabloya bir satır ekliyorum, otomatik test ediliyor."*

### [01:45 — 02:45] SNAPSHOT TESTİNG — BÜYÜLÜ KISIM

**[Aynı test dosyasında snapshot testine git — yaklaşık satır 200]**

> *"Şimdi en sevdiğim Jest özelliği: **snapshot testing**. Bu, Jest'in size en çok zaman kazandıracağı özelliklerden biri."*

```javascript
test('should produce a stable invoice for a known scenario', () => {
  const invoice = engine.applyCoupons(cart, [techDiscount, flat]);
  expect(invoice).toMatchSnapshot();   // ← BUR
});
```

> *"Şu `toMatchSnapshot()` satırına bakın. Bu satır şunu yapıyor:"*

> *"**İlk çalıştırmada,** üretilen fatura objesinin bir **fotoğrafını** çekip diske kaydeder. Şimdi size kaydedilen fotoğrafı göstereyim:"*

**[`src/discount/__snapshots__/DiscountEngine.test.js.snap` dosyasını aç]**

```
exports[`DiscountEngine invoice snapshot should produce a stable invoice for a known scenario 1`] = `
{
  "appliedCoupons": ["TECH15", "SAVE20"],
  "breakdown": [...],
  "finalTotal": 1130,
  "freeShipping": false,
  "subtotal": 1200,
  "totalDiscount": 170,
}
`;
```

> *"Gördüğünüz gibi tüm fatura objesi — alt toplam, indirim, son tutar, hangi kuponlar uygulandı — diske kaydedildi."*

> *"**Sonraki her test çalıştırmasında,** üretilen obje bu fotoğrafla otomatik karşılaştırılır. Eğer **bir şey değişirse — bir alanın değeri, bir alanın varlığı, yeni bir alan — test ANINDA kırılır.**"*

### [02:45 — 03:45] KASTEN KIR ŞOVU

> *"Şimdi size bunu canlı göstereyim. `DiscountEngine.js` koduna gidip kasten bir bug oluşturacağım."*

**[`src/discount/DiscountEngine.js` aç, `PERCENTAGE` case'ini bul]**

```javascript
case COUPON_TYPES.PERCENTAGE:
  return round2((cart.subtotal * coupon.value) / 100);
```

> *"Burada yüzde indirimi hesaplıyorum. Şimdi yanlışlıkla `/100`'ü silersem ne olur? Sanki sepetin **tamamını indirim olarak kabul edecekmiş gibi.**"*

**[`/ 100` kısmını sil, dosyayı kaydet]**

**[Terminale geç:]**
```bash
npm run test:discount
```

**[Birçok test kırmızı patlasın, snapshot karşılaştırma hatası göster]**

> *"Bakın! Hem `test.each` testlerim hem de **snapshot testim** ANINDA kırmızıya döndü. Snapshot şunu söylüyor: 'Daha önce kaydettiğim fatura `finalTotal: 1130` idi, şimdi `finalTotal: -118800` üretiyorsun.' Yani Jest, yanlışlıkla bozduğum hesabı **anında yakaladı.**"*

**[Hızlıca kodu eski haline getir — `/ 100`'ü geri yaz, kaydet]**

```bash
npm run test:discount
```

**[Hepsi yeşile dönsün]**

> *"Düzelttim, hepsi yeşil. **İşte snapshot testing'in gücü bu** — manuel olarak her alanı tek tek `expect` ile kontrol etmek yerine, tüm çıktıyı fotoğraflayıp regression'ları otomatik yakalıyor."*

### [03:45 — 04:15] KAPANIŞ

> *"Özet: `test.each` ile onlarca senaryoyu **tek tabloda** topladım — kod tekrarı sıfır. Snapshot testing ile karmaşık çıktıları otomatik karşılaştırarak regression'ları **anında yakalıyorum**. Bu iki özellik birlikte, hem **temiz kod** hem **kapsamlı koruma** demek."*

> *"Şimdi sözü Furkan'a bırakıyorum. O size Jest'in en güçlü özelliği olan **mock'lama** ile gerçek API'lere istek atmadan ödeme akışlarını nasıl test ettiğimizi gösterecek."*

**[Furkan ekranı devralır]**

---

## ⚠️ EĞER SORU GELİRSE

**S: "Snapshot dosyasını kim oluşturuyor?"**
C: *"İlk çalıştırmada Jest otomatik oluşturuyor. `__snapshots__/` klasörü altına. Bu dosyalar git'e commit edilir ve takım arkadaşlarınızla paylaşılır — böylece herkes aynı 'beklenen çıktı'yı bilir."*

**S: "Snapshot'lar yanlışsa ne olur?"**
C: *"Yanlış snapshot kötü davranışı sabitler — bu yüzden snapshot'ları **görmeden onaylamamak** çok önemli. Eğer kod değişikliği nedeniyle snapshot değişmesi gerekiyorsa `jest --updateSnapshot` ile yenilenir, ama o güncellemeyi yapan kişi diff'i kontrol etmeli."*

**S: "Template literal tablonun sayı sınırı var mı?"**
C: *"Yok, istediğiniz kadar satır ekleyebilirsiniz. Biz pratik amaçla 6 senaryo seçtik."*

**S: "Bilmiyorum"** (en güvenli)
C: *"Bu kısmı Furkan daha detaylı açıklayabilir."* [Furkan'a bak]

---

## 🟢 SUNUM ÖNCESİ 5 KEZ TEKRARLAYACAĞIN CÜMLELER

1. *"Ben kupon ve indirim motorunu yazdım, 5 farklı kupon türü desteği var."*
2. *"`test.each` tablo şeklinde yazılır, her satır ayrı bir test senaryosu, kod tekrarı sıfır."*
3. *"Snapshot testing, üretilen çıktının fotoğrafını çeker, sonraki çalıştırmalarda otomatik karşılaştırır."*
4. *"Kasten kodu bozduğumda hem `test.each` testlerim hem snapshot testim anında kırılıyor — bu Jest'in regression'ı yakalama gücü."*
5. *"Şimdi sözü Furkan'a bırakıyorum."*

Şovun yıldızısın. Enerjini yüksek tut! 🚀
