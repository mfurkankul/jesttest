# 🛠️ KOMUT HİLE KAĞIDI

> Sunum sırasında **kopyala-yapıştır** yapacağınız tüm komutlar burada.
> Tabletten/telefondan açıp yanınızda tutun.

---

## 🚀 İLK KURULUM (sunumdan önce 1 kez)

```bash
# Proje klasörüne gir
cd "C:\Users\mfurk\OneDrive\Desktop\JEST (Java Script Framework) Ödevi"

# Bağımlılıkları kur
npm install
```

---

## 🧪 TEST KOMUTLARI

### Tüm testleri çalıştır
```bash
npm test
```

### Kerem'in modülü (Sepet)
```bash
npm run test:cart
```

### Atakan'ın modülü (İndirim)
```bash
npm run test:discount
```

### Furkan'ın modülü (Ödeme)
```bash
npm run test:payment
```

### Sadece entegrasyon
```bash
npm run test:integration
```

### Watch mode (değişiklikte otomatik tekrar çalışsın)
```bash
npm run test:watch
```

### Coverage (kapsama raporu)
```bash
npm run test:coverage
```

### Detaylı çıktı (her test ayrı satır)
```bash
npm run test:verbose
```

---

## 🌐 BONUS UI

```bash
npm run ui
```

Bu, `http://localhost:8080`'i tarayıcıda otomatik açar.
**Durdurmak için:** terminal'de `Ctrl + C`.

---

## 💥 KASTEN KIR ŞOV KOMUTLARI

### Furkan'ın retry bug oyunu
1. `src/payment/PaymentService.js` aç
2. Satır ~50'de:
   ```javascript
   for (let attempt = 0; attempt <= this.retries; attempt++) {
   ```
   `<=` yerine `<` yaz, kaydet.
3. Terminal'de:
   ```bash
   npm run test:payment
   ```
4. **Kırmızı testler** göster → kodu eski haline döndür → tekrar çalıştır.

### Atakan'ın % bug oyunu
1. `src/discount/DiscountEngine.js` aç
2. `PERCENTAGE` case'inde:
   ```javascript
   return round2((cart.subtotal * coupon.value) / 100);
   ```
   `/ 100` kısmını sil, kaydet.
3. Terminal'de:
   ```bash
   npm run test:discount
   ```
4. **Snapshot dahil tüm testler kırmızı** → eski haline döndür → tekrar çalıştır.

---

## 📊 SUNUMDA İLK ÇALIŞTIRMA DİZİSİ

Bu sırayla çalıştırırsan ekstra güvenli olursun:

```bash
# 1. Önce her şey yeşil mi onayla
npm test

# 2. Kerem'in demosu için
npm run test:cart

# 3. Atakan'ın demosu için
npm run test:discount

# 4. Furkan'ın demosu için
npm run test:payment

# 5. Integration için
npm run test:integration

# 6. Coverage kapanışı
npm run test:coverage

# 7. UI bonus
npm run ui
```

---

## 🆘 ACİL KURTARMA

### Snapshot bozulduysa
Eğer hata mesajı "snapshot mismatch" diyorsa ve sen kasten bir şey değiştirmediysen:
```bash
npx jest -u
```
**Ama prova sırasında bunu yap, sunumda değil.** Sunumda snapshot bozuksa, "test başarısız" olarak kabul et.

### Node modülleri kayboldu
```bash
rm -rf node_modules
npm install
```

### Port 8080 başka uygulamada
```bash
npm run ui -- --port 9090
```

---

## 🎤 KOMUT YAZARKEN SÖYLEYEBİLECEĞİN CÜMLELER

- *"Şimdi sadece sepet modülünü test ediyorum..."* → `npm run test:cart`
- *"Watch mode'da çalıştırırsam, kodu değiştirdiğimde otomatik yeniden test eder..."* → `npm run test:watch`
- *"Coverage raporu için..."* → `npm run test:coverage`
- *"Tüm sistemin kapsamını ölçmek için..."* → tabloyu aç, oku
- *"Bonus olarak hazırladığımız arayüz..."* → `npm run ui`

---

## 📋 KISA HİLE KARTI (telefondan bak)

```
npm test                  →  Hepsini çalıştır
npm run test:cart         →  Kerem
npm run test:discount     →  Atakan
npm run test:payment      →  Furkan
npm run test:integration  →  Entegrasyon
npm run test:coverage     →  Kapsam (%97)
npm run ui                →  Tarayıcı UI
```

📱 Bu kartı telefon ekranına yansıtmadan önce kaydet, kapalı bilgisayarda bile bakabilirsin.
