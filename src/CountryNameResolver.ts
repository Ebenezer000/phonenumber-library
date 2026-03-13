/**
 * Maps country names to ISO 3166-1 alpha-2 country codes
 * Supports various name formats including official names, common names, and alternative names
 */
export class CountryNameResolver {
  private static countryMap: Map<string, string> = new Map([
    // United States variations
    ['united states', 'US'],
    ['united states of america', 'US'],
    ['usa', 'US'],
    ['u.s.', 'US'],
    ['u.s.a.', 'US'],
    ['america', 'US'],

    // United Kingdom variations
    ['united kingdom', 'GB'],
    ['uk', 'GB'],
    ['u.k.', 'GB'],
    ['great britain', 'GB'],
    ['britain', 'GB'],
    ['england', 'GB'],
    ['scotland', 'GB'],
    ['wales', 'GB'],
    ['northern ireland', 'GB'],

    // Canada
    ['canada', 'CA'],

    // Australia
    ['australia', 'AU'],

    // New Zealand
    ['new zealand', 'NZ'],

    // European countries
    ['france', 'FR'],
    ['germany', 'DE'],
    ['deutschland', 'DE'],
    ['italy', 'IT'],
    ['italia', 'IT'],
    ['spain', 'ES'],
    ['españa', 'ES'],
    ['netherlands', 'NL'],
    ['holland', 'NL'],
    ['belgium', 'BE'],
    ['switzerland', 'CH'],
    ['schweiz', 'CH'],
    ['austria', 'AT'],
    ['österreich', 'AT'],
    ['sweden', 'SE'],
    ['sverige', 'SE'],
    ['norway', 'NO'],
    ['norge', 'NO'],
    ['denmark', 'DK'],
    ['finland', 'FI'],
    ['suomi', 'FI'],
    ['poland', 'PL'],
    ['polska', 'PL'],
    ['portugal', 'PT'],
    ['greece', 'GR'],
    ['ireland', 'IE'],
    ['éire', 'IE'],
    ['czech republic', 'CZ'],
    ['czechia', 'CZ'],
    ['hungary', 'HU'],
    ['magyarország', 'HU'],
    ['romania', 'RO'],
    ['bulgaria', 'BG'],
    ['croatia', 'HR'],
    ['hrvatska', 'HR'],

    // Asian countries
    ['china', 'CN'],
    ['japan', 'JP'],
    ['india', 'IN'],
    ['south korea', 'KR'],
    ['korea', 'KR'],
    ['north korea', 'KP'],
    ['singapore', 'SG'],
    ['malaysia', 'MY'],
    ['thailand', 'TH'],
    ['vietnam', 'VN'],
    ['indonesia', 'ID'],
    ['philippines', 'PH'],
    ['philippine', 'PH'],
    ['hong kong', 'HK'],
    ['taiwan', 'TW'],
    ['pakistan', 'PK'],
    ['bangladesh', 'BD'],
    ['sri lanka', 'LK'],

    // Middle East
    ['saudi arabia', 'SA'],
    ['united arab emirates', 'AE'],
    ['uae', 'AE'],
    ['israel', 'IL'],
    ['turkey', 'TR'],
    ['türkiye', 'TR'],
    ['iran', 'IR'],
    ['iraq', 'IQ'],
    ['egypt', 'EG'],

    // African countries
    ['south africa', 'ZA'],
    ['nigeria', 'NG'],
    ['federal republic of nigeria', 'NG'],
    ['republic of nigeria', 'NG'],
    ['kenya', 'KE'],
    ['ghana', 'GH'],
    ['ethiopia', 'ET'],

    // South American countries
    ['brazil', 'BR'],
    ['brasil', 'BR'],
    ['argentina', 'AR'],
    ['chile', 'CL'],
    ['colombia', 'CO'],
    ['mexico', 'MX'],
    ['méxico', 'MX'],

    // Other major countries
    ['russia', 'RU'],
    ['russian federation', 'RU'],
    ['ukraine', 'UA'],
    ['ukrayina', 'UA'],
    ['japan', 'JP'],
    ['nederland', 'NL'],
  ]);

  /**
   * Normalize country name by handling case, hyphens, and spaces
   * @param input Country name input
   * @returns Normalized string for comparison
   */
  private static normalizeCountryName(input: string): string {
    return input
      .trim()
      .toLowerCase()
      // Replace hyphens with spaces
      .replace(/-/g, ' ')
      // Replace multiple spaces with single space
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Resolve a country name or code to an ISO 3166-1 alpha-2 country code
   * @param input Country name, country code, or already a valid ISO code
   * @returns ISO 3166-1 alpha-2 country code (e.g., 'US', 'GB') or null if not found
   */
  static resolve(input: string | undefined | null): string | null {
    if (!input) {
      return null;
    }

    // Normalize the input (handles case, hyphens, spaces)
    const normalized = this.normalizeCountryName(input);

    // First check the map (this handles special cases like 'UK' -> 'GB', 'USA' -> 'US')
    const mappedCode = this.countryMap.get(normalized);
    if (mappedCode) {
      return mappedCode;
    }

    // If it's a valid 2-letter code and not in the map, return it as-is (uppercase)
    // This handles standard ISO codes that aren't special cases
    // Check after normalization (spaces/hyphens removed)
    const codeOnly = normalized.replace(/\s+/g, '');
    if (/^[a-z]{2}$/i.test(codeOnly)) {
      return codeOnly.toUpperCase();
    }

    // Try to match against normalized map entries
    // This handles variations like "United States", "United-States", "UnitedStates"
    for (const [name, code] of this.countryMap.entries()) {
      const normalizedName = this.normalizeCountryName(name);
      const normalizedInput = normalized;
      
      // Exact match after normalization
      if (normalizedName === normalizedInput) {
        return code;
      }
      
      // Partial matching for compound names
      if (normalizedName.includes(normalizedInput) || normalizedInput.includes(normalizedName)) {
        return code;
      }
      
      // Handle cases where input might have different spacing/hyphenation
      // e.g., "United-States" should match "united states"
      const inputWords = normalizedInput.split(/\s+/);
      const nameWords = normalizedName.split(/\s+/);
      
      if (inputWords.length === nameWords.length) {
        // Check if all words match (order-independent for some flexibility)
        const inputSet = new Set(inputWords);
        const nameSet = new Set(nameWords);
        if (inputSet.size === nameSet.size && 
            Array.from(inputSet).every(word => nameSet.has(word))) {
          return code;
        }
      }
    }

    return null;
  }

  /**
   * Check if a country name or code can be resolved
   */
  static canResolve(input: string | undefined | null): boolean {
    return this.resolve(input) !== null;
  }

  /**
   * Get all supported country names
   */
  static getSupportedNames(): string[] {
    return Array.from(this.countryMap.keys());
  }

  /**
   * Add a custom country name mapping
   */
  static addMapping(countryName: string, countryCode: string): void {
    this.countryMap.set(countryName.toLowerCase(), countryCode.toUpperCase());
  }

  /**
   * Reverse mapping from ISO 3166-1 alpha-2 country codes to standard country names
   */
  private static codeToNameMap: Map<string, string> = new Map([
    ['US', 'United States'],
    ['GB', 'United Kingdom'],
    ['CA', 'Canada'],
    ['AU', 'Australia'],
    ['NZ', 'New Zealand'],
    ['FR', 'France'],
    ['DE', 'Germany'],
    ['IT', 'Italy'],
    ['ES', 'Spain'],
    ['NL', 'Netherlands'],
    ['BE', 'Belgium'],
    ['CH', 'Switzerland'],
    ['AT', 'Austria'],
    ['SE', 'Sweden'],
    ['NO', 'Norway'],
    ['DK', 'Denmark'],
    ['FI', 'Finland'],
    ['PL', 'Poland'],
    ['PT', 'Portugal'],
    ['GR', 'Greece'],
    ['IE', 'Ireland'],
    ['CZ', 'Czech Republic'],
    ['HU', 'Hungary'],
    ['RO', 'Romania'],
    ['BG', 'Bulgaria'],
    ['HR', 'Croatia'],
    ['CN', 'China'],
    ['JP', 'Japan'],
    ['IN', 'India'],
    ['KR', 'South Korea'],
    ['KP', 'North Korea'],
    ['SG', 'Singapore'],
    ['MY', 'Malaysia'],
    ['TH', 'Thailand'],
    ['VN', 'Vietnam'],
    ['ID', 'Indonesia'],
    ['PH', 'Philippines'],
    ['HK', 'Hong Kong'],
    ['TW', 'Taiwan'],
    ['PK', 'Pakistan'],
    ['BD', 'Bangladesh'],
    ['LK', 'Sri Lanka'],
    ['SA', 'Saudi Arabia'],
    ['AE', 'United Arab Emirates'],
    ['IL', 'Israel'],
    ['TR', 'Turkey'],
    ['IR', 'Iran'],
    ['IQ', 'Iraq'],
    ['EG', 'Egypt'],
    ['ZA', 'South Africa'],
    ['NG', 'Nigeria'],
    ['KE', 'Kenya'],
    ['GH', 'Ghana'],
    ['ET', 'Ethiopia'],
    ['BR', 'Brazil'],
    ['AR', 'Argentina'],
    ['CL', 'Chile'],
    ['CO', 'Colombia'],
    ['MX', 'Mexico'],
    ['RU', 'Russia'],
    ['UA', 'Ukraine'],
  ]);

  /**
   * Get the standard country name from an ISO 3166-1 alpha-2 country code
   * @param countryCode ISO 3166-1 alpha-2 country code (e.g., 'US', 'GB')
   * @returns Standard country name (e.g., 'United States', 'United Kingdom') or null if not found
   */
  static getCountryName(countryCode: string | null | undefined): string | null {
    if (!countryCode) {
      return null;
    }

    const normalizedCode = countryCode.toUpperCase().trim();
    return this.codeToNameMap.get(normalizedCode) || null;
  }
}

