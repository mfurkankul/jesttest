/**
 * PaymentService — Üçüncü parti ödeme sağlayıcısını saran servis.
 *
 * Gerçek hayatta bu sınıf iyzico, Stripe gibi gerçek bir ödeme gateway'ine
 * HTTP istekleri atardı. Bu projede sahte bir URL'e axios ile çağrı yapıyoruz;
 * testlerde axios mock'landığı için gerçek bir ağ trafiği oluşmaz.
 *
 * Önemli özellikler:
 *   - Luhn algoritması ile kart numarası doğrulama
 *   - Geçici hatalarda otomatik retry (yeniden deneme)
 *   - 4xx hatalarında retry YAPILMAZ (kart reddedildi)
 *   - 5xx ve ağ hatalarında retry YAPILIR (geçici sorun)
 *
 * Modül sahibi: Muzaffer Furkan Kul
 */
const axios = require('axios');

const GATEWAY_URL = 'https://payment-gateway.example.com';

function isLuhnValid(cardNumber) {
  const digits = String(cardNumber).replace(/\D/g, '').split('').map(Number);
  if (digits.length < 12) return false;
  let sum = 0;
  for (let i = digits.length - 1, alt = false; i >= 0; i--, alt = !alt) {
    let d = digits[i];
    if (alt) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return sum % 10 === 0;
}

class PaymentService {
  constructor({ retries = 2, timeoutMs = 5000 } = {}) {
    this.retries = retries;
    this.timeoutMs = timeoutMs;
  }

  validateCard(card) {
    if (!card || !card.number || !card.expiry || !card.cvv) {
      throw new Error('Invalid card payload');
    }
    if (!isLuhnValid(card.number)) {
      throw new Error('Card number failed Luhn check');
    }
    return true;
  }

  async charge(card, amount, currency = 'TRY') {
    this.validateCard(card);
    if (typeof amount !== 'number' || amount <= 0) {
      throw new Error('Amount must be a positive number');
    }

    let lastError;
    for (let attempt = 0; attempt <= this.retries; attempt++) {
      try {
        const response = await axios.post(
          `${GATEWAY_URL}/charge`,
          { cardLast4: String(card.number).slice(-4), amount, currency },
          { timeout: this.timeoutMs }
        );
        return {
          success: true,
          transactionId: response.data.transactionId,
          attempt: attempt + 1,
          amount,
          currency,
        };
      } catch (err) {
        lastError = err;
        if (err.response && err.response.status >= 400 && err.response.status < 500) {
          // Client (4xx) hataları retry edilmez — kart reddedildiyse tekrar denemek anlamsız
          throw new Error(
            `Payment declined: ${err.response.data?.reason || err.message}`
          );
        }
      }
    }
    throw new Error(`Payment failed after ${this.retries + 1} attempts: ${lastError.message}`);
  }

  async refund(transactionId) {
    if (!transactionId) throw new Error('transactionId is required');
    const response = await axios.post(`${GATEWAY_URL}/refund`, { transactionId });
    return { success: true, refundId: response.data.refundId };
  }
}

module.exports = { PaymentService, isLuhnValid, GATEWAY_URL };
