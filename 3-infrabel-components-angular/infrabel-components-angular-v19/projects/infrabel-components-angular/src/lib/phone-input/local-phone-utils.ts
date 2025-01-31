import * as lpn from 'google-libphonenumber';
import {
  PhoneNumber,
  PhoneNumberFormat,
  PhoneNumberUtil,
} from 'google-libphonenumber';
import { allCountries } from './all-countries';
/**
 * Utility class for working with local phone numbers.
 */
export class LocalPhoneUtils {
  /**
   * Returns parse PhoneNumber object.
   * @param phoneNumber string
   * @param countryCode string
   */
  public static getParsedNumber(
    phoneNumber: string = '',
    countryCode: string = '',
  ): PhoneNumber {
    if (!phoneNumber || !countryCode) return new PhoneNumber();
    try {
      return lpn.PhoneNumberUtil.getInstance().parse(
        phoneNumber,
        countryCode.toUpperCase(),
      );
    } catch (e) {
      return new PhoneNumber();
    }
  }

  /**
   * Returns the phone number placeholder based on the country code and phone type.
   * @param countryCode - The country code.
   * @param phoneType - The phone number type.
   * @returns An object containing the phone number placeholder with and without the dial code.
   */
  public static getPhoneNumberPlaceHolderByType(
    countryCode: string,
    phoneType: lpn.PhoneNumberType,
  ) {
    const withDialCode = this.getPhoneNumberPlaceHolder(
      countryCode,
      phoneType,
      lpn.PhoneNumberFormat.INTERNATIONAL,
    );
    return {
      withDialCode,
      withoutDialCode: this.removeDialCode(withDialCode, countryCode),
    };
  }

  /**
   * Sifts through all countries and returns iso code of the primary country
   * based on the number provided.
   * @param number PhoneNumber
   * @param countryCode country code in number format
   */
  public static getCountryIsoCode(
    number: PhoneNumber,
    countryCode?: number,
  ): string | undefined {
    if (!countryCode) return '';
    // Will use this to match area code from the first numbers
    // @ts-ignore
    const rawNumber = number['values_']['2'].toString();
    // List of all countries with countryCode (can be more than one. e.x. US, CA, DO, PR all have +1 countryCode)
    const countriesFiltered = allCountries.filter(
      (c) => c[2].toString() === countryCode.toString(),
    );
    // Main country is the country, which has no areaCodes specified in country-code.ts file.
    const mainCountry = countriesFiltered.find((c) => c[4] === undefined);
    // Secondary countries are all countries, which have areaCodes specified in country-code.ts file.
    const secondaryCountries = countriesFiltered.filter(
      (c) => c[4] !== undefined,
    );
    let matchedCountry = mainCountry ? mainCountry[1].toString() : undefined;

    /*
          Iterate over each secondary country and check if nationalNumber starts with any of areaCodes available.
          If no matches found, fallback to the main country.
        */
    secondaryCountries.forEach((country) => {
      // @ts-ignore
      country[4].forEach((areaCode) => {
        if (rawNumber.startsWith(areaCode))
          matchedCountry = country[1].toString();
      });
    });

    return matchedCountry;
  }

  /**
   * Removes the dial code from a phone number.
   * If the country code is not provided, the original phone number is returned.
   *
   * @param phoneNumber - The phone number to remove the dial code from.
   * @param countryCode - The country code associated with the phone number.
   * @returns The phone number without the dial code.
   */
  public static removeDialCode(
    phoneNumber: string,
    countryCode: string,
  ): string {
    if (!countryCode) return phoneNumber;
    const utils = PhoneNumberUtil.getInstance();
    const number = this.getParsedNumber(phoneNumber, countryCode);
    phoneNumber = utils.format(number, PhoneNumberFormat.INTERNATIONAL);
    if (phoneNumber.startsWith('+')) {
      phoneNumber = phoneNumber.slice(phoneNumber.indexOf(' ') + 1);
    }
    return phoneNumber;
  }

  /**
   * Returns the placeholder value for a phone number based on the country code, phone type, and phone format.
   *
   * @param countryCode - The country code for the phone number.
   * @param phoneType - The type of phone number.
   * @param phoneFormat - The format of the phone number.
   * @returns The placeholder value for the phone number.
   */
  private static getPhoneNumberPlaceHolder(
    countryCode: string,
    phoneType: lpn.PhoneNumberType,
    phoneFormat: lpn.PhoneNumberFormat,
  ): string {
    const phoneUtil: PhoneNumberUtil = lpn.PhoneNumberUtil.getInstance();
    try {
      return phoneUtil.format(
        phoneUtil.getExampleNumberForType(countryCode, phoneType),
        phoneFormat,
      );
    } catch (e) {
      // @ts-ignore
      return e;
    }
  }
}
