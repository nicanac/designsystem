import {
  PhoneNumber,
  PhoneNumberUtil,
  PhoneNumberFormat,
} from 'google-libphonenumber';
import { LocalPhoneUtils } from './local-phone-utils';
import { Country } from './phone-input.component';

/**
 * Represents the data for a phone number change.
 */
export class ChangeData {
  /** Raw phone number */
  rawNumber: string;
  /** International number (with dial code) */
  internationalNumber: string;
  /** National number  (without dial code) */
  nationalNumber: string;
  /** Number formatted in e164 */
  e164Number: string;
  /** Code of the country, usually 2 letters in lowercase. */
  countryCode: string | undefined;
  /** Dial code, usually 2 or 3 digits. */
  dialCode: string;
  /** Number without dial code */
  numberWithoutDial: string;

  /**
   * Creates a new instance of the ChangeData class.
   * @param rawNumber - The raw phone number input.
   * @param selectedCountry - The selected country for the phone number.
   */
  constructor(rawNumber?: string, selectedCountry?: Country) {
    let phoneNumber: PhoneNumber;
    const utils = PhoneNumberUtil.getInstance();
    if (selectedCountry?.iso2)
      phoneNumber = LocalPhoneUtils.getParsedNumber(
        rawNumber,
        selectedCountry.iso2,
      );
    else {
      phoneNumber = LocalPhoneUtils.getParsedNumber(rawNumber);
    }

    this.rawNumber = rawNumber;
    this.internationalNumber = phoneNumber
      ? utils.format(phoneNumber, PhoneNumberFormat.INTERNATIONAL)
      : '';

    this.countryCode = selectedCountry?.iso2?.toUpperCase();
    this.dialCode = `+${selectedCountry?.dialCode}`;
    this.e164Number =
      phoneNumber && utils.format(phoneNumber, PhoneNumberFormat.E164) !== '+0'
        ? utils.format(phoneNumber, PhoneNumberFormat.E164)
        : '';
    this.nationalNumber = phoneNumber
      ? utils.format(phoneNumber, PhoneNumberFormat.NATIONAL)
      : '';
    this.numberWithoutDial = LocalPhoneUtils.removeDialCode(
      this.internationalNumber,
      this.countryCode,
    );
  }
}
