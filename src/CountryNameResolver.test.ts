import { CountryNameResolver } from './CountryNameResolver';

describe('CountryNameResolver', () => {
  describe('resolve', () => {
    it('should resolve "United States" to "US"', () => {
      expect(CountryNameResolver.resolve('United States')).toBe('US');
    });

    it('should resolve "United Kingdom" to "GB"', () => {
      expect(CountryNameResolver.resolve('United Kingdom')).toBe('GB');
    });

    it('should resolve "USA" to "US"', () => {
      expect(CountryNameResolver.resolve('USA')).toBe('US');
    });

    it('should resolve "UK" to "GB"', () => {
      expect(CountryNameResolver.resolve('UK')).toBe('GB');
    });

    it('should resolve country codes directly', () => {
      expect(CountryNameResolver.resolve('US')).toBe('US');
      expect(CountryNameResolver.resolve('GB')).toBe('GB');
      expect(CountryNameResolver.resolve('CA')).toBe('CA');
    });

    it('should be case-insensitive', () => {
      expect(CountryNameResolver.resolve('united states')).toBe('US');
      expect(CountryNameResolver.resolve('UNITED STATES')).toBe('US');
      expect(CountryNameResolver.resolve('United States')).toBe('US');
    });

    it('should return null for invalid country names', () => {
      expect(CountryNameResolver.resolve('InvalidCountry')).toBeNull();
      expect(CountryNameResolver.resolve('')).toBeNull();
    });

    it('should handle null and undefined', () => {
      expect(CountryNameResolver.resolve(null)).toBeNull();
      expect(CountryNameResolver.resolve(undefined)).toBeNull();
    });

    it('should resolve alternative names', () => {
      expect(CountryNameResolver.resolve('America')).toBe('US');
      expect(CountryNameResolver.resolve('Great Britain')).toBe('GB');
      expect(CountryNameResolver.resolve('Holland')).toBe('NL');
      expect(CountryNameResolver.resolve('Nigeria')).toBe('NG');
      expect(CountryNameResolver.resolve('Federal Republic of Nigeria')).toBe('NG');
    });

    it('should handle hyphenated country names', () => {
      expect(CountryNameResolver.resolve('United-States')).toBe('US');
      expect(CountryNameResolver.resolve('United-Kingdom')).toBe('GB');
      expect(CountryNameResolver.resolve('South-Korea')).toBe('KR');
      expect(CountryNameResolver.resolve('New-Zealand')).toBe('NZ');
      expect(CountryNameResolver.resolve('Saudi-Arabia')).toBe('SA');
      expect(CountryNameResolver.resolve('United-Arab-Emirates')).toBe('AE');
      expect(CountryNameResolver.resolve('South-Africa')).toBe('ZA');
      expect(CountryNameResolver.resolve('Sri-Lanka')).toBe('LK');
    });

    it('should handle country names with different spacing', () => {
      expect(CountryNameResolver.resolve('United  States')).toBe('US'); // Multiple spaces
      expect(CountryNameResolver.resolve('United   Kingdom')).toBe('GB'); // Multiple spaces
      expect(CountryNameResolver.resolve('  United States  ')).toBe('US'); // Leading/trailing spaces
      expect(CountryNameResolver.resolve('South  Korea')).toBe('KR');
    });

    it('should handle mixed case with hyphens and spaces', () => {
      expect(CountryNameResolver.resolve('UNITED-STATES')).toBe('US');
      expect(CountryNameResolver.resolve('united-states')).toBe('US');
      expect(CountryNameResolver.resolve('United-States')).toBe('US');
      expect(CountryNameResolver.resolve('UNITED STATES')).toBe('US');
      expect(CountryNameResolver.resolve('united states')).toBe('US');
      expect(CountryNameResolver.resolve('United States')).toBe('US');
    });

    it('should handle compound country names with various formats', () => {
      // United States variations
      expect(CountryNameResolver.resolve('United States of America')).toBe('US');
      expect(CountryNameResolver.resolve('United-States-of-America')).toBe('US');
      expect(CountryNameResolver.resolve('United  States  of  America')).toBe('US');
      
      // United Kingdom variations
      expect(CountryNameResolver.resolve('Great Britain')).toBe('GB');
      expect(CountryNameResolver.resolve('Great-Britain')).toBe('GB');
      expect(CountryNameResolver.resolve('Northern Ireland')).toBe('GB');
      expect(CountryNameResolver.resolve('Northern-Ireland')).toBe('GB');
      
      // Nigeria variations
      expect(CountryNameResolver.resolve('Federal Republic of Nigeria')).toBe('NG');
      expect(CountryNameResolver.resolve('Federal-Republic-of-Nigeria')).toBe('NG');
      expect(CountryNameResolver.resolve('Republic of Nigeria')).toBe('NG');
      expect(CountryNameResolver.resolve('Republic-of-Nigeria')).toBe('NG');
      
      // Other compound names
      expect(CountryNameResolver.resolve('Czech Republic')).toBe('CZ');
      expect(CountryNameResolver.resolve('Czech-Republic')).toBe('CZ');
      expect(CountryNameResolver.resolve('Hong Kong')).toBe('HK');
      expect(CountryNameResolver.resolve('Hong-Kong')).toBe('HK');
    });
  });

  describe('canResolve', () => {
    it('should return true for resolvable country names', () => {
      expect(CountryNameResolver.canResolve('United States')).toBe(true);
      expect(CountryNameResolver.canResolve('US')).toBe(true);
    });

    it('should return false for unresolvable country names', () => {
      expect(CountryNameResolver.canResolve('InvalidCountry')).toBe(false);
      expect(CountryNameResolver.canResolve('')).toBe(false);
    });
  });

  describe('addMapping', () => {
    it('should allow adding custom country name mappings', () => {
      CountryNameResolver.addMapping('MyCountry', 'MC');
      expect(CountryNameResolver.resolve('MyCountry')).toBe('MC');
      expect(CountryNameResolver.resolve('mycountry')).toBe('MC');
    });
  });
});

