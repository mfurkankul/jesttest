const Cart = require('./Cart');

describe('Cart', () => {
  let cart;
  const laptop = { id: 'P1', name: 'Laptop', price: 25000 };
  const mouse = { id: 'P2', name: 'Mouse', price: 250 };
  const book = { id: 'P3', name: 'Book', price: 120 };

  beforeEach(() => {
    cart = new Cart();
  });

  describe('initial state', () => {
    test('should start empty', () => {
      expect(cart.isEmpty()).toBe(true);
      expect(cart.items).toHaveLength(0);
    });

    test('should have a subtotal of 0 when empty', () => {
      expect(cart.getSubtotal()).toBe(0);
    });

    test('should report zero item count when empty', () => {
      expect(cart.getItemCount()).toBe(0);
    });
  });

  describe('addItem', () => {
    test('should add a single product to the cart', () => {
      cart.addItem(laptop, 1);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0]).toEqual({ product: laptop, quantity: 1 });
    });

    test('should increase quantity when same product is added twice', () => {
      cart.addItem(laptop, 1);
      cart.addItem(laptop, 2);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(3);
    });

    test('should keep different products as separate lines', () => {
      cart.addItem(laptop, 1);
      cart.addItem(mouse, 2);
      expect(cart.items).toHaveLength(2);
    });

    test('should default quantity to 1 when not provided', () => {
      cart.addItem(book);
      expect(cart.items[0].quantity).toBe(1);
    });

    test.each([
      [0,    'zero quantity'],
      [-1,   'negative quantity'],
      [1.5,  'fractional quantity'],
      ['2',  'string quantity'],
      [null, 'null quantity'],
    ])('should throw when adding with %s (%s)', (badQuantity) => {
      expect(() => cart.addItem(laptop, badQuantity)).toThrow(
        /Quantity must be a positive integer/
      );
    });

    test('should throw when product is missing', () => {
      expect(() => cart.addItem(null, 1)).toThrow('Product is required');
      expect(() => cart.addItem(undefined, 1)).toThrow('Product is required');
    });
  });

  describe('removeItem', () => {
    test('should remove an existing item from the cart', () => {
      cart.addItem(laptop, 1);
      cart.addItem(mouse, 3);
      cart.removeItem('P1');
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].product.id).toBe('P2');
    });

    test('should throw when removing a product that is not in the cart', () => {
      expect(() => cart.removeItem('GHOST')).toThrow('Product GHOST not in cart');
    });
  });

  describe('updateQuantity', () => {
    beforeEach(() => {
      cart.addItem(laptop, 1);
    });

    test('should set quantity to a positive integer', () => {
      cart.updateQuantity('P1', 5);
      expect(cart.items[0].quantity).toBe(5);
    });

    test('should remove the line when quantity is set to 0', () => {
      cart.updateQuantity('P1', 0);
      expect(cart.isEmpty()).toBe(true);
    });

    test('should throw when product is not in cart', () => {
      expect(() => cart.updateQuantity('GHOST', 1)).toThrow('not in cart');
    });

    test('should throw on negative quantity', () => {
      expect(() => cart.updateQuantity('P1', -1)).toThrow(
        'Quantity must be a non-negative integer'
      );
    });
  });

  describe('totals', () => {
    test('should compute subtotal across multiple lines', () => {
      cart.addItem(laptop, 1);  // 25000
      cart.addItem(mouse, 2);   // 500
      cart.addItem(book, 3);    // 360
      expect(cart.getSubtotal()).toBe(25860);
    });

    test('should compute item count across multiple lines', () => {
      cart.addItem(laptop, 1);
      cart.addItem(mouse, 2);
      cart.addItem(book, 3);
      expect(cart.getItemCount()).toBe(6);
    });
  });

  describe('clear', () => {
    test('should empty the cart', () => {
      cart.addItem(laptop, 1);
      cart.addItem(mouse, 2);
      cart.clear();
      expect(cart.isEmpty()).toBe(true);
      expect(cart.getSubtotal()).toBe(0);
    });
  });

  describe('toJSON serialization', () => {
    test('should return a serializable summary of the cart', () => {
      cart.addItem(laptop, 1);
      cart.addItem(mouse, 2);

      const json = cart.toJSON();
      expect(json.itemCount).toBe(3);
      expect(json.subtotal).toBe(25500);
      expect(json.lines).toHaveLength(2);
      expect(json.lines[0]).toMatchObject({
        productId: 'P1',
        quantity: 1,
        lineTotal: 25000,
      });
    });
  });
});
