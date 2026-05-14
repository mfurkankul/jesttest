/**
 * Inventory — Ürünlerin depodaki ve rezerve edilmiş stoklarını takip eder.
 *
 * İki ayrı rakam tutar:
 *   stock     → depoda fiziksel olarak bulunan miktar
 *   reserved  → şu anda biri tarafından sepete atılıp ödenmemiş miktar
 *
 * Bu ayrım sayesinde iki kullanıcı aynı son ürünü almaya çalışırsa
 * ikincisine "stok yok" hatası verilir (race condition önlemi).
 *
 * Modül sahibi: Kerem Özalay
 */
class Inventory {
  constructor(initialStock = {}) {
    this.stock = { ...initialStock };
    this.reserved = {};
  }

  checkStock(productId) {
    const total = this.stock[productId] || 0;
    const reserved = this.reserved[productId] || 0;
    return total - reserved;
  }

  reserveStock(productId, quantity) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('Quantity must be a positive integer');
    }
    const available = this.checkStock(productId);
    if (available < quantity) {
      throw new Error(
        `Insufficient stock for ${productId}: requested ${quantity}, available ${available}`
      );
    }
    this.reserved[productId] = (this.reserved[productId] || 0) + quantity;
    return this.checkStock(productId);
  }

  releaseStock(productId, quantity) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('Quantity must be a positive integer');
    }
    const currentReserved = this.reserved[productId] || 0;
    if (currentReserved < quantity) {
      throw new Error(
        `Cannot release ${quantity} of ${productId}: only ${currentReserved} reserved`
      );
    }
    this.reserved[productId] = currentReserved - quantity;
    return this.checkStock(productId);
  }

  restock(productId, quantity) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('Quantity must be a positive integer');
    }
    this.stock[productId] = (this.stock[productId] || 0) + quantity;
    return this.checkStock(productId);
  }

  confirmReservation(productId, quantity) {
    const currentReserved = this.reserved[productId] || 0;
    if (currentReserved < quantity) {
      throw new Error(`No reservation to confirm for ${productId}`);
    }
    this.stock[productId] -= quantity;
    this.reserved[productId] -= quantity;
    return this.checkStock(productId);
  }
}

module.exports = Inventory;
