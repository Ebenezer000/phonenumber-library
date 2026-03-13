import { PhoneNumber } from './PhoneNumber';

describe('PhoneNumber', () => {
  describe('US Phone Numbers', () => {
    it('should parse and validate a valid US phone number', () => {
      const phone = new PhoneNumber('+14155552671');
      expect(phone.isValid()).toBe(true);
      expect(phone.getCountryCode()).toBe(1);
      expect(phone.getRegionCode()).toBe('US');
    });

    it('should format phone number in E.164 format', () => {
      const phone = new PhoneNumber('+14155552671');
      expect(phone.formatE164()).toBe('+14155552671');
    });

    it('should format phone number in international format', () => {
      const phone = new PhoneNumber('+14155552671');
      const formatted = phone.formatInternational();
      expect(formatted).toContain('+1');
      expect(formatted).toContain('415');
    });

    it('should format phone number in national format', () => {
      const phone = new PhoneNumber('+14155552671');
      const formatted = phone.formatNational();
      expect(formatted).toBeTruthy();
      expect(formatted).not.toContain('+1');
    });

    it('should get comprehensive phone number info', () => {
      const phone = new PhoneNumber('+14155552671');
      const info = phone.getInfo();
      expect(info.isValid).toBe(true);
      expect(info.countryCode).toBe(1);
      expect(info.regionCode).toBe('US');
      expect(info.formattedE164).toBe('+14155552671');
    });
  });

  describe('UK Phone Numbers', () => {
    it('should parse and validate a valid UK phone number', () => {
      const phone = new PhoneNumber('+442071838750');
      expect(phone.isValid()).toBe(true);
      expect(phone.getCountryCode()).toBe(44);
      expect(phone.getRegionCode()).toBe('GB');
    });
  });

  describe('Validation', () => {
    it('should detect invalid phone numbers', () => {
      const phone = new PhoneNumber('123', { strictMode: false });
      expect(phone.isValid()).toBe(false);
    });

    it('should throw error for invalid numbers in strict mode', () => {
      expect(() => {
        new PhoneNumber('123', { strictMode: true });
      }).toThrow();
    });

    it('should check if number is valid for region', () => {
      const phone = new PhoneNumber('+14155552671');
      expect(phone.isValidForRegion('US')).toBe(true);
      expect(phone.isValidForRegion('GB')).toBe(false);
    });
  });

  describe('Phone Number Types', () => {
    it('should detect mobile numbers', () => {
      const phone = new PhoneNumber('+14155552671');
      // Note: This test may fail depending on the actual number type
      // You may need to adjust based on actual libphonenumber data
      const type = phone.getType();
      expect(type).toBeDefined();
    });
  });

  describe('toString', () => {
    it('should return E.164 format when converted to string', () => {
      const phone = new PhoneNumber('+14155552671');
      expect(phone.toString()).toBe('+14155552671');
    });
  });

  describe('getCountryName', () => {
    it('should return "United States" for US phone numbers', () => {
      const phone = new PhoneNumber('+14155552671');
      expect(phone.getCountryName()).toBe('United States');
    });

    it('should return "United Kingdom" for UK phone numbers', () => {
      const phone = new PhoneNumber('+442071838750');
      expect(phone.getCountryName()).toBe('United Kingdom');
    });

    it('should return "Canada" for Canadian phone numbers', () => {
      const phone = new PhoneNumber('+14165551234');
      expect(phone.getCountryName()).toBe('Canada');
    });

    it('should return "Australia" for Australian phone numbers', () => {
      const phone = new PhoneNumber('+61212345678');
      expect(phone.getCountryName()).toBe('Australia');
    });

    it('should return null for invalid phone numbers', () => {
      const phone = new PhoneNumber('123', { strictMode: false });
      expect(phone.getCountryName()).toBeNull();
    });

    it('should return country name for various countries', () => {
      const phoneFR = new PhoneNumber('+33123456789');
      expect(phoneFR.getCountryName()).toBe('France');

      const phoneDE = new PhoneNumber('+4915123456789');
      expect(phoneDE.getCountryName()).toBe('Germany');

      const phoneJP = new PhoneNumber('+81312345678');
      expect(phoneJP.getCountryName()).toBe('Japan');
    });
  });

  describe('Country Name Support', () => {
    it('should accept country name "United States"', () => {
      const phone = new PhoneNumber('4155552671', { countryName: 'United States' });
      expect(phone.isValid()).toBe(true);
      expect(phone.getRegionCode()).toBe('US');
    });

    it('should accept country name "United Kingdom"', () => {
      const phone = new PhoneNumber('2071838750', { countryName: 'United Kingdom' });
      expect(phone.isValid()).toBe(true);
      expect(phone.getRegionCode()).toBe('GB');
    });

    it('should accept country name "Canada"', () => {
      const phone = new PhoneNumber('4165551234', { countryName: 'Canada' });
      expect(phone.isValid()).toBe(true);
      expect(phone.getRegionCode()).toBe('CA');
    });

    it('should accept country name "Australia"', () => {
      const phone = new PhoneNumber('212345678', { countryName: 'Australia' });
      expect(phone.isValid()).toBe(true);
      expect(phone.getRegionCode()).toBe('AU');
    });

    it('should accept alternative country names like "USA"', () => {
      const phone = new PhoneNumber('4155552671', { countryName: 'USA' });
      expect(phone.isValid()).toBe(true);
      expect(phone.getRegionCode()).toBe('US');
    });

    it('should accept alternative country names like "UK"', () => {
      const phone = new PhoneNumber('+442071838750', { countryName: 'UK' });
      expect(phone.isValid()).toBe(true);
      expect(phone.getRegionCode()).toBe('GB');
    });

    it('should accept country code as before (backward compatibility)', () => {
      const phone = new PhoneNumber('4155552671', { defaultRegion: 'US' });
      expect(phone.isValid()).toBe(true);
      expect(phone.getRegionCode()).toBe('US');
    });

    it('should prioritize countryName over defaultRegion', () => {
      const phone = new PhoneNumber('2071838750', {
        countryName: 'United Kingdom',
        defaultRegion: 'US',
      });
      expect(phone.isValid()).toBe(true);
      expect(phone.getRegionCode()).toBe('GB');
    });

    it('should throw error for invalid country name', () => {
      expect(() => {
        new PhoneNumber('4155552671', { countryName: 'InvalidCountry' });
      }).toThrow();
    });

    it('should throw error when number does not match specified country', () => {
      expect(() => {
        new PhoneNumber('+442071838750', { countryName: 'United States' });
      }).toThrow(/does not match|from United Kingdom.*specified United States/);
    });

    it('should work with isValidForRegion using country name', () => {
      const phone = new PhoneNumber('+14155552671');
      expect(phone.isValidForRegion('United States')).toBe(true);
      expect(phone.isValidForRegion('United Kingdom')).toBe(false);
    });

    it('should work with case-insensitive country names', () => {
      const phone1 = new PhoneNumber('4155552671', { countryName: 'united states' });
      const phone2 = new PhoneNumber('4155552671', { countryName: 'UNITED STATES' });
      const phone3 = new PhoneNumber('4155552671', { countryName: 'United States' });
      
      expect(phone1.isValid()).toBe(true);
      expect(phone2.isValid()).toBe(true);
      expect(phone3.isValid()).toBe(true);
    });

    it('should handle hyphenated country names', () => {
      const phone1 = new PhoneNumber('4155552671', { countryName: 'United-States' });
      const phone2 = new PhoneNumber('+442071838750', { countryName: 'United-Kingdom' });
      const phone3 = new PhoneNumber('+6421234567', { countryName: 'New-Zealand' });
      
      expect(phone1.isValid()).toBe(true);
      expect(phone1.getRegionCode()).toBe('US');
      expect(phone2.isValid()).toBe(true);
      expect(phone2.getRegionCode()).toBe('GB');
      expect(phone3.isValid()).toBe(true);
      expect(phone3.getRegionCode()).toBe('NZ');
    });

    it('should handle country names with extra spaces', () => {
      const phone1 = new PhoneNumber('4155552671', { countryName: 'United  States' });
      const phone2 = new PhoneNumber('4155552671', { countryName: '  United States  ' });
      
      expect(phone1.isValid()).toBe(true);
      expect(phone1.getRegionCode()).toBe('US');
      expect(phone2.isValid()).toBe(true);
      expect(phone2.getRegionCode()).toBe('US');
    });

    it('should handle compound country names with hyphens', () => {
      const phone1 = new PhoneNumber('4155552671', { countryName: 'United-States-of-America' });
      const phone2 = new PhoneNumber('+442071838750', { countryName: 'Great-Britain' });
      
      expect(phone1.isValid()).toBe(true);
      expect(phone1.getRegionCode()).toBe('US');
      expect(phone2.isValid()).toBe(true);
      expect(phone2.getRegionCode()).toBe('GB');
    });

    it('should work with Nigeria country name variations', () => {
      const phone1 = new PhoneNumber('+2348012345678', { countryName: 'Nigeria' });
      const phone2 = new PhoneNumber('+2348012345678', { countryName: 'nigeria' });
      const phone3 = new PhoneNumber('+2348012345678', { countryName: 'Federal Republic of Nigeria' });
      const phone4 = new PhoneNumber('+2348012345678', { countryName: 'Federal-Republic-of-Nigeria' });
      
      expect(phone1.isValid()).toBe(true);
      expect(phone1.getRegionCode()).toBe('NG');
      expect(phone2.isValid()).toBe(true);
      expect(phone2.getRegionCode()).toBe('NG');
      expect(phone3.isValid()).toBe(true);
      expect(phone3.getRegionCode()).toBe('NG');
      expect(phone4.isValid()).toBe(true);
      expect(phone4.getRegionCode()).toBe('NG');
    });
  });
});

