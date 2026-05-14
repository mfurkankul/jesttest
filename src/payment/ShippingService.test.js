jest.mock('axios');
const axios = require('axios');
const { ShippingService } = require('./ShippingService');

describe('ShippingService', () => {
  let service;

  beforeEach(() => {
    service = new ShippingService();
    jest.clearAllMocks();
  });

  describe('calculateCost', () => {
    test('should compute cost from rate × weight (no surcharge)', async () => {
      axios.get.mockResolvedValue({ data: { ratePerKg: 15 } });
      const cost = await service.calculateCost({ city: 'Istanbul', weightKg: 3 });
      expect(cost).toBe(45);
      expect(axios.get).toHaveBeenCalledWith(
        expect.stringContaining('/rates'),
        { params: { city: 'Istanbul' } }
      );
    });

    test('should add a 25 TL surcharge for heavy parcels (>10 kg)', async () => {
      axios.get.mockResolvedValue({ data: { ratePerKg: 10 } });
      const cost = await service.calculateCost({ city: 'Ankara', weightKg: 12 });
      expect(cost).toBe(145); // 120 + 25
    });

    test.each([
      ['Istanbul', 1,  20, 20],
      ['Izmir',    2,  15, 30],
      ['Bursa',    5,  12, 60],
      ['Antalya',  11, 10, 135],
    ])('city=%s, weight=%s kg, rate=%s → %s TL', async (city, weight, rate, expected) => {
      axios.get.mockResolvedValue({ data: { ratePerKg: rate } });
      const cost = await service.calculateCost({ city, weightKg: weight });
      expect(cost).toBe(expected);
    });

    test('should throw when API returns no rate for the city', async () => {
      axios.get.mockResolvedValue({ data: {} });
      await expect(
        service.calculateCost({ city: 'AtlantisVille', weightKg: 1 })
      ).rejects.toThrow(/No shipping rate available/);
    });

    test('should reject before API call on missing city', async () => {
      await expect(
        service.calculateCost({ weightKg: 1 })
      ).rejects.toThrow('city is required');
      expect(axios.get).not.toHaveBeenCalled();
    });

    test('should reject before API call on invalid weight', async () => {
      await expect(
        service.calculateCost({ city: 'Istanbul', weightKg: 0 })
      ).rejects.toThrow('positive number');
      expect(axios.get).not.toHaveBeenCalled();
    });
  });

  describe('trackOrder', () => {
    test('should return tracking data from the API', async () => {
      axios.get.mockResolvedValue({
        data: { status: 'in_transit', location: 'Istanbul Hub' },
      });
      const result = await service.trackOrder('TRK-123');
      expect(result).toEqual({ status: 'in_transit', location: 'Istanbul Hub' });
      expect(axios.get).toHaveBeenCalledWith(
        expect.stringContaining('/track/TRK-123')
      );
    });
  });
});
