import {
  PhoneNumber as LibPhoneNumber,
  PhoneNumberUtil,
  PhoneNumberFormat,
  PhoneNumberType,
} from 'google-libphonenumber';
import { PhoneNumberInfo, PhoneNumberOptions } from './types';
import { PhoneNumberParser } from './PhoneNumberParser';
import { PhoneNumberFormatter } from './PhoneNumberFormatter';
import { PhoneNumberValidator } from './PhoneNumberValidator';
import { CountryNameResolver } from './CountryNameResolver';

/**
 * Main PhoneNumber class that wraps Google's libphonenumber with additional features
 */
export class PhoneNumber {
  private phoneUtil: PhoneNumberUtil;
  private parser: PhoneNumberParser;
  private formatter: PhoneNumberFormatter;
  private validator: PhoneNumberValidator;
  private libPhoneNumber: LibPhoneNumber | null = null;
  private options: PhoneNumberOptions;

  constructor(
    phoneNumber: string | number,
    options: PhoneNumberOptions = {}
  ) {
    this.phoneUtil = PhoneNumberUtil.getInstance();
    // Support both countryName (new) and defaultRegion (legacy)
    // If neither is provided, default to 'US'
    const countryInput = options.countryName || options.defaultRegion || 'US';
    this.options = {
      countryName: countryInput,
      defaultRegion: countryInput, // Keep for backward compatibility
      strictMode: options.strictMode ?? true,
    };

    const parserOptions = {
      ...this.options,
      _countryExplicitlyProvided: !!(options.countryName || options.defaultRegion),
    };
    this.parser = new PhoneNumberParser(this.phoneUtil, parserOptions);
    this.formatter = new PhoneNumberFormatter(this.phoneUtil);
    this.validator = new PhoneNumberValidator(this.phoneUtil);

    try {
      this.libPhoneNumber = this.parser.parse(phoneNumber);
      
      // In strict mode, also validate that the parsed number is actually valid
      if (this.options.strictMode && this.libPhoneNumber) {
        if (!this.validator.isValid(this.libPhoneNumber)) {
          throw new Error(
            `This phone number doesn't appear to be valid. Please check the number and try again. If you're including a country code, make sure it matches the country you specified (${this.options.countryName}).`
          );
        }
      }
    } catch (error) {
      if (this.options.strictMode) {
        throw error;
      }
      // In non-strict mode, we allow invalid numbers but mark them as such
    }
  }

  /**
   * Get the underlying libphonenumber instance
   */
  getLibPhoneNumber(): LibPhoneNumber | null {
    return this.libPhoneNumber;
  }

  /**
   * Check if the phone number is valid
   */
  isValid(): boolean {
    if (!this.libPhoneNumber) {
      return false;
    }
    return this.validator.isValid(this.libPhoneNumber);
  }

  /**
   * Check if the phone number is valid for a specific region
   * @param regionCodeOrName Country code (e.g., 'US', 'GB') or country name (e.g., 'United States', 'United Kingdom')
   */
  isValidForRegion(regionCodeOrName?: string): boolean {
    if (!this.libPhoneNumber) {
      return false;
    }
    const input = regionCodeOrName || this.options.countryName || this.options.defaultRegion || 'US';
    const resolvedRegion = CountryNameResolver.resolve(input);
    if (!resolvedRegion) {
      return false;
    }
    return this.validator.isValidForRegion(this.libPhoneNumber, resolvedRegion);
  }

  /**
   * Get comprehensive validation result
   */
  getValidationResult(): {
    isValid: boolean;
    isValidForRegion?: boolean;
    possibleNumber?: boolean;
    possibleNumberForType?: boolean;
    error?: string;
  } {
    if (!this.libPhoneNumber) {
      return {
        isValid: false,
        error: "We couldn't recognize this as a valid phone number. Please check the format and try again.",
      };
    }
    return this.validator.getValidationResult(this.libPhoneNumber);
  }

  /**
   * Format the phone number in E.164 format (e.g., +14155552671)
   */
  formatE164(): string {
    if (!this.libPhoneNumber) {
      throw new Error("Unable to format this number — it doesn't appear to be valid. Please provide a valid phone number first.");
    }
    return this.formatter.formatE164(this.libPhoneNumber);
  }

  /**
   * Format the phone number in international format (e.g., +1 415-555-2671)
   */
  formatInternational(): string {
    if (!this.libPhoneNumber) {
      throw new Error("Unable to format this number — it doesn't appear to be valid. Please provide a valid phone number first.");
    }
    return this.formatter.formatInternational(this.libPhoneNumber);
  }

  /**
   * Format the phone number in national format (e.g., (415) 555-2671)
   */
  formatNational(): string {
    if (!this.libPhoneNumber) {
      throw new Error("Unable to format this number — it doesn't appear to be valid. Please provide a valid phone number first.");
    }
    return this.formatter.formatNational(this.libPhoneNumber);
  }

  /**
   * Format the phone number in RFC3966 format (e.g., tel:+1-415-555-2671)
   */
  formatRFC3966(): string {
    if (!this.libPhoneNumber) {
      throw new Error("Unable to format this number — it doesn't appear to be valid. Please provide a valid phone number first.");
    }
    return this.formatter.formatRFC3966(this.libPhoneNumber);
  }

  /**
   * Get the country code
   */
  getCountryCode(): number | null {
    if (!this.libPhoneNumber) {
      return null;
    }
    const countryCode = this.libPhoneNumber.getCountryCode();
    return countryCode !== undefined ? countryCode : null;
  }

  /**
   * Get the national number (without country code)
   */
  getNationalNumber(): string | null {
    if (!this.libPhoneNumber) {
      return null;
    }
    const nationalNumber = this.libPhoneNumber.getNationalNumber();
    return nationalNumber !== undefined ? nationalNumber.toString() : null;
  }

  /**
   * Get the region code (e.g., 'US', 'GB')
   */
  getRegionCode(): string | null {
    if (!this.libPhoneNumber) {
      return null;
    }
    try {
      const regionCode = this.phoneUtil.getRegionCodeForNumber(this.libPhoneNumber);
      return regionCode !== undefined && regionCode !== null ? String(regionCode) : null;
    } catch {
      return null;
    }
  }

  /**
   * Get the standard country name (e.g., 'United States', 'United Kingdom')
   */
  getCountryName(): string | null {
    const regionCode = this.getRegionCode();
    return CountryNameResolver.getCountryName(regionCode);
  }

  /**
   * Get the phone number type (e.g., MOBILE, FIXED_LINE)
   */
  getType(): PhoneNumberType | null {
    if (!this.libPhoneNumber) {
      return null;
    }
    try {
      return this.phoneUtil.getNumberType(this.libPhoneNumber);
    } catch {
      return null;
    }
  }

  /**
   * Get comprehensive phone number information
   */
  getInfo(): PhoneNumberInfo {
    const countryCode = this.getCountryCode();
    const nationalNumber = this.getNationalNumber();
    const regionCode = this.getRegionCode();
    const isValid = this.isValid();
    const type = this.getType();

    return {
      countryCode: countryCode || 0,
      nationalNumber: nationalNumber || '',
      regionCode: regionCode || undefined,
      isValid,
      type: type || undefined,
      formattedNumber: isValid ? this.formatE164() : undefined,
      formattedInternational: isValid ? this.formatInternational() : undefined,
      formattedNational: isValid ? this.formatNational() : undefined,
      formattedE164: isValid ? this.formatE164() : undefined,
    };
  }

  /**
   * Check if the number is a mobile number
   */
  isMobile(): boolean {
    if (!this.libPhoneNumber) {
      return false;
    }
    return this.validator.isMobile(this.libPhoneNumber);
  }

  /**
   * Check if the number is a fixed line
   */
  isFixedLine(): boolean {
    if (!this.libPhoneNumber) {
      return false;
    }
    return this.validator.isFixedLine(this.libPhoneNumber);
  }

  /**
   * Convert to string (returns E.164 format)
   */
  toString(): string {
    try {
      return this.formatE164();
    } catch {
      return 'Invalid phone number';
    }
  }
}

