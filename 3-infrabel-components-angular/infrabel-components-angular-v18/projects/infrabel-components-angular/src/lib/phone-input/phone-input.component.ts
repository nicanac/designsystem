import { InputTextModule } from 'primeng/inputtext';
import { Nullable } from 'primeng/ts-helpers';
import * as lpn from 'google-libphonenumber';

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  model,
  OnInit,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  FormControl,
  FormsModule,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

import { allCountries } from './all-countries';
import { CountryISO } from './enums/country-iso.enum';

import { OverlayDirective } from '../overlay/overlay.directive';
import { DropdownModule } from 'primeng/dropdown';
import { LowerCasePipe, NgClass } from '@angular/common';
import { ChangeData } from './change-data.model';
import { LocalPhoneUtils } from './local-phone-utils';
import { TranslocoDirective } from '@jsverse/transloco';
/**
 * Represents a country.
 */
export interface Country {
  /** Name of the country. */
  name: string;
  /** Code of the country, usually 2 letters in lowercase. */
  iso2: string;
  /** Dial code of the country, usually 2 or 3 digits. */
  dialCode: string;
  /** @ignore */
  priority: number;
  /** @ignore */
  areaCodes?: string[];
  /** @ignore */
  htmlId: string;
  /** @ignore */
  flagClass: string;
  /** Placeholder of the country number: a full number with dial code, or just the number. */
  placeHolder: {
    withDialCode: string;
    withoutDialCode: string;
  }[];
}
/**
 * Represents a phone input component.
 * Example url: https://tst-example.infrabel.be/designsystemng/phone-input
 */
@Component({
  // tslint:disable-next-line: component-selector
  selector: 'inf-phone-input',
  templateUrl: './phone-input.component.html',
  styleUrls: ['./phone-input.component.scss'],
  standalone: true,
  imports: [
    DropdownModule,
    FormsModule,
    NgClass,
    LowerCasePipe,
    InputTextModule,
    OverlayDirective,
    TranslocoDirective,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      // tslint:disable-next-line:no-forward-ref
      // eslint-disable-next-line no-use-before-define
      useExisting: forwardRef(() => PhoneInputComponent),
      multi: true,
    },
    {
      provide: NG_VALIDATORS,
      // eslint-disable-next-line @typescript-eslint/no-use-before-define, no-use-before-define
      useExisting: PhoneInputComponent,
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhoneInputComponent implements OnInit {
  /**
   * Array of preferred countries to be displayed in the phone input component dropdown.
   */
  onlyCountries = input<Array<string>>([]);
  /**
   * The ID of the input element.
   */
  inputId = input.required();
  /**
   * Indicates whether the input is required or not.
   * @default false
   * If true, no param is needed
   * @example
   * ```
   * <inf-phone-input required />
   * ```
   */
  required = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * Determines whether the dial code should be merged.
   * @defaultValue `false`
   * If true, no param is needed
   * @example
   * ```
   * <inf-phone-input mergeDialCode />
   * ```
   */
  mergeDialCode = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * Determines whether the placeholder should be disabled or not.
   *
   * @defaultValue `false`
   * If true, no param is needed
   * @example
   * ```
   * <inf-phone-input disablePlaceHolder />
   * ```
   */
  disablePlaceHolder = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });

  /** Field name in descriptions.
   * @defaultValue infrabel.phone.[fieldName()] */

  customFieldName = input<string>(undefined);

  /**
   * The type of phone number for the phone input component. Can be either `PhoneNumberType.FIXED_LINE_OR_MOBILE`, `PhoneNumberType.MOBILE` or `PhoneNumberType.FIXED_LINE`.
   * @defaultValue `PhoneNumberType.FIXED_LINE_OR_MOBILE`
   */
  phoneType = model<lpn.PhoneNumberType>(
    lpn.PhoneNumberType.FIXED_LINE_OR_MOBILE,
  );
  /**
   * The format of the phone number. Can be either `PhoneNumberFormat.INTERNATIONAL` or `PhoneNumberFormat.NATIONAL`.
   * @defaultValue `PhoneNumberFormat.INTERNATIONAL`
   */
  numberFormat = input<lpn.PhoneNumberFormat>(
    lpn.PhoneNumberFormat.INTERNATIONAL,
  );
  /**
   * The selected country code for the phone input component.
   * It represents the country code of the selected country.
   * @defaultValue `CountryISO.Belgium`
   */
  selectedCountryCode = model<string>(CountryISO.Belgium);

  /**
   * Represents the output event emitted when the selected country changes.
   * @typeParam Country - The type of the country object.
   */
  countryChange = output<Country>();
  /**
   * Event emitter for the focus event.
   */
  onFocus = output<Event>();
  /**
   * Event emitted when the input loses focus.
   */
  onBlur = output<Event>();
  /**
   * Represents the event emitter for the change data event.
   * @typeParam T - The type of data emitted by the event.
   */
  onChangeData = output<ChangeData>();
  /**
   * Indicates whether the phone input has been touched or not.
   */
  isTouched = signal(false);
  /**
   * Indicates whether the phone input has been blurred.
   */
  isBlurred = signal(false);
  /**
   * Indicates whether the phone input is currently focused or not.
   */
  focused = signal(false);
  /**
   * Indicates whether the phone input is disabled.
   */
  disabled = signal(false);

  /**
   * The input field element for the phone input component.
   */
  inputField = viewChild<HTMLInputElement>('inputField');

  /**
   * The ID of the element(s) that describe the phone input component.
   * This is used for accessibility purposes.
   */
  ariaDescribedby = computed(() => `${this.inputId()}-described-by`);

  /**
   * Represents the validations for the phone input component.
   */
  validations = signal(undefined);
  /**
   * Array of all countries.
   */
  allCountries: Array<Country> = [];
  /**
   * Utility class for phone number handling.
   */
  phoneUtil: any = lpn.PhoneNumberUtil.getInstance();
  /**
   * The search text used for filtering the list of countries in the phone input component.
   */
  countrySearchText = '';
  /**
   * The value of the phone input component.
   * @type {Nullable<string>}
   */
  value: Nullable<string> = null;
  /**
   * The placeholder number for the phone input component.
   */
  placeholder = computed(() => this.resolvePlaceholder());
  /**
   * The computed field name based on the phone type.
   * @returns The field name.
   */
  fieldName = computed(() => {
    if (this.customFieldName()) return this.customFieldName();
    switch (this.phoneType()) {
      case lpn.PhoneNumberType.FIXED_LINE:
        return 'infrabel.phone.fixed';
      case lpn.PhoneNumberType.MOBILE:
        return 'infrabel.phone.mobile';
      default:
        return 'infrabel.phone.fixedOrMobile';
    }
  });

  /**
   * The computed property that returns the help text for the phone input component.
   * It resolves the help text based on the phone number type.
   *
   * @returns The help text for the phone input component.
   */
  helpTextPhone1 = computed(() =>
    this.resolveHelpTextPhone(lpn.PhoneNumberType.FIXED_LINE),
  );
  /**
   * The computed property that returns the help text for the phone input component.
   * It resolves the help text based on the phone number type (in this case, mobile).
   *
   * @returns The help text for the phone input component.
   */
  helpTextPhone2 = computed(() =>
    this.resolveHelpTextPhone(lpn.PhoneNumberType.MOBILE),
  );
  /**
   * The selected country for the phone input component.
   */
  selectedCountry = computed<Country>(() => this.resolveSelectedCountry());

  /**
   * A callback function that is called when the value of the phone input changes.
   */
  onChange: Function = () => {};
  /**
   * A function that is called when the input is touched.
   */
  onTouched: Function = () => {};
  /**
   * Writes a new value to the phone input component.
   * @param val - The new value to be written.
   */
  writeValue(val: string): void {
    this.changePhoneNumber(val);
  }

  /**
   * Registers a callback function to be invoked when the value of the phone input changes.
   * @param fn - The callback function to be registered.
   */
  registerOnChange(fn: Function): void {
    this.onChange = fn;
  }

  /**
   * Registers a callback function that should be called when the control receives a "blur" event.
   * This is used by Angular forms to update the control's "touched" state.
   *
   * @param fn - The callback function to be registered.
   */
  registerOnTouched(fn: Function): void {
    this.onTouched = fn;
  }
  /**
   * Initializes the component.
   * - Fetches country data.
   * - Filters the list of all countries based on the `onlyCountries` property.
   */
  ngOnInit() {
    this.fetchCountryData();

    if (this.onlyCountries().length) {
      this.allCountries = this.allCountries.filter((c) =>
        this.onlyCountries().includes(c.iso2),
      );
    }
  }

  /**
   * Updates the selected country code and triggers a phone number change when a country is selected from the dropdown.
   * @param e - The event object containing the selected country.
   * @param el - The element to focus after updating the selected country code.
   */
  selectCountryFromDropdown(e: any, el: { focus: () => void }): void {
    const country: Country = e.value;
    this.selectedCountryCode.set(country.iso2);
    this.changePhoneNumber(this.value);
    el.focus();
  }

  /**
   * Updates the phone number value and triggers the necessary change events.
   * @param val - The new phone number value.
   * @returns void
   */
  changePhoneNumber(val: string): void {
    if (!val) {
      this.value = null;
      this.onChange(undefined);
      this.onChangeData.emit(undefined);
      return;
    }
    const changeData = new ChangeData(val, this.selectedCountry());
    this.value = this.mergeDialCode()
      ? changeData.internationalNumber
      : changeData.numberWithoutDial || changeData.rawNumber;
    this.onChange(changeData);
    this.onChangeData.emit(changeData);
    this.markAsTouched();
  }

  /**
   * Handles the focus event when the input field is focused.
   * @param event - The focus event object.
   */
  onInputFocus(event: Event) {
    this.focused.set(true);
    this.onFocus.emit(event);
  }

  /**
   * Handles the blur event when the input loses focus.
   * Sets the focused state to false, marks the input as blurred, and emits the blur event.
   * @param event - The blur event object.
   */
  onInputBlur(event: Event) {
    this.focused.set(false);
    this.isBlurred.set(true);
    this.markAsTouched();
    this.onBlur.emit(event);
  }

  /**
   * Handles the key press event for the input field.
   * Only allows certain characters and key combinations.
   *
   * @param event - The keyboard event object.
   */
  inputKeyPress(event: KeyboardEvent): void {
    const allowedChars = /[0-9\+\-\(\)\ ]/;
    const allowedCtrlChars = /[axcv]/; // Allows copy-pasting
    const allowedOtherKeys = [
      'ArrowLeft',
      'ArrowUp',
      'ArrowRight',
      'ArrowDown',
      'Home',
      'End',
      'Insert',
      'Delete',
      'Backspace',
    ];

    if (
      !allowedChars.test(event.key) &&
      !(event.ctrlKey && allowedCtrlChars.test(event.key)) &&
      !allowedOtherKeys.includes(event.key)
    ) {
      event.preventDefault();
    }
  }

  /**
   * Sets the disabled state of the phone input component.
   * @param isDisabled - A boolean value indicating whether the component should be disabled or not.
   */
  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  /**
   * Validates the phone input control.
   *
   * @param control - The form control to validate.
   * @returns The validation result.
   */
  validate(control: FormControl) {
    const value: ChangeData = control.value;
    if (this.required() && (!value || !value?.rawNumber)) {
      this.validations.set({ required: true });
      return this.validations();
    }

    if (
      (this.mergeDialCode() && !this.selectedCountry()) ||
      !value?.rawNumber
    ) {
      this.validations.set(undefined);
      return this.validations();
    }
    try {
      const phoneUtil: lpn.PhoneNumberUtil = lpn.PhoneNumberUtil.getInstance();
      const phoneNumber = phoneUtil.parse(value?.rawNumber, value?.countryCode);
      if (!phoneUtil.isValidNumberForRegion(phoneNumber, value.countryCode)) {
        this.validations.set({ invalidFormat: true });
        return this.validations();
      }
      if (
        this.phoneType() !== lpn.PhoneNumberType.FIXED_LINE_OR_MOBILE &&
        phoneUtil.getNumberType(phoneNumber) !== this.phoneType()
      ) {
        this.validations.set({ invalidFormat: true });
        return this.validations();
      }
      this.validations.set(undefined);
      return this.validations();
    } catch (e) {
      this.validations.set({ invalidFormat: true });
      return this.validations();
    }
  }

  /**
   * Clearing the list to avoid duplicates (https://github.com/webcat12345/ngx-intl-tel-input/issues/248)
   */
  protected fetchCountryData(): void {
    this.allCountries = [];

    allCountries.forEach((c) => {
      const iso2 = c[1].toString();
      const country: Country = {
        name: c[0].toString(),
        iso2,
        dialCode: c[2].toString(),
        priority: +c[3] || 0,
        areaCodes: (c[4] as string[]) || undefined,
        htmlId: `country-${c[1].toString()}`,
        flagClass: `country-${c[1].toString().toLocaleLowerCase()}`,
        placeHolder: [
          LocalPhoneUtils.getPhoneNumberPlaceHolderByType(
            iso2.toUpperCase(),
            lpn.PhoneNumberType.FIXED_LINE,
          ),
          LocalPhoneUtils.getPhoneNumberPlaceHolderByType(
            iso2.toUpperCase(),
            lpn.PhoneNumberType.MOBILE,
          ),
          LocalPhoneUtils.getPhoneNumberPlaceHolderByType(
            iso2.toUpperCase(),
            lpn.PhoneNumberType.FIXED_LINE_OR_MOBILE,
          ),
        ],
      };

      this.allCountries.push(country);
    });
  }

  /**
   * Resolves the placeholder text for the phone input component.
   * If the phone type is not provided or is not a number, an error is logged.
   * If the placeholder is disabled or the selected country does not have a placeholder,
   * an empty string is returned.
   * Otherwise, the placeholder text is obtained based on the phone type and returned.
   *
   * @returns The resolved placeholder text for the phone input component.
   */
  private resolvePlaceholder() {
    if (typeof this.phoneType() !== 'number' && !this.phoneType()) {
      console.error('phone type should not be empty');
    }
    if (
      this.disablePlaceHolder() ||
      !this.selectedCountry()?.placeHolder ||
      (typeof this.phoneType() !== 'number' && !this.phoneType())
    ) {
      return '';
    }

    return this.getPhoneTextByCountry(this.phoneType());
  }

  /**
   * Resolves the help text for the phone input based on the phone type.
   * @param phoneType - The type of phone number.
   * @returns The help text for the phone input.
   */
  private resolveHelpTextPhone(phoneType: lpn.PhoneNumberType) {
    if (!this.selectedCountry()?.placeHolder) return '';
    if (this.phoneType() !== lpn.PhoneNumberType.FIXED_LINE_OR_MOBILE) {
      // Help text phone 2 is undefined when phone type is not mixed
      if (phoneType === lpn.PhoneNumberType.MOBILE) return undefined;
      return this.getPhoneTextByCountry(this.phoneType());
    }
    return this.getPhoneTextByCountry(phoneType);
  }

  /**
   * Returns the phone text based on the provided phone type.
   * @param phoneType - The type of phone number.
   * @returns The phone text with or without dial code based on the selected country.
   */
  private getPhoneTextByCountry(phoneType: lpn.PhoneNumberType) {
    return this.mergeDialCode()
      ? this.selectedCountry().placeHolder[phoneType].withDialCode
      : this.selectedCountry().placeHolder[phoneType].withoutDialCode;
  }

  /**
   * Resolves the selected country based on the selected country code.
   * @returns The selected country object or undefined if the countries list is missing or the selected country code is empty.
   */
  private resolveSelectedCountry() {
    if (!this.allCountries) {
      console.error('Countries list is missing');
      return undefined;
    }
    if (!this.selectedCountryCode()) {
      console.error('selectedCountryCode should not be empty');
      return undefined;
    }

    return this.allCountries.find(
      (c) => c.iso2.toLowerCase() === this.selectedCountryCode().toLowerCase(),
    );
  }

  /**
   * Marks the phone input as touched.
   * This method invokes the `onTouched` callback and sets the `isTouched` flag to true.
   */
  private markAsTouched() {
    this.onTouched();
    this.isTouched.set(true);
  }
}
