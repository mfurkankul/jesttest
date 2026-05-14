/**
 * ShippingService — Dış kargo ücreti API'sini saran servis.
 *
 * Şehir bilgisine göre kg başına ücret bilgisini bir API'den çeker,
 * ağırlıkla çarpıp toplam ücreti üretir. 10 kg üzeri paketlere
 * ek 25 TL ağır paket ek ücreti uygulanır.
 *
 * Testlerde axios mock'landığı için gerçek HTTP isteği yapılmaz.
 *
 * Modül sahibi: Muzaffer Furkan Kul
 */
const axios = require('axios');

const RATES_URL = 'https://shipping-rates.example.com/rates';

class ShippingService {
  async calculateCost({ city, weightKg }) {
    if (!city) throw new Error('city is required');
    if (typeof weightKg !== 'number' || weightKg <= 0) {
      throw new Error('weightKg must be a positive number');
    }

    const response = await axios.get(RATES_URL, { params: { city } });
    const rate = response.data.ratePerKg;
    if (typeof rate !== 'number') {
      throw new Error(`No shipping rate available for city: ${city}`);
    }

    const baseCost = rate * weightKg;
    const surcharge = weightKg > 10 ? 25 : 0;
    return Math.round((baseCost + surcharge) * 100) / 100;
  }

  async trackOrder(trackingNumber) {
    const response = await axios.get(
      `https://shipping-rates.example.com/track/${trackingNumber}`
    );
    return response.data;
  }
}

module.exports = { ShippingService, RATES_URL };
