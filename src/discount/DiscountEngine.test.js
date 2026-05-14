const DiscountEngine = require('./DiscountEngine');
const { Coupon, COUPON_TYPES } = require('./Coupon');

const buildCart = (lines) => ({
  lines,
  subtotal: lines.reduce((s, l) => s + l.price * l.quantity, 0),
});

describe('DiscountEngine', () => {
  let engine;

  beforeEach(() => {
    engine = new DiscountEngine();
  });

  // ─────────────────────────────────────────────────────────────────────
  // YÜZDE İNDİRİM KUPONLARI — test.each tablo demosu
  // Tek testte 6 farklı senaryoyu tablo halinde çalıştırır
  // ─────────────────────────────────────────────────────────────────────
  describe('PERCENTAGE coupons (test.each table)', () => {
    test.each`
      subtotal | percent | minBasket | expectedDiscount | scenario
      ${100}   | ${10}   | ${0}      | ${10}            | ${'10% off, no minimum'}
      ${250}   | ${20}   | ${0}      | ${50}            | ${'20% off, no minimum'}
      ${500}   | ${15}   | ${300}    | ${75}            | ${'15% off, minimum reached'}
      ${200}   | ${15}   | ${300}    | ${0}             | ${'15% off, minimum NOT reached'}
      ${1000}  | ${50}   | ${0}      | ${500}           | ${'50% off (half price)'}
      ${99.99} | ${10}   | ${0}      | ${10}            | ${'rounding edge case'}
    `(
      'subtotal=$subtotal with $percent% (min $minBasket) → discount $expectedDiscount [$scenario]',
      ({ subtotal, percent, minBasket, expectedDiscount }) => {
        const cart = buildCart([
          { productId: 'X', name: 'Item', price: subtotal, quantity: 1 },
        ]);
        const coupon = new Coupon({
          code: 'PCT',
          type: COUPON_TYPES.PERCENTAGE,
          value: percent,
          minBasket,
        });
        expect(engine.computeDiscount(cart, coupon)).toBeCloseTo(
          expectedDiscount,
          2
        );
      }
    );
  });

  // ─────────────────────────────────────────────────────────────────────
  // SABİT TUTAR KUPONLARI (FIXED_AMOUNT)
  // ─────────────────────────────────────────────────────────────────────
  describe('FIXED_AMOUNT coupons', () => {
    test('should subtract a fixed amount from subtotal', () => {
      const cart = buildCart([
        { productId: 'A', name: 'Item', price: 200, quantity: 1 },
      ]);
      const coupon = new Coupon({
        code: 'SAVE50',
        type: COUPON_TYPES.FIXED_AMOUNT,
        value: 50,
      });
      expect(engine.computeDiscount(cart, coupon)).toBe(50);
    });

    test('should not let discount exceed subtotal', () => {
      const cart = buildCart([
        { productId: 'A', name: 'Item', price: 30, quantity: 1 },
      ]);
      const coupon = new Coupon({
        code: 'SAVE100',
        type: COUPON_TYPES.FIXED_AMOUNT,
        value: 100,
      });
      expect(engine.computeDiscount(cart, coupon)).toBe(30);
    });
  });

  // ─────────────────────────────────────────────────────────────────────
  // KATEGORİ BAZLI YÜZDE KUPONLARI
  // (Örn: "Sadece elektronik ürünlere %15 indirim")
  // ─────────────────────────────────────────────────────────────────────
  describe('CATEGORY_PERCENTAGE coupons', () => {
    test('should only discount items of the matching category', () => {
      const cart = buildCart([
        { productId: 'L', name: 'Laptop', price: 1000, quantity: 1, category: 'electronics' },
        { productId: 'B', name: 'Book',   price: 100,  quantity: 2, category: 'books'       },
      ]);
      const coupon = new Coupon({
        code: 'TECH15',
        type: COUPON_TYPES.CATEGORY_PERCENTAGE,
        value: 15,
        category: 'electronics',
      });
      expect(engine.computeDiscount(cart, coupon)).toBe(150);
    });

    test('should give zero discount if no matching category items exist', () => {
      const cart = buildCart([
        { productId: 'B', name: 'Book', price: 100, quantity: 1, category: 'books' },
      ]);
      const coupon = new Coupon({
        code: 'TECH15',
        type: COUPON_TYPES.CATEGORY_PERCENTAGE,
        value: 15,
        category: 'electronics',
      });
      expect(engine.computeDiscount(cart, coupon)).toBe(0);
    });
  });

  // ─────────────────────────────────────────────────────────────────────
  // "X AL Y BEDAVA" KUPONLARI (Örn: 2 al 1 bedava)
  // ─────────────────────────────────────────────────────────────────────
  describe('BUY_X_GET_Y coupons', () => {
    test('should make the Y cheapest units free per cycle (buy 2 get 1)', () => {
      const cart = buildCart([
        { productId: 'B', name: 'Book', price: 100, quantity: 6 },
      ]);
      const coupon = new Coupon({
        code: '2PLUS1',
        type: COUPON_TYPES.BUY_X_GET_Y,
        value: 0,
        buyQty: 2,
        getQty: 1,
      });
      // 6 ürün, döngü = 3 (2 al + 1 bedava) → 2 bedava ürün → 200 TL indirim
      expect(engine.computeDiscount(cart, coupon)).toBe(200);
    });

    test('should not apply if quantity below cycle size', () => {
      const cart = buildCart([
        { productId: 'B', name: 'Book', price: 100, quantity: 2 },
      ]);
      const coupon = new Coupon({
        code: '2PLUS1',
        type: COUPON_TYPES.BUY_X_GET_Y,
        value: 0,
        buyQty: 2,
        getQty: 1,
      });
      expect(engine.computeDiscount(cart, coupon)).toBe(0);
    });
  });

  // ─────────────────────────────────────────────────────────────────────
  // SON KULLANMA TARİHİ KONTROLÜ
  // ─────────────────────────────────────────────────────────────────────
  describe('expired coupons', () => {
    test('should return 0 discount when coupon is expired', () => {
      const cart = buildCart([
        { productId: 'A', name: 'Item', price: 500, quantity: 1 },
      ]);
      const expired = new Coupon({
        code: 'OLD',
        type: COUPON_TYPES.PERCENTAGE,
        value: 25,
        expiresAt: '2020-01-01',
      });
      expect(engine.computeDiscount(cart, expired)).toBe(0);
    });

    test('should apply when checked before expiry date', () => {
      const cart = buildCart([
        { productId: 'A', name: 'Item', price: 500, quantity: 1 },
      ]);
      const summerOnly = new Coupon({
        code: 'SUMMER',
        type: COUPON_TYPES.PERCENTAGE,
        value: 25,
        expiresAt: '2030-09-01',
      });
      expect(engine.computeDiscount(cart, summerOnly)).toBe(125);
    });
  });

  // ─────────────────────────────────────────────────────────────────────
  // BİRDEN FAZLA KUPONUN UYGULANMASI (orkestrasyon)
  // - Birleştirilebilir kuponlar üst üste biner
  // - combinable=false olan kupon diğerlerini iptal eder
  // ─────────────────────────────────────────────────────────────────────
  describe('applyCoupons — orchestration', () => {
    const cart = buildCart([
      { productId: 'L', name: 'Laptop', price: 1000, quantity: 1, category: 'electronics' },
      { productId: 'M', name: 'Mouse',  price: 100,  quantity: 2, category: 'electronics' },
    ]);

    test('should stack combinable coupons', () => {
      const pct = new Coupon({
        code: 'TEN',
        type: COUPON_TYPES.PERCENTAGE,
        value: 10,
      });
      const fixed = new Coupon({
        code: 'FIFTY',
        type: COUPON_TYPES.FIXED_AMOUNT,
        value: 50,
      });
      const invoice = engine.applyCoupons(cart, [pct, fixed]);
      expect(invoice.totalDiscount).toBe(170); // %10 (120) + 50 TL = 170
      expect(invoice.finalTotal).toBe(1030);
      expect(invoice.appliedCoupons).toEqual(['TEN', 'FIFTY']);
    });

    test('should keep only the non-combinable coupon when one is exclusive', () => {
      const exclusive = new Coupon({
        code: 'BLACKFRIDAY',
        type: COUPON_TYPES.PERCENTAGE,
        value: 40,
        combinable: false,
      });
      const stackable = new Coupon({
        code: 'TEN',
        type: COUPON_TYPES.PERCENTAGE,
        value: 10,
      });
      const invoice = engine.applyCoupons(cart, [exclusive, stackable]);
      expect(invoice.appliedCoupons).toEqual(['BLACKFRIDAY']);
      expect(invoice.totalDiscount).toBe(480);
    });

    test('should activate free shipping flag when applicable', () => {
      const freeShip = new Coupon({
        code: 'FREESHIP',
        type: COUPON_TYPES.FREE_SHIPPING,
        value: 0,
      });
      const invoice = engine.applyCoupons(cart, [freeShip]);
      expect(invoice.freeShipping).toBe(true);
    });

    test('should reject duplicate coupon codes', () => {
      const c = new Coupon({
        code: 'SAME',
        type: COUPON_TYPES.PERCENTAGE,
        value: 10,
      });
      const dup = new Coupon({
        code: 'SAME',
        type: COUPON_TYPES.PERCENTAGE,
        value: 5,
      });
      expect(() => engine.applyCoupons(cart, [c, dup])).toThrow(
        /Duplicate coupon codes/
      );
    });

    test('should never produce a negative final total', () => {
      const huge = new Coupon({
        code: 'BIGSAVE',
        type: COUPON_TYPES.FIXED_AMOUNT,
        value: 99999,
      });
      const invoice = engine.applyCoupons(cart, [huge]);
      expect(invoice.finalTotal).toBe(0);
    });
  });

  // ─────────────────────────────────────────────────────────────────────
  // SNAPSHOT TESTLERİ — Fatura objesinin "fotoğrafı"
  // İlk çalıştırmada __snapshots__/ klasörüne kaydedilir;
  // sonraki çalıştırmalarda otomatik karşılaştırılır
  // ─────────────────────────────────────────────────────────────────────
  describe('invoice snapshot', () => {
    test('should produce a stable invoice for a known scenario', () => {
      const cart = buildCart([
        { productId: 'L', name: 'Laptop', price: 1000, quantity: 1, category: 'electronics' },
        { productId: 'B', name: 'Book',   price: 50,   quantity: 4, category: 'books'       },
      ]);
      const techDiscount = new Coupon({
        code: 'TECH15',
        type: COUPON_TYPES.CATEGORY_PERCENTAGE,
        value: 15,
        category: 'electronics',
      });
      const flat = new Coupon({
        code: 'SAVE20',
        type: COUPON_TYPES.FIXED_AMOUNT,
        value: 20,
      });

      const invoice = engine.applyCoupons(cart, [techDiscount, flat]);
      expect(invoice).toMatchSnapshot();
    });

    test('should produce a stable invoice when only free shipping applies', () => {
      const cart = buildCart([
        { productId: 'A', name: 'Item', price: 250, quantity: 2 },
      ]);
      const freeShip = new Coupon({
        code: 'FREESHIP',
        type: COUPON_TYPES.FREE_SHIPPING,
        value: 0,
      });
      const invoice = engine.applyCoupons(cart, [freeShip]);
      expect(invoice).toMatchSnapshot();
    });
  });
});
