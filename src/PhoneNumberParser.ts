import { PhoneNumber, PhoneNumberUtil } from 'google-libphonenumber';
import { PhoneNumberOptions } from './types';
import { CountryNameResolver } from './CountryNameResolver';

function getCountryDisplayName(regionCode: string): string {
  return CountryNameResolver.getCountryName(regionCode) || regionCode;
}

/**
 * Parser for phone numbers with enhanced error handling
 */
export class PhoneNumberParser {
  private resolvedRegion: string;

  constructor(
    private phoneUtil: PhoneNumberUtil,
    private options: PhoneNumberOptions
  ) {
    // Resolve country name to code, with fallback to defaultRegion for backward compatibility
    const countryInput = this.options.countryName || this.options.defaultRegion || 'US';
    const resolved = CountryNameResolver.resolve(countryInput);
    
    if (!resolved) {
      throw new Error(
        `We couldn't recognize "${countryInput}" as a valid country. Please use a country code (e.g., US, GB) or full country name (e.g., United States, United Kingdom).`
      );
    }
    
    this.resolvedRegion = resolved;
  }

  /**
   * Get the resolved region code
   */
  getResolvedRegion(): string {
    return this.resolvedRegion;
  }

  /**
   * Parse a phone number string or number
   */
  parse(phoneNumber: string | number): PhoneNumber {
    const phoneNumberStr = phoneNumber.toString().trim();

    if (!phoneNumberStr) {
      throw new Error('Please enter a phone number.');
    }

    let parsed: PhoneNumber;
    try {
      parsed = this.phoneUtil.parse(
        phoneNumberStr,
        this.resolvedRegion
      );

      if (!parsed) {
        throw new Error("We couldn't recognize this as a valid phone number. Please check the format and try again.");
      }
    } catch {
      throw new Error(
        "We couldn't recognize this as a valid phone number. Please check the format and try again."
      );
    }

    const countryExplicitlyProvided = this.options._countryExplicitlyProvided ?? false;
    if (countryExplicitlyProvided) {
      const numberRegion = this.phoneUtil.getRegionCodeForNumber(parsed);
      if (numberRegion && numberRegion !== this.resolvedRegion) {
        const numberCountry = getCountryDisplayName(numberRegion);
        const expectedCountry = getCountryDisplayName(this.resolvedRegion);
        throw new Error(
          `This phone number is from ${numberCountry} but you specified ${expectedCountry}. Please use the correct country or enter a number that matches ${expectedCountry}.`
        );
      }
    }

    return parsed;
  }

  /**
   * Try to parse a phone number without throwing
   */
  tryParse(phoneNumber: string | number): PhoneNumber | null {
    try {
      return this.parse(phoneNumber);
    } catch {
      return null;
    }
  }

  /**
   * Check if a string can be parsed as a phone number
   */
  canParse(phoneNumber: string | number): boolean {
    return this.tryParse(phoneNumber) !== null;
  }
}

