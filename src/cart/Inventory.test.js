const Inventory = require('./Inventory');

describe('Inventory', () => {
  let inventory;

  beforeEach(() => {
    inventory = new Inventory({ P1: 10, P2: 5, P3: 0 });
  });

  describe('checkStock', () => {
    test('should return the available stock for a known product', () => {
      expect(inventory.checkStock('P1')).toBe(10);
      expect(inventory.checkStock('P2')).toBe(5);
    });

    test('should return 0 for an unknown product', () => {
      expect(inventory.checkStock('GHOST')).toBe(0);
    });

    test('should reflect reserved stock when checking availability', () => {
      inventory.reserveStock('P1', 3);
      expect(inventory.checkStock('P1')).toBe(7);
    });
  });

  describe('reserveStock', () => {
    test('should reduce the available stock by the reserved quantity', () => {
      const remaining = inventory.reserveStock('P1', 4);
      expect(remaining).toBe(6);
    });

    test('should allow reserving the full available quantity', () => {
      const remaining = inventory.reserveStock('P2', 5);
      expect(remaining).toBe(0);
    });

    test('should throw when reserving more than available', () => {
      expect(() => inventory.reserveStock('P1', 11)).toThrow(
        /Insufficient stock/
      );
    });

    test('should throw when reserving from an empty product', () => {
      expect(() => inventory.reserveStock('P3', 1)).toThrow(
        /Insufficient stock/
      );
    });

    test.each([0, -1, 1.5, 'two', null])(
      'should reject invalid quantity %p',
      (badQty) => {
        expect(() => inventory.reserveStock('P1', badQty)).toThrow(
          /positive integer/
        );
      }
    );
  });

  describe('releaseStock', () => {
    test('should release previously reserved quantity', () => {
      inventory.reserveStock('P1', 3);
      const available = inventory.releaseStock('P1', 2);
      expect(available).toBe(9);
    });

    test('should throw when releasing more than reserved', () => {
      inventory.reserveStock('P1', 2);
      expect(() => inventory.releaseStock('P1', 3)).toThrow(
        /Cannot release/
      );
    });
  });

  describe('restock', () => {
    test('should add to the existing stock', () => {
      inventory.restock('P1', 5);
      expect(inventory.checkStock('P1')).toBe(15);
    });

    test('should create a new product entry when product was unknown', () => {
      inventory.restock('NEW', 7);
      expect(inventory.checkStock('NEW')).toBe(7);
    });

    test('should throw on non-positive restock quantity', () => {
      expect(() => inventory.restock('P1', 0)).toThrow(/positive integer/);
      expect(() => inventory.restock('P1', -3)).toThrow(/positive integer/);
    });
  });

  describe('confirmReservation', () => {
    test('should commit reserved stock and reduce total inventory', () => {
      inventory.reserveStock('P1', 4);
      inventory.confirmReservation('P1', 4);
      expect(inventory.stock.P1).toBe(6);
      expect(inventory.reserved.P1).toBe(0);
    });

    test('should throw when nothing is reserved to confirm', () => {
      expect(() => inventory.confirmReservation('P1', 1)).toThrow(
        /No reservation/
      );
    });
  });
});
