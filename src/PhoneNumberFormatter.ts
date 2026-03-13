import {
  PhoneNumber,
  PhoneNumberUtil,
  PhoneNumberFormat,
} from 'google-libphonenumber';

/**
 * Formatter for phone numbers with various output formats
 */
export class PhoneNumberFormatter {
  constructor(private phoneUtil: PhoneNumberUtil) {}

  /**
   * Format phone number in E.164 format (e.g., +14155552671)
   */
  formatE164(phoneNumber: PhoneNumber): string {
    return this.phoneUtil.format(phoneNumber, PhoneNumberFormat.E164);
  }

  /**
   * Format phone number in international format (e.g., +1 415-555-2671)
   */
  formatInternational(phoneNumber: PhoneNumber): string {
    return this.phoneUtil.format(
      phoneNumber,
      PhoneNumberFormat.INTERNATIONAL
    );
  }

  /**
   * Format phone number in national format (e.g., (415) 555-2671)
   */
  formatNational(phoneNumber: PhoneNumber): string {
    return this.phoneUtil.format(phoneNumber, PhoneNumberFormat.NATIONAL);
  }

  /**
   * Format phone number in RFC3966 format (e.g., tel:+1-415-555-2671)
   */
  formatRFC3966(phoneNumber: PhoneNumber): string {
    return this.phoneUtil.format(phoneNumber, PhoneNumberFormat.RFC3966);
  }

  /**
   * Format phone number with custom format
   */
  format(phoneNumber: PhoneNumber, format: PhoneNumberFormat): string {
    return this.phoneUtil.format(phoneNumber, format);
  }

  /**
   * Format phone number for out-of-country dialing
   */
  formatOutOfCountryCallingNumber(
    phoneNumber: PhoneNumber,
    regionCallingFrom: string
  ): string {
    return this.phoneUtil.formatOutOfCountryCallingNumber(
      phoneNumber,
      regionCallingFrom
    );
  }
}

