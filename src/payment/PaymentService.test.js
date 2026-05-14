/**
 * PaymentService testleri — Jest'in mock'lama yeteneklerini sergiler:
 *   jest.mock                → axios paketini sahte versiyonla değiştirir
 *   mockResolvedValue        → sahte fonksiyon her çağrıda bu objeyi döner
 *   mockRejectedValue        → sahte fonksiyon hata fırlatır
 *   mockResolvedValueOnce    → sadece bir sonraki çağrıyı kontrol eder
 *   toHaveBeenCalledWith     → spy'lar — fonksiyonun nasıl çağrıldığını kontrol
 */
jest.mock('axios');
const axios = require('axios');
const { PaymentService, isLuhnValid } = require('./PaymentService');

const validCard = {
  number: '4242424242424242', // Luhn algoritmasından geçen geçerli test kartı
  expiry: '12/30',
  cvv: '123',
};

describe('PaymentService', () => {
  let service;

  beforeEach(() => {
    service = new PaymentService({ retries: 2 });
    jest.clearAllMocks();
  });

  // ───────────────────────────────────────────────────────────────────
  // Luhn yardımcı fonksiyonu — saf fonksiyon, doğrudan test edilir
  // ───────────────────────────────────────────────────────────────────
  describe('isLuhnValid helper', () => {
    test.each([
      ['4242424242424242', true],
      ['4111111111111111', true],
      ['1234567890123456', false],
      ['0000000000000000', true],
      ['abc', false],
    ])('Luhn(%s) → %s', (cardNumber, expected) => {
      expect(isLuhnValid(cardNumber)).toBe(expected);
    });
  });

  // ───────────────────────────────────────────────────────────────────
  // Kart doğrulama — API'ye gitmeden önceki kontroller
  // ───────────────────────────────────────────────────────────────────
  describe('validateCard', () => {
    test('should accept a Luhn-valid card with all fields present', () => {
      expect(service.validateCard(validCard)).toBe(true);
    });

    test('should throw on a Luhn-invalid card', () => {
      expect(() =>
        service.validateCard({ ...validCard, number: '1234567890123456' })
      ).toThrow(/Luhn/);
    });

    test('should throw on a missing card field', () => {
      expect(() => service.validateCard({ ...validCard, cvv: undefined })).toThrow(
        /Invalid card payload/
      );
    });
  });

  // ───────────────────────────────────────────────────────────────────
  // charge() — sunumun ana mock demosu
  // axios.post mock'lanır, gerçek HTTP isteği yapılmaz
  // ───────────────────────────────────────────────────────────────────
  describe('charge — mocked HTTP gateway', () => {
    test('should resolve with transactionId on a successful charge', async () => {
      axios.post.mockResolvedValue({
        data: { transactionId: 'TXN-001' },
      });

      const result = await service.charge(validCard, 250);

      expect(result).toEqual({
        success: true,
        transactionId: 'TXN-001',
        attempt: 1,
        amount: 250,
        currency: 'TRY',
      });
      expect(axios.post).toHaveBeenCalledTimes(1);
      expect(axios.post).toHaveBeenCalledWith(
        expect.stringContaining('/charge'),
        expect.objectContaining({ amount: 250, currency: 'TRY' }),
        expect.objectContaining({ timeout: 5000 })
      );
    });

    test('should send only the last 4 digits of the card number', async () => {
      axios.post.mockResolvedValue({ data: { transactionId: 'TXN-002' } });
      await service.charge(validCard, 100);
      expect(axios.post).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ cardLast4: '4242' }),
        expect.any(Object)
      );
    });

    test('should retry on transient network error and succeed on second attempt', async () => {
      axios.post
        .mockRejectedValueOnce(new Error('ECONNRESET'))
        .mockResolvedValueOnce({ data: { transactionId: 'TXN-RETRY' } });

      const result = await service.charge(validCard, 500);

      expect(result.transactionId).toBe('TXN-RETRY');
      expect(result.attempt).toBe(2);
      expect(axios.post).toHaveBeenCalledTimes(2);
    });

    test('should fail after exhausting retries', async () => {
      axios.post.mockRejectedValue(new Error('ETIMEDOUT'));

      await expect(service.charge(validCard, 100)).rejects.toThrow(
        /Payment failed after 3 attempts/
      );
      expect(axios.post).toHaveBeenCalledTimes(3); // 1 ilk deneme + 2 retry
    });

    test('should NOT retry on a 4xx client error (declined card)', async () => {
      axios.post.mockRejectedValue({
        response: { status: 402, data: { reason: 'insufficient funds' } },
      });

      await expect(service.charge(validCard, 100)).rejects.toThrow(
        /Payment declined: insufficient funds/
      );
      expect(axios.post).toHaveBeenCalledTimes(1);
    });

    test('should reject before calling the API on invalid amount', async () => {
      await expect(service.charge(validCard, -50)).rejects.toThrow(/positive number/);
      expect(axios.post).not.toHaveBeenCalled();
    });

    test('should reject before calling the API on invalid card', async () => {
      await expect(
        service.charge({ ...validCard, number: '1234567890' }, 50)
      ).rejects.toThrow(/Luhn/);
      expect(axios.post).not.toHaveBeenCalled();
    });
  });

  // ───────────────────────────────────────────────────────────────────
  // refund()
  // ───────────────────────────────────────────────────────────────────
  describe('refund', () => {
    test('should call the refund endpoint and return a refund id', async () => {
      axios.post.mockResolvedValue({ data: { refundId: 'RFD-1' } });
      const result = await service.refund('TXN-1');
      expect(result).toEqual({ success: true, refundId: 'RFD-1' });
      expect(axios.post).toHaveBeenCalledWith(
        expect.stringContaining('/refund'),
        { transactionId: 'TXN-1' }
      );
    });

    test('should reject when no transactionId is given', async () => {
      await expect(service.refund(null)).rejects.toThrow('transactionId is required');
    });
  });
});
