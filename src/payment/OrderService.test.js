/**
 * OrderService testleri — Orkestrasyon mantığını test eder.
 *
 * Tüm bağımlılıklar (inventory, discountEngine, paymentService,
 * shippingService) jest.fn() ile sahte spy'larla değiştirilir. Bu sayede
 * OrderService'in tek başına davranışını izole olarak test ederiz —
 * "doğru fonksiyonu doğru parametrelerle çağırıyor mu?",
 * "hata olunca rollback yapıyor mu?" gibi sorulara cevap arar.
 *
 * Gerçek Cart ve Inventory sınıfları integration.test.js'de kullanılır.
 */
const OrderService = require('./OrderService');

const makeCart = (items, subtotal) => ({
  items,
  isEmpty: () => items.length === 0,
  toJSON: () => ({
    itemCount: items.reduce((s, l) => s + l.quantity, 0),
    subtotal,
    lines: items.map((l) => ({
      productId: l.product.id,
      name: l.product.name,
      price: l.product.price,
      quantity: l.quantity,
      lineTotal: l.product.price * l.quantity,
    })),
  }),
});

describe('OrderService', () => {
  let inventory, discountEngine, paymentService, shippingService, orderService;

  beforeEach(() => {
    inventory = {
      reserveStock: jest.fn(),
      releaseStock: jest.fn(),
      confirmReservation: jest.fn(),
    };
    discountEngine = {
      applyCoupons: jest.fn().mockReturnValue({
        subtotal: 1000,
        totalDiscount: 100,
        finalTotal: 900,
        freeShipping: false,
        appliedCoupons: ['SAVE10'],
        breakdown: [],
      }),
    };
    paymentService = {
      charge: jest.fn().mockResolvedValue({
        success: true,
        transactionId: 'TXN-OK',
        attempt: 1,
        amount: 950,
        currency: 'TRY',
      }),
    };
    shippingService = {
      calculateCost: jest.fn().mockResolvedValue(50),
    };
    orderService = new OrderService({
      inventory,
      discountEngine,
      paymentService,
      shippingService,
    });
  });

  test('should complete a successful order flow end-to-end', async () => {
    const cart = makeCart(
      [{ product: { id: 'P1', name: 'Laptop', price: 1000 }, quantity: 1 }],
      1000
    );

    const order = await orderService.placeOrder({
      cart,
      coupons: [],
      card: { number: '4242424242424242', expiry: '12/30', cvv: '123' },
      city: 'Istanbul',
      weightKg: 2,
    });

    expect(order.status).toBe('CONFIRMED');
    expect(order.orderId).toMatch(/ORD-\d+/);
    expect(order.grandTotal).toBe(950);
    expect(order.transactionId).toBe('TXN-OK');

    expect(inventory.reserveStock).toHaveBeenCalledWith('P1', 1);
    expect(shippingService.calculateCost).toHaveBeenCalledWith({
      city: 'Istanbul',
      weightKg: 2,
    });
    expect(paymentService.charge).toHaveBeenCalledWith(expect.any(Object), 950);
    expect(inventory.confirmReservation).toHaveBeenCalledWith('P1', 1);
    expect(inventory.releaseStock).not.toHaveBeenCalled();
  });

  test('should skip shipping calculation when invoice has freeShipping=true', async () => {
    discountEngine.applyCoupons.mockReturnValueOnce({
      subtotal: 1000,
      totalDiscount: 0,
      finalTotal: 1000,
      freeShipping: true,
      appliedCoupons: ['FREESHIP'],
      breakdown: [],
    });
    const cart = makeCart(
      [{ product: { id: 'P1', name: 'X', price: 1000 }, quantity: 1 }],
      1000
    );

    const order = await orderService.placeOrder({
      cart,
      coupons: [],
      card: { number: '4242424242424242', expiry: '12/30', cvv: '123' },
      city: 'Bursa',
      weightKg: 1,
    });

    expect(shippingService.calculateCost).not.toHaveBeenCalled();
    expect(order.shippingCost).toBe(0);
    expect(order.grandTotal).toBe(1000);
  });

  test('should release reserved stock if payment fails (rollback)', async () => {
    paymentService.charge.mockRejectedValue(new Error('Card declined'));
    const cart = makeCart(
      [{ product: { id: 'P1', name: 'X', price: 1000 }, quantity: 1 }],
      1000
    );

    await expect(
      orderService.placeOrder({
        cart,
        coupons: [],
        card: { number: '4242424242424242', expiry: '12/30', cvv: '123' },
        city: 'Istanbul',
        weightKg: 2,
      })
    ).rejects.toThrow(/Payment failed/);

    expect(inventory.releaseStock).toHaveBeenCalledWith('P1', 1);
    expect(inventory.confirmReservation).not.toHaveBeenCalled();
  });

  test('should release reserved stock if shipping calculation fails', async () => {
    shippingService.calculateCost.mockRejectedValue(new Error('Unknown city'));
    const cart = makeCart(
      [{ product: { id: 'P1', name: 'X', price: 1000 }, quantity: 1 }],
      1000
    );

    await expect(
      orderService.placeOrder({
        cart,
        coupons: [],
        card: { number: '4242424242424242', expiry: '12/30', cvv: '123' },
        city: 'UnknownTown',
        weightKg: 2,
      })
    ).rejects.toThrow(/Shipping failed/);

    expect(inventory.releaseStock).toHaveBeenCalledWith('P1', 1);
    expect(paymentService.charge).not.toHaveBeenCalled();
  });

  test('should release all reserved lines when one mid-cart reservation fails', async () => {
    inventory.reserveStock
      .mockImplementationOnce(() => 5)  // P1 succeeds
      .mockImplementationOnce(() => {   // P2 fails
        throw new Error('Insufficient stock for P2');
      });

    const cart = makeCart(
      [
        { product: { id: 'P1', name: 'A', price: 100 }, quantity: 1 },
        { product: { id: 'P2', name: 'B', price: 200 }, quantity: 5 },
      ],
      1100
    );

    await expect(
      orderService.placeOrder({
        cart,
        coupons: [],
        card: { number: '4242424242424242', expiry: '12/30', cvv: '123' },
        city: 'Istanbul',
        weightKg: 1,
      })
    ).rejects.toThrow(/Insufficient stock/);

    // P1 listede rezerve edildi, P2 başarısız oldu → P1'in serbest bırakılması şart
    expect(inventory.releaseStock).toHaveBeenCalledWith('P1', 1);
  });

  test('should reject an empty cart before doing anything', async () => {
    const cart = makeCart([], 0);
    await expect(
      orderService.placeOrder({
        cart,
        coupons: [],
        card: { number: '4242424242424242', expiry: '12/30', cvv: '123' },
        city: 'Istanbul',
        weightKg: 1,
      })
    ).rejects.toThrow(/empty cart/);
    expect(inventory.reserveStock).not.toHaveBeenCalled();
    expect(paymentService.charge).not.toHaveBeenCalled();
  });

  test('should produce sequential order ids', async () => {
    const cart = makeCart(
      [{ product: { id: 'P1', name: 'X', price: 1000 }, quantity: 1 }],
      1000
    );
    const inputs = {
      cart,
      coupons: [],
      card: { number: '4242424242424242', expiry: '12/30', cvv: '123' },
      city: 'Istanbul',
      weightKg: 1,
    };

    const o1 = await orderService.placeOrder(inputs);
    const o2 = await orderService.placeOrder(inputs);
    expect(o1.orderId).toBe('ORD-1');
    expect(o2.orderId).toBe('ORD-2');
  });
});
