/**
 * Uçtan uca entegrasyon testi (Integration Test).
 *
 * GERÇEK Cart, Inventory, DiscountEngine ve OrderService sınıflarını kullanır.
 * Sadece en dıştaki sınırlar — yani PaymentService ve ShippingService'in içindeki
 * axios HTTP çağrıları — mock'lanır. Çünkü onlar mock'lanmazsa gerçek ağa
 * gerçek istek atılır.
 *
 * Bu test sunumun "showpiece" yani vitrin kısmı — üç modülün birbiriyle
 * uyumlu çalıştığını, herhangi bir entegrasyon kopukluğu olmadığını ispatlar.
 */
jest.mock('axios');
const axios = require('axios');

const Cart = require('./cart/Cart');
const Inventory = require('./cart/Inventory');
const DiscountEngine = require('./discount/DiscountEngine');
const { Coupon, COUPON_TYPES } = require('./discount/Coupon');
const { PaymentService } = require('./payment/PaymentService');
const { ShippingService } = require('./payment/ShippingService');
const OrderService = require('./payment/OrderService');

const laptop = { id: 'L1', name: 'Laptop',   price: 25000, category: 'electronics' };
const mouse  = { id: 'M1', name: 'Mouse',    price: 500,   category: 'electronics' };
const book   = { id: 'B1', name: 'Textbook', price: 200,   category: 'books'       };

// Cart'a kategori desteği eklemek için küçük bir sarmalayıcı sınıf
// (Asıl Cart sınıfı kategori bilmez; sadece bu integration test'te lazım)
class CategorizedCart extends Cart {
  toJSON() {
    const base = super.toJSON();
    base.lines = base.lines.map((l, i) => ({
      ...l,
      category: this.items[i].product.category,
    }));
    return base;
  }
}

describe('Integration — full e-commerce flow', () => {
  let inventory, cart, discountEngine, paymentService, shippingService, orderService;

  beforeEach(() => {
    jest.clearAllMocks();
    inventory = new Inventory({ L1: 5, M1: 50, B1: 100 });
    cart = new CategorizedCart();
    discountEngine = new DiscountEngine();
    paymentService = new PaymentService();
    shippingService = new ShippingService();
    orderService = new OrderService({
      inventory,
      discountEngine,
      paymentService,
      shippingService,
    });
  });

  test('should complete a realistic purchase: cart → discount → ship → pay → confirm', async () => {
    // HAZIRLIK: Dış HTTP çağrılarını mock'la (kargo API'si + ödeme gateway'i)
    axios.get.mockResolvedValue({ data: { ratePerKg: 12 } });
    axios.post.mockResolvedValue({ data: { transactionId: 'TXN-INTEG-1' } });

    // İŞLEM 1: Sepete ürünler ekle
    cart.addItem(laptop, 1);   // 25000 TL
    cart.addItem(mouse, 2);    // 1000 TL  (500 × 2)
    cart.addItem(book, 3);     // 600 TL   (200 × 3)
    expect(cart.getSubtotal()).toBe(26600);
    expect(cart.getItemCount()).toBe(6);

    // İŞLEM 2: Elektronik kategorisine %15 indirim + ücretsiz kargo kuponuyla sipariş ver
    const techDiscount = new Coupon({
      code: 'TECH15',
      type: COUPON_TYPES.CATEGORY_PERCENTAGE,
      value: 15,
      category: 'electronics',
    });
    const freeShip = new Coupon({
      code: 'FREESHIP',
      type: COUPON_TYPES.FREE_SHIPPING,
      value: 0,
    });

    const order = await orderService.placeOrder({
      cart,
      coupons: [techDiscount, freeShip],
      card: { number: '4242424242424242', expiry: '12/30', cvv: '123' },
      city: 'Istanbul',
      weightKg: 4,
    });

    // DOĞRULAMA: Dönen sipariş objesinin şekli
    expect(order.status).toBe('CONFIRMED');
    expect(order.invoice.appliedCoupons).toEqual(
      expect.arrayContaining(['TECH15', 'FREESHIP'])
    );
    expect(order.invoice.totalDiscount).toBe(3900); // (25000 + 1000) × %15 = 3900
    expect(order.invoice.finalTotal).toBe(22700);
    expect(order.shippingCost).toBe(0); // Ücretsiz kargo kuponu devreye girdi
    expect(order.grandTotal).toBe(22700);
    expect(order.transactionId).toBe('TXN-INTEG-1');

    // DOĞRULAMA: Sipariş onaylandıktan sonra stok durumu
    expect(inventory.checkStock('L1')).toBe(4);  // başlangıçta 5, 1 satıldı
    expect(inventory.checkStock('M1')).toBe(48); // başlangıçta 50, 2 satıldı
    expect(inventory.checkStock('B1')).toBe(97); // başlangıçta 100, 3 satıldı

    // DOĞRULAMA: Dış servisler doğru sayıda çağrıldı mı
    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(axios.get).not.toHaveBeenCalled();   // Ücretsiz kargo → API çağrılmadı
  });

  test('should NOT touch stock or payment if cart exceeds inventory', async () => {
    cart.addItem(laptop, 10); // stokta sadece 5 var
    await expect(
      orderService.placeOrder({
        cart,
        coupons: [],
        card: { number: '4242424242424242', expiry: '12/30', cvv: '123' },
        city: 'Istanbul',
        weightKg: 5,
      })
    ).rejects.toThrow(/Insufficient stock/);

    expect(inventory.checkStock('L1')).toBe(5);
    expect(axios.post).not.toHaveBeenCalled();
  });

  test('should roll back stock when the gateway declines the card', async () => {
    axios.get.mockResolvedValue({ data: { ratePerKg: 10 } });
    axios.post.mockRejectedValue({
      response: { status: 402, data: { reason: 'declined' } },
    });

    cart.addItem(laptop, 2);
    await expect(
      orderService.placeOrder({
        cart,
        coupons: [],
        card: { number: '4242424242424242', expiry: '12/30', cvv: '123' },
        city: 'Istanbul',
        weightKg: 5,
      })
    ).rejects.toThrow(/Payment failed/);

    // Rollback sonrası stok değişmemiş olmalı
    expect(inventory.checkStock('L1')).toBe(5);
  });
});
