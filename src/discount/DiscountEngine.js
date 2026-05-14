/**
 * DiscountEngine — Sepete kuponları uygulayıp fatura objesi üretir.
 *
 * Beklenen sepet yapısı:
 *   { lines: [{ productId, name, price, quantity, category? }], subtotal }
 *
 * Sonuçta dönen fatura objesi şu alanları içerir:
 *   subtotal       → indirim öncesi tutar
 *   totalDiscount  → uygulanan toplam indirim
 *   finalTotal     → ödenecek tutar (asla negatif olmaz)
 *   freeShipping   → kargo ücretsiz mi
 *   appliedCoupons → uygulanan kupon kodlarının listesi
 *   breakdown      → her kupon ayrı ayrı ne kadar düştü
 *
 * Modül sahibi: Atakan Ergitürk
 */
const { COUPON_TYPES } = require('./Coupon');

// Para hesaplarını 2 ondalık basamağa yuvarlar — kuruş hassasiyeti için
const round2 = (n) => Math.round(n * 100) / 100;

class DiscountEngine {
  /**
   * Tek bir kuponun katacağı indirim tutarını hesaplar.
   * Kupon uygulanabilir değilse (süresi geçmiş, min sepet tutmadı vs.) 0 döner.
   */
  computeDiscount(cart, coupon, now = new Date()) {
    if (!cart || !Array.isArray(cart.lines)) {
      throw new Error('Cart with lines is required');
    }
    if (coupon.isExpired(now)) return 0;
    if (cart.subtotal < coupon.minBasket) return 0;

    switch (coupon.type) {
      case COUPON_TYPES.PERCENTAGE:
        return round2((cart.subtotal * coupon.value) / 100);

      case COUPON_TYPES.FIXED_AMOUNT:
        return Math.min(coupon.value, cart.subtotal);

      case COUPON_TYPES.CATEGORY_PERCENTAGE: {
        const eligible = cart.lines
          .filter((l) => l.category === coupon.category)
          .reduce((s, l) => s + l.price * l.quantity, 0);
        return round2((eligible * coupon.value) / 100);
      }

      case COUPON_TYPES.BUY_X_GET_Y: {
        return cart.lines.reduce((total, line) => {
          const cycle = coupon.buyQty + coupon.getQty;
          const freeUnits = Math.floor(line.quantity / cycle) * coupon.getQty;
          return total + freeUnits * line.price;
        }, 0);
      }

      case COUPON_TYPES.FREE_SHIPPING:
        return 0;

      default:
        return 0;
    }
  }

  /**
   * Bir veya daha fazla kuponu uygular, fatura objesi döner.
   * - Aynı kupon kodu birden fazla kez verilirse hata fırlatır.
   * - Kuponlardan herhangi biri combinable=false ise YALNIZCA o kupon uygulanır.
   * - Aksi halde tüm geçerli kuponlar üst üste binerek toplanır.
   */
  applyCoupons(cart, coupons = []) {
    if (!cart || !Array.isArray(cart.lines)) {
      throw new Error('Cart with lines is required');
    }
    const codes = coupons.map((c) => c.code);
    const dupes = codes.filter((c, i) => codes.indexOf(c) !== i);
    if (dupes.length) {
      throw new Error(`Duplicate coupon codes: ${dupes.join(', ')}`);
    }

    const nonCombinable = coupons.find((c) => !c.combinable);
    const activeCoupons = nonCombinable ? [nonCombinable] : coupons;

    const breakdown = activeCoupons
      .map((c) => ({
        code: c.code,
        type: c.type,
        discount: this.computeDiscount(cart, c),
        freeShipping: c.type === COUPON_TYPES.FREE_SHIPPING && !c.isExpired(),
      }))
      .filter((b) => b.discount > 0 || b.freeShipping);

    const totalDiscount = breakdown.reduce((s, b) => s + b.discount, 0);
    const finalTotal = Math.max(0, round2(cart.subtotal - totalDiscount));
    const freeShipping = breakdown.some((b) => b.freeShipping);

    return {
      subtotal: round2(cart.subtotal),
      totalDiscount: round2(totalDiscount),
      finalTotal,
      freeShipping,
      appliedCoupons: breakdown.map((b) => b.code),
      breakdown,
    };
  }
}

module.exports = DiscountEngine;
