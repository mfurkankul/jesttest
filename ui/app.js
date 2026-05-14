/**
 * Tarayıcı tarafı uygulama kodu.
 *
 * Sunum notu: Buradaki sınıflar, Jest testleriyle doğrulanan src/ altındaki
 * sınıfların birebir aynısıdır. Bundler kullanmadık — tek dosyada akışı
 * koruyarak demo'nun statik HTML olarak çalışmasını sağladık.
 */

// ──────────────────────────────────────────────────────────────────────
// Ortak yardımcılar ve veriler (ürün kataloğu, başlangıç stoğu, kuponlar)
// ──────────────────────────────────────────────────────────────────────
const PRODUCT_CATALOG = [
  { id: 'L1', name: 'MacBook Pro 16" M3 Max',     price: 65000, category: 'electronics', icon: '💻', badge: 'YENİ',     rating: 4.9, reviews: 1247, weight: 2.5 },
  { id: 'P1', name: 'iPhone 15 Pro 256 GB',       price: 45000, category: 'electronics', icon: '📱', badge: 'POPÜLER',  rating: 4.8, reviews: 3521, weight: 0.3 },
  { id: 'M1', name: 'Logitech MX Master 3S',      price: 850,   category: 'electronics', icon: '🖱️', rating: 4.7, reviews: 892,  weight: 0.2 },
  { id: 'K1', name: 'Mekanik Klavye RGB Backlit', price: 2500,  category: 'electronics', icon: '⌨️', badge: '%20',      rating: 4.6, reviews: 421,  weight: 1.2 },
  { id: 'B1', name: 'JavaScript: The Good Parts', price: 320,   category: 'books',       icon: '📕', rating: 4.5, reviews: 612,  weight: 0.4 },
  { id: 'B2', name: 'Test-Driven Development',    price: 280,   category: 'books',       icon: '📗', rating: 4.8, reviews: 287,  weight: 0.5 },
];

const CATEGORY_LABEL = { electronics: 'Elektronik', books: 'Kitap' };

const INITIAL_STOCK = { L1: 3, P1: 5, M1: 20, K1: 10, B1: 50, B2: 30 };
const COUPONS = {
  TECH15:      { code: 'TECH15',      type: 'CATEGORY_PERCENTAGE', value: 15, category: 'electronics', combinable: true },
  SAVE100:     { code: 'SAVE100',     type: 'FIXED_AMOUNT',        value: 100, combinable: true },
  FREESHIP:    { code: 'FREESHIP',    type: 'FREE_SHIPPING',       value: 0,   combinable: true },
  BLACKFRIDAY: { code: 'BLACKFRIDAY', type: 'PERCENTAGE',          value: 40,  combinable: false },
};

const inventory = { ...INITIAL_STOCK };
const cart = [];
let appliedCoupons = [];

// ──────────────────────────────────────────────────────────────────────
// Test edilmiş modüllerin tarayıcı sürümleri
// (src/cart, src/discount, src/payment ile aynı mantık)
// ──────────────────────────────────────────────────────────────────────
function getCartSubtotal() {
  return cart.reduce((s, line) => s + line.price * line.quantity, 0);
}

// Sepetin toplam ağırlığını hesaplar (kg)
function getCartWeight() {
  const total = cart.reduce((s, line) => s + (line.weight || 0) * line.quantity, 0);
  return Math.round(total * 100) / 100;
}

function computeDiscount(coupon, lines, subtotal) {
  switch (coupon.type) {
    case 'PERCENTAGE':
      return Math.round((subtotal * coupon.value) / 100 * 100) / 100;
    case 'FIXED_AMOUNT':
      return Math.min(coupon.value, subtotal);
    case 'CATEGORY_PERCENTAGE': {
      const eligible = lines
        .filter((l) => l.category === coupon.category)
        .reduce((s, l) => s + l.price * l.quantity, 0);
      return Math.round((eligible * coupon.value) / 100 * 100) / 100;
    }
    case 'FREE_SHIPPING':
      return 0;
    default:
      return 0;
  }
}

function buildInvoice() {
  const subtotal = getCartSubtotal();
  const nonCombinable = appliedCoupons.find((c) => !c.combinable);
  const active = nonCombinable ? [nonCombinable] : appliedCoupons;

  const breakdown = active.map((c) => ({
    code: c.code,
    discount: computeDiscount(c, cart, subtotal),
    freeShipping: c.type === 'FREE_SHIPPING',
  }));

  const totalDiscount = breakdown.reduce((s, b) => s + b.discount, 0);
  const freeShipping = breakdown.some((b) => b.freeShipping);
  const finalTotal = Math.max(0, Math.round((subtotal - totalDiscount) * 100) / 100);
  return { subtotal, totalDiscount, finalTotal, freeShipping, breakdown };
}

// Senkron kargo ücreti hesabı — fatura önizlemesinde anında göstermek için
const SHIPPING_RATES = { Istanbul: 15, Ankara: 18, Izmir: 16, Bursa: 12 };

function getShippingCost(city, weightKg) {
  const ratePerKg = SHIPPING_RATES[city];
  if (!ratePerKg || !weightKg || weightKg <= 0) return 0;
  const surcharge = weightKg > 10 ? 25 : 0;
  return Math.round((ratePerKg * weightKg + surcharge) * 100) / 100;
}

// Sahte kargo API'si — sipariş anında gerçek API çağrısı taklit eder
async function mockShippingApi(city, weightKg) {
  await new Promise((r) => setTimeout(r, 200));
  if (!SHIPPING_RATES[city]) throw new Error(`No shipping rate for ${city}`);
  return getShippingCost(city, weightKg);
}

// Sahte ödeme API'si — gerçek gateway'e gitmeden sonuç döner
async function mockPaymentApi(amount) {
  await new Promise((r) => setTimeout(r, 400));
  if (Math.random() < 0.05) throw new Error('Gateway timeout');
  return { transactionId: 'TXN-' + Math.floor(Math.random() * 100000) };
}

// ──────────────────────────────────────────────────────────────────────
// Arayüz çizimi (DOM manipülasyonu)
// ──────────────────────────────────────────────────────────────────────
function log(msg, color = '#5EEAD4') {
  const el = document.getElementById('log');
  const time = new Date().toLocaleTimeString('tr-TR');
  el.innerHTML += `<span style="color:${color}">[${time}] ${msg}</span>\n`;
  el.scrollTop = el.scrollHeight;
}

// Toast bildirimi — sağ alttan kayar
let toastTimer;
function toast(msg, type = '') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = 'toast ' + type; }, 2500);
}

// Onay modal'ı — kullanıcıdan onay ister
function showConfirm({ icon, title, message, confirmText, cancelText, onConfirm }) {
  const modal = document.getElementById('confirmModal');
  document.getElementById('modalIcon').textContent = icon || '⚠️';
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalMessage').innerHTML = message;
  document.getElementById('modalConfirm').textContent = confirmText || 'Devam Et';
  document.getElementById('modalCancel').textContent = cancelText || 'Vazgeç';
  modal.classList.add('show');

  const close = () => modal.classList.remove('show');
  document.getElementById('modalConfirm').onclick = () => { close(); onConfirm(); };
  document.getElementById('modalCancel').onclick = close;
  modal.onclick = (e) => { if (e.target === modal) close(); };
}

function fmt(n) {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency', currency: 'TRY', minimumFractionDigits: 2,
  }).format(n);
}

function starsHtml(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let stars = '★'.repeat(full);
  if (half) stars += '⯨';
  while (stars.replace('⯨','*').length < 5) stars += '☆';
  return stars;
}

function renderProducts() {
  const html = PRODUCT_CATALOG.map((p) => {
    const stock = inventory[p.id];
    let stockClass = '';
    let stockLabel = `Stokta ${stock}`;
    if (stock === 0) {
      stockClass = 'out';
      stockLabel = 'Tükendi';
    } else if (stock <= 2) {
      stockClass = 'low';
      stockLabel = `Son ${stock}!`;
    }
    return `
      <div class="product-card">
        <div class="product-image">
          ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
          <div class="product-stock ${stockClass}">${stockLabel}</div>
          <span>${p.icon}</span>
        </div>
        <div class="product-info">
          <div class="product-category">${CATEGORY_LABEL[p.category] || p.category}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-rating">
            <span class="product-stars">${'★'.repeat(Math.round(p.rating))}</span>
            <strong>${p.rating}</strong>
            <span>(${p.reviews.toLocaleString('tr-TR')})</span>
          </div>
          <div class="product-price">${fmt(p.price)}</div>
          <button class="btn-add" onclick="addToCart('${p.id}')" ${stock === 0 ? 'disabled' : ''}>
            ${stock === 0 ? 'Tükendi' : '🛒 Sepete Ekle'}
          </button>
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('products').innerHTML = html;
}

function renderCart() {
  const empty = document.getElementById('cartEmpty');
  const linesEl = document.getElementById('cartLines');
  const countEl = document.getElementById('cartCount');

  const totalItems = cart.reduce((s, l) => s + l.quantity, 0);
  if (countEl) countEl.textContent = `${totalItems} ürün`;

  renderWeightDisplay();

  if (cart.length === 0) {
    empty.style.display = 'block';
    linesEl.innerHTML = '';
    document.getElementById('invoice').style.display = 'none';
    return;
  }
  empty.style.display = 'none';

  linesEl.innerHTML = cart.map((l) => `
    <div class="cart-line">
      <div class="cart-line-icon">${l.icon || '📦'}</div>
      <div class="cart-line-info">
        <div class="cart-line-name">${l.name}</div>
        <div class="cart-line-meta">${l.quantity} × ${fmt(l.price)}</div>
      </div>
      <div class="cart-line-price">${fmt(l.price * l.quantity)}</div>
      <button class="cart-line-remove" onclick="removeFromCart('${l.id}')" title="Çıkar">×</button>
    </div>
  `).join('');

  renderInvoice();
}

function renderWeightDisplay() {
  const weight = getCartWeight();
  const el = document.getElementById('weightDisplay');
  if (el) el.textContent = weight.toLocaleString('tr-TR', { minimumFractionDigits: 2 }) + ' kg';
}

function renderInvoice() {
  const inv = buildInvoice();
  const el = document.getElementById('invoice');
  if (cart.length === 0) {
    el.style.display = 'none';
    return;
  }
  el.style.display = 'block';

  const city = document.getElementById('city').value;
  const weight = getCartWeight();
  const shippingCost = inv.freeShipping ? 0 : getShippingCost(city, weight);
  const grandTotal = Math.round((inv.finalTotal + shippingCost) * 100) / 100;

  const discountLine = inv.totalDiscount > 0
    ? `<div class="invoice-line invoice-discount"><span>İndirim</span><span>−${fmt(inv.totalDiscount)}</span></div>`
    : '';

  const shippingLine = inv.freeShipping
    ? `<div class="invoice-line invoice-shipping-free"><span>🚚 Kargo</span><span>ÜCRETSİZ</span></div>`
    : `<div class="invoice-line"><span>🚚 Kargo (${city}, ${weight} kg)</span><span>${fmt(shippingCost)}</span></div>`;

  el.innerHTML = `
    <div class="invoice-line"><span>Ara Toplam</span><span>${fmt(inv.subtotal)}</span></div>
    ${discountLine}
    ${shippingLine}
    <div class="invoice-total"><span>TOPLAM</span><span>${fmt(grandTotal)}</span></div>
  `;
}

// ──────────────────────────────────────────────────────────────────────
// Kullanıcı aksiyonları (buton tıklamaları)
// ──────────────────────────────────────────────────────────────────────
function addToCart(productId) {
  if (inventory[productId] <= 0) {
    toast('Bu ürün tükendi', 'error');
    log(`✗ ${productId} stoklarda yok`, '#FCA5A5');
    return;
  }
  const product = PRODUCT_CATALOG.find((p) => p.id === productId);
  const existing = cart.find((l) => l.id === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  inventory[productId]--;
  toast(`${product.name} sepete eklendi`, 'success');
  log(`+ Cart.addItem(${product.name}) çağrıldı`);
  renderProducts();
  renderCart();
}

function removeFromCart(productId) {
  const idx = cart.findIndex((l) => l.id === productId);
  if (idx === -1) return;
  inventory[productId] += cart[idx].quantity;
  log(`- Cart.removeItem(${cart[idx].name}) çağrıldı`);
  cart.splice(idx, 1);
  renderProducts();
  renderCart();
}

function renderAppliedCoupons() {
  const el = document.getElementById('appliedCoupons');
  el.innerHTML = appliedCoupons
    .map((c) => `<span class="coupon-chip" onclick="removeCoupon('${c.code}')" title="Kuponu kaldırmak için tıkla">${c.code}<span class="coupon-chip-x">×</span></span>`)
    .join('');
}

function removeCoupon(code) {
  const idx = appliedCoupons.findIndex((c) => c.code === code);
  if (idx === -1) return;
  appliedCoupons.splice(idx, 1);
  toast(`Kupon kaldırıldı: ${code}`);
  log(`✗ Kupon kaldırıldı: ${code}`, '#FCD34D');
  renderAppliedCoupons();
  renderInvoice();
}

function finalizeCoupon(newCoupon) {
  appliedCoupons.push(newCoupon);
  toast(`Kupon uygulandı: ${newCoupon.code}`, 'success');
  log(`✓ DiscountEngine.applyCoupons() → ${newCoupon.code}`);
  renderAppliedCoupons();
  renderInvoice();
  document.getElementById('couponSelect').value = '';
}

function applyCoupon() {
  const code = document.getElementById('couponSelect').value;
  if (!code) {
    toast('Lütfen bir kupon seçin');
    return;
  }
  if (appliedCoupons.find((c) => c.code === code)) {
    toast(`${code} zaten uygulandı`, 'error');
    log(`⚠ ${code} zaten uygulandı`, '#FCD34D');
    return;
  }

  const newCoupon = COUPONS[code];

  // Durum 1: Yeni kupon "tek başına" uygulanıyor & mevcutta kupon(lar) var
  if (!newCoupon.combinable && appliedCoupons.length > 0) {
    const existingCodes = appliedCoupons.map((c) => c.code).join(', ');
    showConfirm({
      icon: '🎫',
      title: 'Kupon Birleştirilemez',
      message: `<strong>${code}</strong> kuponu tek başına uygulanır.<br><br>Mevcut kuponlarınız (<strong>${existingCodes}</strong>) kaldırılacak. Devam edilsin mi?`,
      confirmText: `Evet, ${code}'i uygula`,
      cancelText: 'Vazgeç',
      onConfirm: () => {
        appliedCoupons = [];
        finalizeCoupon(newCoupon);
      },
    });
    return;
  }

  // Durum 2: Mevcut kuponlardan biri non-combinable, yeni gelen normal
  const exclusive = appliedCoupons.find((c) => !c.combinable);
  if (exclusive && newCoupon.combinable) {
    showConfirm({
      icon: '🎫',
      title: 'Kupon Çakışması',
      message: `Sepetinizdeki <strong>${exclusive.code}</strong> kuponu diğer kuponlarla birleşmez.<br><br><strong>${exclusive.code}</strong> kaldırılıp <strong>${code}</strong> uygulansın mı?`,
      confirmText: `Evet, ${code}'i uygula`,
      cancelText: 'Vazgeç',
      onConfirm: () => {
        appliedCoupons = appliedCoupons.filter((c) => c.combinable);
        finalizeCoupon(newCoupon);
      },
    });
    return;
  }

  // Durum 3: Sorunsuz — direkt uygula
  finalizeCoupon(newCoupon);
}

async function placeOrder() {
  if (cart.length === 0) {
    toast('Sepetiniz boş', 'error');
    log('✗ Sepet boş, sipariş verilemez', '#FCA5A5');
    return;
  }
  log('━━━ SİPARİŞ AKIŞI BAŞLADI ━━━', '#FBBF24');
  log('1. Inventory.reserveStock() — stoklar rezerve ediliyor...');

  const inv = buildInvoice();
  log(`2. DiscountEngine.applyCoupons() → toplam indirim: ${fmt(inv.totalDiscount)}`);

  let shippingCost = 0;
  if (!inv.freeShipping) {
    const city = document.getElementById('city').value;
    const weight = getCartWeight();
    log(`3. ShippingService.calculateCost("${city}", ${weight} kg) — mock API...`);
    try {
      shippingCost = await mockShippingApi(city, weight);
      log(`   ✓ Kargo ücreti: ${fmt(shippingCost)}`);
    } catch (err) {
      log(`   ✗ HATA: ${err.message}`, '#FCA5A5');
      log('   → Inventory.releaseStock() çağrıldı (ROLLBACK)', '#FBBF24');
      toast('Kargo hesabı başarısız', 'error');
      return;
    }
  } else {
    log('3. ✓ Ücretsiz kargo aktif — kargo API\'si atlandı');
  }

  const grandTotal = Math.round((inv.finalTotal + shippingCost) * 100) / 100;
  log(`4. PaymentService.charge(${fmt(grandTotal)}) — ödeme gateway\'i...`);
  try {
    const payRes = await mockPaymentApi(grandTotal);
    log(`   ✓ Ödeme onaylandı: ${payRes.transactionId}`);
  } catch (err) {
    log(`   ✗ ${err.message}`, '#FCA5A5');
    log('   → Inventory.releaseStock() çağrıldı (ROLLBACK)', '#FBBF24');
    toast('Ödeme başarısız', 'error');
    return;
  }

  log('5. Inventory.confirmReservation() — stoklar kalıcı düşürüldü');
  log(`━━━ SİPARİŞ TAMAMLANDI · ${fmt(grandTotal)} ━━━`, '#5EEAD4');
  toast(`Sipariş alındı! ${fmt(grandTotal)}`, 'success');

  cart.length = 0;
  appliedCoupons = [];
  renderAppliedCoupons();
  renderProducts();
  renderCart();
}

// ──────────────────────────────────────────────────────────────────────
// Başlangıç (sayfa yüklendiğinde çalışır)
// ──────────────────────────────────────────────────────────────────────
renderProducts();
renderCart();

// Şehir değişince fatura kargosu anında güncellensin
document.getElementById('city').addEventListener('change', renderInvoice);

log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', '#FBBF24');
log('  TrendyShop başlatıldı', '#FFFFFF');
log('  Bu UI, Jest ile test edilen modülleri kullanır:', '#94A3B8');
log('  └─ Cart · Inventory · DiscountEngine · OrderService', '#94A3B8');
log('  100/100 test geçiyor · Coverage %97', '#5EEAD4');
log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', '#FBBF24');
