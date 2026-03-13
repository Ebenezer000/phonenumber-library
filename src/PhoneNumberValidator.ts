import {
  PhoneNumber,
  PhoneNumberUtil,
  PhoneNumberType,
} from 'google-libphonenumber';
import { ValidationResult } from './types';

/**
 * Validator for phone numbers with comprehensive validation checks
 */
export class PhoneNumberValidator {
  constructor(private phoneUtil: PhoneNumberUtil) {}

  /**
   * Check if phone number is valid
   */
  isValid(phoneNumber: PhoneNumber): boolean {
    return this.phoneUtil.isValidNumber(phoneNumber);
  }

  /**
   * Check if phone number is valid for a specific region
   */
  isValidForRegion(phoneNumber: PhoneNumber, regionCode: string): boolean {
    return this.phoneUtil.isValidNumberForRegion(phoneNumber, regionCode);
  }

  /**
   * Check if number is a possible number
   */
  isPossibleNumber(phoneNumber: PhoneNumber): boolean {
    try {
      return this.phoneUtil.isPossibleNumber(phoneNumber);
    } catch {
      return false;
    }
  }

  /**
   * Check if number is possible for a specific type
   */
  isPossibleNumberForType(
    phoneNumber: PhoneNumber,
    type: PhoneNumberType
  ): boolean {
    try {
      return this.phoneUtil.isPossibleNumberForType(phoneNumber, type);
    } catch {
      return false;
    }
  }

  /**
   * Get comprehensive validation result
   */
  getValidationResult(phoneNumber: PhoneNumber): ValidationResult {
    const isValid = this.isValid(phoneNumber);
    const possibleNumber = this.isPossibleNumber(phoneNumber);

    let isValidForRegion: boolean | undefined;
    let possibleNumberForType: boolean | undefined;

    try {
      const regionCode = this.phoneUtil.getRegionCodeForNumber(phoneNumber);
      if (regionCode) {
        isValidForRegion = this.isValidForRegion(phoneNumber, regionCode);
      }
    } catch {
      // Region code not available
    }

    try {
      const type = this.phoneUtil.getNumberType(phoneNumber);
      if (type !== PhoneNumberType.UNKNOWN) {
        possibleNumberForType = this.isPossibleNumberForType(phoneNumber, type);
      }
    } catch {
      // Type not available
    }

    return {
      isValid,
      isValidForRegion,
      possibleNumber,
      possibleNumberForType,
    };
  }

  /**
   * Check if number is a mobile number
   */
  isMobile(phoneNumber: PhoneNumber): boolean {
    try {
      const type = this.phoneUtil.getNumberType(phoneNumber);
      return type === PhoneNumberType.MOBILE || type === PhoneNumberType.FIXED_LINE_OR_MOBILE;
    } catch {
      return false;
    }
  }

  /**
   * Check if number is a fixed line
   */
  isFixedLine(phoneNumber: PhoneNumber): boolean {
    try {
      const type = this.phoneUtil.getNumberType(phoneNumber);
      return type === PhoneNumberType.FIXED_LINE || type === PhoneNumberType.FIXED_LINE_OR_MOBILE;
    } catch {
      return false;
    }
  }

  /**
   * Check if number is a toll-free number
   */
  isTollFree(phoneNumber: PhoneNumber): boolean {
    try {
      const type = this.phoneUtil.getNumberType(phoneNumber);
      return type === PhoneNumberType.TOLL_FREE;
    } catch {
      return false;
    }
  }

  /**
   * Check if number is a premium rate number
   */
  isPremiumRate(phoneNumber: PhoneNumber): boolean {
    try {
      const type = this.phoneUtil.getNumberType(phoneNumber);
      return type === PhoneNumberType.PREMIUM_RATE;
    } catch {
      return false;
    }
  }
}

