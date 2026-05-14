# 🎬 SUNUM AKIŞI (Master Plan)

> **Toplam süre:** ~22-25 dk + soru-cevap
> **Tarih:** 18 Mayıs 2026, Pazartesi, 16:00
> **Yer:** Sınıf
> **Sunucular:** Furkan (omurga), Kerem (Modül 1), Atakan (Modül 2)

---

## 🎯 KİM, NEREDE, NE SÖYLEYECEK?

| Dakika | Bölüm | Sunan | İçerik | Slayt |
|--------|-------|-------|--------|-------|
| 00:00–00:30 | Açılış | **Furkan** | Grup tanıtımı, ekip, gündem | 1, 2 |
| 00:30–02:00 | Neden test? | **Furkan** | Ariane 5, Mars Orbiter, Knight Capital | 3 |
| 02:00–03:30 | Jest nedir? | **Furkan** | Tanım, Meta, all-in-one, kod örneği | 4 |
| 03:30–04:30 | Jest vs alternatifler | **Furkan** | Karşılaştırma tablosu | 5 |
| 04:30–05:30 | Temel kavramlar | **Furkan** | describe, test, expect, matchers, mock | 6 |
| 05:30–07:00 | Proje tanıtımı | **Furkan** | 3 modül, integration, stats | 7 |
| 07:00–11:00 | DEMO 1 — Sepet | **Kerem** | describe, beforeEach, test.each, toThrow | 8, 12 |
| 11:00–15:00 | DEMO 2 — İndirim | **Atakan** | test.each tablo, snapshot, kasten kır | 9, 12 |
| 15:00–20:00 | DEMO 3 — Ödeme | **Furkan** | jest.mock, retry, integration, kasten kır | 10, 11, 12 |
| 20:00–21:30 | Coverage + Bonus UI | **Furkan** | npm run test:coverage, npm run ui | 13 |
| 21:30–23:00 | Sonuç + Q&A | **Furkan** | Takeaways, soru-cevap | 14, 15 |

---

## 🎭 PROVA YÖNERGESİ

### Bu hafta (en az 2 kere komple prova)

1. **Salı veya Çarşamba** — herkes kendi script'ini ezberlesin, online'da Zoom/Discord ile baştan sona prova edin (kameralı). Yaklaşık 25 dk.
2. **Cuma veya Pazar** — birinin evinde toplanın, gerçek laptopla, projeksiyon varmış gibi prova edin. Her demo en az 1 kez **canlı `npm test` çalıştırın.**

### Prova sırasında dikkat:

- **Sıralı geçişler:** "Şimdi sözü X'e bırakıyorum" cümlesi her geçişte kullanılsın
- **Süre tutun:** Telefon kronometresi
- **Sessizlik kötü değil** — terminal çalışırken 5-10 saniye bekleyin, izleyici test çıktısını okusun
- **Kasten Kır oyununu** Furkan **2 kez**, Atakan **1 kez** prova etsin (eli alışsın)

---

## 🖥️ TEKNİK HAZIRLIK (sunumdan 30 dakika önce)

```bash
cd "JEST (Java Script Framework) Ödevi"
npm install                        # bağımlılıklar
npm test                           # 100/100 yeşil olmalı
npm run test:coverage              # %97 görmelisin
# UI ön testi:
npm run ui                         # tarayıcıda http://localhost:8080
```

### Bilgisayar düzenleme

- **VS Code:** font 16-18 pt
- **Terminal:** font 16-18 pt, koyu tema
- **Tarayıcı:** zoom %110-125
- **PowerPoint:** sunum modunda hazır (F5)

### Ekran düzeni — sunum sırasında bu sırayla geç:

1. **PowerPoint** (slaytlar 1-7 boyunca)
2. **VS Code split:** sol panelde `Cart.js`, sağ panelde `Cart.test.js`
3. **Terminal** (tam ekrana yakın, slaytın yarısı kadar)
4. **Tarayıcı** (en sonda, bonus UI demo'sunda)

`Alt+Tab` ile geçişleri prova edin.

---

## 🆘 PLAN B — ACİL DURUM SENARYOLARI

| Olası sorun | Çözüm |
|---|---|
| `npm test` aniden kırmızı çıktı | "Şimdi düzeltmeden gösterim" → kasten kır şovuna dönüştür |
| `npm run ui` açılmıyor | Atla, "Bonus arayüz hazırladık, deposunda görebilirsiniz" de |
| VS Code donarsa | Notepad'de açılmış yedek dosyaları göster |
| İnternet yok | Hiçbir şey değişmez, tüm testler offline çalışır |
| Projeksiyon görmüyor | HDMI yenile, çözünürlüğü 1080p yap; çalışmazsa kendi laptopta sun |
| Bir kişi gelmedi | Onun bölümünü Furkan kapatır, hocaya "X arkadaşımız bugün yok ama materyal sizde mevcut" der |

---

## 🎬 BAŞLAMADAN ÖNCE 5 DAKİKA

- [ ] PowerPoint açık, sunum modunda
- [ ] VS Code açık, dosyalar hazır
- [ ] Terminal açık, doğru klasörde
- [ ] `npm test` bir kez çalıştırıldı, yeşil
- [ ] Mikrofon/ses kontrol
- [ ] Su yanına alındı 💧
- [ ] Telefon sessize alındı
- [ ] Üçünüz birbirinize "iyi şanslar" deyin 🤝

---

## 📋 ZORUNLU TESLİMAT KONTROLÜ (sunum sonrası)

Hoca **son ders günü 17:00'a kadar** şunları istiyor:
- [ ] PowerPoint dosyası (`Group7-Jest-Presentation.pptx`)
- [ ] Kod dosyaları (zip olarak ya da repository)
- [ ] Tüm `sunum/` klasörü (mantık + script dosyaları varsa bonus)

Zip için:
```bash
# tüm node_modules, coverage hariç:
cd "JEST (Java Script Framework) Ödevi"
# manuel olarak şu klasörler/dosyalar yedeklenecek:
# - src/
# - ui/
# - sunum/
# - package.json
# - jest.config.js
# - README.md
```

**`node_modules/` ve `coverage/` klasörlerini ZIP'e DAHIL ETME** — gereksiz şişirir. Hoca isterse `npm install` ile geri yükler.

---

İyi sunumlar! 🚀
