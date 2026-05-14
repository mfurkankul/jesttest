/**
 * Cart — Adet bazlı satırlardan oluşan alışveriş sepeti.
 *
 * Sepete ürün ekleme/çıkarma, miktar güncelleme, toplam hesaplama
 * gibi işlemleri yönetir. Aynı üründen iki kez eklenirse satır
 * tekrarı yerine mevcut satırın adetini artırır.
 *
 * Modül sahibi: Kerem Özalay
 */
class Cart {
  constructor() {
    this.items = [];
  }

  addItem(product, quantity = 1) {
    if (!product || typeof product !== 'object') {
      throw new Error('Product is required');
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('Quantity must be a positive integer');
    }

    const existing = this.items.find((item) => item.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
      return existing;
    }

    const line = { product, quantity };
    this.items.push(line);
    return line;
  }

  removeItem(productId) {
    const idx = this.items.findIndex((item) => item.product.id === productId);
    if (idx === -1) {
      throw new Error(`Product ${productId} not in cart`);
    }
    return this.items.splice(idx, 1)[0];
  }

  updateQuantity(productId, quantity) {
    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new Error('Quantity must be a non-negative integer');
    }
    const line = this.items.find((item) => item.product.id === productId);
    if (!line) {
      throw new Error(`Product ${productId} not in cart`);
    }
    if (quantity === 0) {
      return this.removeItem(productId);
    }
    line.quantity = quantity;
    return line;
  }

  clear() {
    this.items = [];
  }

  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }

  isEmpty() {
    return this.items.length === 0;
  }

  toJSON() {
    return {
      itemCount: this.getItemCount(),
      subtotal: this.getSubtotal(),
      lines: this.items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        lineTotal: item.product.price * item.quantity,
      })),
    };
  }
}

module.exports = Cart;
