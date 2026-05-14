/**
 * Coupon — Kupon türleri ve kupon nesnesi.
 *
 * Desteklenen kupon türleri:
 *   PERCENTAGE          → tüm sepete % indirim
 *   FIXED_AMOUNT        → sabit TL düşer
 *   BUY_X_GET_Y         → "2 al 1 bedava" gibi
 *   CATEGORY_PERCENTAGE → sadece eşleşen kategoriye %
 *   FREE_SHIPPING       → kargo ücretsiz
 *
 * Kuponun minBasket (minimum sepet), expiresAt (son kullanma) ve
 * combinable (diğer kuponlarla birleşebilir mi?) gibi alanları vardır.
 *
 * Modül sahibi: Atakan Ergitürk
 */
const COUPON_TYPES = Object.freeze({
  PERCENTAGE: 'PERCENTAGE',
  FIXED_AMOUNT: 'FIXED_AMOUNT',
  BUY_X_GET_Y: 'BUY_X_GET_Y',
  CATEGORY_PERCENTAGE: 'CATEGORY_PERCENTAGE',
  FREE_SHIPPING: 'FREE_SHIPPING',
});

class Coupon {
  constructor({
    code,
    type,
    value,
    minBasket = 0,
    category = null,
    buyQty = null,
    getQty = null,
    expiresAt = null,
    combinable = true,
  }) {
    if (!code) throw new Error('Coupon code is required');
    if (!Object.values(COUPON_TYPES).includes(type)) {
      throw new Error(`Unknown coupon type: ${type}`);
    }
    this.code = code;
    this.type = type;
    this.value = value;
    this.minBasket = minBasket;
    this.category = category;
    this.buyQty = buyQty;
    this.getQty = getQty;
    this.expiresAt = expiresAt ? new Date(expiresAt) : null;
    this.combinable = combinable;
  }

  isExpired(now = new Date()) {
    if (!this.expiresAt) return false;
    return now > this.expiresAt;
  }
}

module.exports = { Coupon, COUPON_TYPES };
