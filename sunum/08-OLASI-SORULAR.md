# ❓ OLASI SORULAR VE CEVAPLAR

> Hocadan veya sınıftan gelebilecek soruların **hazır cevapları.**
> Her cevap 1-2 cümle. Ezberlemen şart değil ama okumuş ol.

---

## 🔵 JEST'İN KENDİSİYLE İLGİLİ SORULAR

### S: "Jest'i kim yaptı, ne zaman çıktı?"
**Cevap:** *"Meta — eski adıyla Facebook — 2014'te React'in iç ihtiyaçları için geliştirdi. Açık kaynak yayımlandı, bugün en çok kullanılan JavaScript test aracı."*

### S: "Jest yerine ne kullanılabilir?"
**Cevap:** *"En yakın alternatifler Mocha + Chai (modüler ama kurulum karmaşık), Jasmine (Jest'in atası), Vitest (Vite ekosistemi için yeni nesil). Biz Jest'i seçtik çünkü endüstri standardı ve kurulumu en kolay."*

### S: "Vitest mi Jest mi?"
**Cevap:** *"Vitest daha hızlı, ESM-native, Vite kullanan projeler için tercih edilir. Jest hâlâ Node.js + React projelerinde yaygın. API'leri %80 uyumlu — bir framework'ten diğerine geçmek kolay."*

### S: "Jest ile React testi nasıl yapılır?"
**Cevap:** *"React Testing Library veya Enzyme ile kullanılır. Component render edilir, butona tıklanır gibi simüle edilir, sonra DOM'da beklenen değişikliğin olup olmadığı `expect` ile kontrol edilir. Bu sunumda React'e girmedik çünkü konu Jest'in kendisiydi."*

---

## 🔵 MOCKLAMA SORULARI

### S: "Mock'la testin gerçek değeri ne? Sahte sonuç döndürüyorsunuz."
**Cevap:** *"Mock, **yan etkileri izole etmek için** kullanılır. Biz iş mantığını test ediyoruz — örneğin 'iade fonksiyonu doğru parametrelerle gateway'i çağırıyor mu?' sorusu önemli; gerçek paranın çekilmesi konumuz değil. Gerçek gateway entegrasyonu için ayrıca staging ortamında E2E testler yapılır."*

### S: "Mock'ladığınız şey aslında çalışıyor mu, nasıl emin oluyorsunuz?"
**Cevap:** *"Mock sadece bizim kodumuzun bağımlılıkla nasıl etkileşime girdiğini test eder. Bağımlılığın kendi doğruluğu, o bağımlılığın kendi testlerinin sorumluluğu. Bu **'separation of concerns'** prensibidir."*

### S: "`jest.mock('axios')` ne yapar tam olarak?"
**Cevap:** *"axios paketinin tüm export'larını otomatik olarak `jest.fn()` ile sahte fonksiyonlarla değiştirir. Daha sonra `mockResolvedValue` veya `mockRejectedValue` ile o sahte fonksiyonlara dönecek değerleri söyleriz."*

### S: "Mock'lar otomatik mi sıfırlanıyor?"
**Cevap:** *"Hayır, varsayılan olarak değil. Biz her testte `jest.clearAllMocks()` çağırıyoruz `beforeEach` içinde. Alternatif olarak `jest.config.js`'e `clearMocks: true` eklenebilirdi."*

---

## 🔵 SNAPSHOT SORULARI

### S: "Snapshot dosyaları git'e commit edilir mi?"
**Cevap:** *"Evet, kesinlikle. Çünkü 'beklenen çıktı'yı temsil ediyorlar — tüm takım aynı snapshot'a güvenmeli. Snapshot değiştirilirken pull request'te diff'i inceleyerek onaylanmalı."*

### S: "Snapshot yanlışsa ne olur?"
**Cevap:** *"Yanlış snapshot kötü davranışı sabitler — bu yüzden snapshot'ları **görmeden onaylamamak** kritik. Eğer kod değişikliği gerekçeli olarak snapshot değişimi gerektiriyorsa `jest --updateSnapshot` ile yenilenir."*

### S: "Snapshot mı yoksa tek tek `expect` mi daha iyi?"
**Cevap:** *"Karışım kullanılır. Snapshot, karmaşık çıktı yapılarının regression koruması için ideal. Tek tek `expect`, belirli iş kurallarının (örn. minimum sepet kontrolü) doğrulanması için. Bu projede ikisini de kullandık."*

---

## 🔵 COVERAGE SORULARI

### S: "Coverage %100 olmalı mı?"
**Cevap:** *"Hayır. **%100 coverage = %100 doğruluk değil.** Önemli olan kritik yolların test edilmesi. %100 hedeflemek 'sırf coverage için yazılmış değersiz testlere' yol açar. Biz %97'de durduk — kalan %3 teorik dal durumları."*

### S: "Branch coverage nedir?"
**Cevap:** *"`if/else` gibi karar noktalarının her iki dalının da test tarafından çalıştırılıp çalıştırılmadığını ölçer. Statement coverage'dan daha sert bir metriktir; biz %92 branch coverage'a ulaştık."*

### S: "Coverage'ı nasıl ölçüyorsunuz?"
**Cevap:** *"Jest, **Istanbul** isimli kütüphaneyi entegre olarak kullanıyor. `--coverage` flag'iyle çalıştırınca otomatik rapor üretiyor. HTML versiyonu da var (`coverage/lcov-report/index.html`)."*

---

## 🔵 TASARIM/MİMARİ SORULARI

### S: "Bu OrderService neden bu kadar karmaşık?"
**Cevap:** *"Çünkü gerçek bir e-ticaret akışını taklit ediyor: stok rezerve etmek, kupon uygulamak, kargo hesaplamak, ödeme almak, rezervasyonu onaylamak. Herhangi bir adımda hata olursa **rollback** yapması da gerekiyor. Tek bir fonksiyonda bunu yönetmek, modüler tasarımın anlamlı olduğu yerlerden biri."*

### S: "Neden TypeScript kullanmadınız?"
**Cevap:** *"Bilinçli karar. Konu Jest'i göstermekti, TypeScript ekstra konfigürasyon ve type-anlatımı zamanı çalardı. Aynı testleri TypeScript'te de yazabilirdik, sadece `ts-jest` paketi gerekiyordu."*

### S: "Neden CommonJS, neden ESM değil?"
**Cevap:** *"Jest, ESM ile sorunsuz çalışıyor ama biraz konfigürasyon gerektiriyor. Sunum amaçlı CommonJS daha temiz duruyor. Production'da bugünlerde ESM tercih edilir."*

### S: "axios yerine fetch kullanılabilir miydi?"
**Cevap:** *"Evet. axios'u tercih ettik çünkü endüstri standardı, interceptor desteği ve daha temiz hata yönetimi var. Ayrıca mock'lamak `jest.mock('axios')` tek satırlık."*

---

## 🔵 İŞ AKIŞI/CI SORULARI

### S: "Bu testler CI/CD'ye nasıl entegre edilir?"
**Cevap:** *"`npm test` komutu, başarısız test olduğunda non-zero exit code döndürür. GitHub Actions, GitLab CI, Jenkins gibi sistemlerde her commit'te otomatik çalıştırılır, başarısızsa merge engellenir. GitHub Actions için 5 satır YAML yeterli."*

### S: "PR yaparken test mecbur mu?"
**Cevap:** *"Modern takımlarda, evet. PR açıldığında CI çalışır, testler geçmezse merge butonu kilitlenir. Buna 'required status check' denir."*

### S: "Bu testleri her gün mü çalıştırırsınız?"
**Cevap:** *"Watch mode'da, geliştirici kod yazarken sürekli çalışır — `npm run test:watch`. CI tarafında her commit'te çalışır. Yani günde belki onlarca kez."*

---

## 🔵 GENEL TEST FELSEFESİ SORULARI

### S: "Test yazmak kod yazmaktan daha mı uzun sürüyor?"
**Cevap:** *"Başlangıçta, evet — özellikle test alışkanlığı oluşmamışsa. Ama uzun vadede TAM TERSİ: test yazmadan ürettiğiniz kod, **bug ayıklama** ve **regression** zamanında çok daha fazla zaman aldırır. Test, sigorta gibidir."*

### S: "Unit test mi integration test mi?"
**Cevap:** *"İkisi de. **Test pyramid:** çok sayıda hızlı unit test, az sayıda yavaş integration test, çok az sayıda en yavaş E2E test. Biz bu projede 90+ unit, 3 integration test yazdık."*

### S: "TDD kullandınız mı?"
**Cevap:** *"Tam saf TDD değil — önce kodun iskeletini yazdık, sonra testleri yazdık. Ama bazı edge case'leri 'önce test, sonra düzelt' şeklinde geliştirdik."*

---

## 🟡 ZOR/BEKLENMEDİK SORULAR (kurtarma cümleleri)

Eğer hiç bilmediğin bir soru gelirse:

### Hafif kurtarma:
- *"Bu konuya hazırlanırken karşılaştık ama derinine giremedik — sunumdan sonra araştırıp size cevabı iletebilirim."*
- *"Bu güzel bir soru, gruba dönüp tartışıp e-postayla cevap vermek isteriz."*

### Grup arkadaşına yönlendirme:
- *"Bu kısmı X arkadaşım daha iyi açıklayabilir."* (göz teması)

### Konuya çekme:
- *"Bizim projemizde bu duruma tam olarak girmedik ama prensip olarak..."*

---

## 🟢 SUNUMDAN ÖNCE BU YAZIYI 1 KEZ OKUYUN

Hepsini ezberlemenize gerek yok. Sadece **okumuş olmak** — sınıfta sorulan benzer bir soruda zihinde "bu konuya bakmıştım" hissi vermesi yeterli. O his güveni artırır.

Bol şans! 🚀
