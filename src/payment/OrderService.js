/**
 * OrderService — Sepet, stok, indirim, kargo ve ödemeyi koordine eden orkestratör.
 *
 * Bu sınıf "glue layer" yani yapıştırıcı katmandır — ayrı ayrı test edilmiş
 * modüllerin (Cart, Inventory, DiscountEngine, PaymentService, ShippingService)
 * birlikte çalıştığı yer.
 *
 * Sipariş akışı:
 *   1. Stok rezerve et (Inventory)
 *   2. Kuponları uygula  (DiscountEngine)
 *   3. Kargo ücreti hesapla (ShippingService) — eğer free shipping yoksa
 *   4. Ödemeyi al (PaymentService)
 *   5. Rezervasyonu kalıcı satışa çevir (Inventory)
 *
 * Herhangi bir adım başarısız olursa rezerve edilen stoklar geri serbest
 * bırakılır (rollback). Bu sayede sistem tutarsız bir duruma düşmez.
 *
 * Modül sahibi: Muzaffer Furkan Kul
 */
class OrderService {
  constructor({ inventory, discountEngine, paymentService, shippingService }) {
    this.inventory = inventory;
    this.discountEngine = discountEngine;
    this.paymentService = paymentService;
    this.shippingService = shippingService;
    this.nextOrderId = 1;
  }

  async placeOrder({ cart, coupons = [], card, city, weightKg }) {
    if (cart.isEmpty()) throw new Error('Cannot place an order with an empty cart');

    // 1. ADIM — Her satır için stok rezerve et. Ortada hata olursa,
    //          o ana kadar rezerve edilenleri geri serbest bırak.
    const reserved = [];
    try {
      for (const line of cart.items) {
        this.inventory.reserveStock(line.product.id, line.quantity);
        reserved.push({ productId: line.product.id, quantity: line.quantity });
      }
    } catch (err) {
      reserved.forEach((r) => this.inventory.releaseStock(r.productId, r.quantity));
      throw err;
    }

    // 2. ADIM — Kuponları uygula, indirimli toplamı al
    const cartSummary = cart.toJSON();
    const invoice = this.discountEngine.applyCoupons(
      { lines: cartSummary.lines, subtotal: cartSummary.subtotal },
      coupons
    );

    // 3. ADIM — Kargo ücreti hesapla (ücretsiz kargo varsa atla)
    let shippingCost = 0;
    if (!invoice.freeShipping) {
      try {
        shippingCost = await this.shippingService.calculateCost({ city, weightKg });
      } catch (err) {
        reserved.forEach((r) => this.inventory.releaseStock(r.productId, r.quantity));
        throw new Error(`Shipping failed: ${err.message}`);
      }
    }

    const grandTotal = Math.round((invoice.finalTotal + shippingCost) * 100) / 100;

    // 4. ADIM — Karttan tutarı çek. Başarısız olursa stokları geri ver.
    let paymentResult;
    try {
      paymentResult = await this.paymentService.charge(card, grandTotal);
    } catch (err) {
      reserved.forEach((r) => this.inventory.releaseStock(r.productId, r.quantity));
      throw new Error(`Payment failed: ${err.message}`);
    }

    // 5. ADIM — Rezervasyonları onayla, ürünler gerçekten depodan çıksın
    reserved.forEach((r) => this.inventory.confirmReservation(r.productId, r.quantity));

    const order = {
      orderId: `ORD-${this.nextOrderId++}`,
      status: 'CONFIRMED',
      invoice,
      shippingCost,
      grandTotal,
      transactionId: paymentResult.transactionId,
      city,
    };
    return order;
  }
}

module.exports = OrderService;
