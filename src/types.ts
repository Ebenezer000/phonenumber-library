import { PhoneNumberFormat, PhoneNumberType } from 'google-libphonenumber';

export interface PhoneNumberOptions {
  /**
   * ISO 3166-1 alpha-2 country code (e.g., 'US', 'GB')
   * @deprecated Use countryName instead for better flexibility
   */
  defaultRegion?: string;
  /**
   * Country code (e.g., 'US', 'GB') or country name (e.g., 'United States', 'United Kingdom')
   * If both defaultRegion and countryName are provided, countryName takes precedence
   */
  countryName?: string;
  strictMode?: boolean;
  /** @internal Used to detect country mismatch only when user explicitly provided a country */
  _countryExplicitlyProvided?: boolean;
}

export interface FormatOptions {
  format?: PhoneNumberFormat;
  nationalPrefix?: boolean;
}

export interface ValidationResult {
  isValid: boolean;
  isValidForRegion?: boolean;
  possibleNumber?: boolean;
  possibleNumberForType?: boolean;
  error?: string;
}

export interface PhoneNumberInfo {
  countryCode: number;
  nationalNumber: string;
  regionCode?: string;
  isValid: boolean;
  type?: PhoneNumberType;
  formattedNumber?: string;
  formattedInternational?: string;
  formattedNational?: string;
  formattedE164?: string;
}

export { PhoneNumberFormat, PhoneNumberType } from 'google-libphonenumber';

