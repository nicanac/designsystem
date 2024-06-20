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
import { TranslateModule } from '@ngx-translate/core';
import { JsonPipe, LowerCasePipe, NgClass } from '@angular/common';
import { ChangeData } from './change-data.model';
import { LocalPhoneUtils } from './local-phone-utils';
export interface Country {
  name: string;
  iso2: string;
  dialCode: string;
  priority: number;
  areaCodes?: string[];
  htmlId: string;
  flagClass: string;
  placeHolder: {
    withDialCode: string;
    withoutDialCode: string;
  }[];
}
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
    JsonPipe,
    LowerCasePipe,
    InputTextModule,
    OverlayDirective,
    TranslateModule,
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
  onlyCountries = input<Array<string>>([]);
  inputId = input.required();
  required = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  mergeDialCode = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  disablePlaceHolder = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });

  phoneType = model<lpn.PhoneNumberType>(
    lpn.PhoneNumberType.FIXED_LINE_OR_MOBILE,
  );
  numberFormat = input<lpn.PhoneNumberFormat>(
    lpn.PhoneNumberFormat.INTERNATIONAL,
  );
  selectedCountryCode = model<string>(CountryISO.Belgium);

  countryChange = output<Country>();
  onFocus = output<Event>();
  onBlur = output<Event>();
  isTouched = signal(false);
  isBlurred = signal(false);
  focused = signal(false);
  disabled = signal(false);

  inputField = viewChild<HTMLInputElement>('inputField');

  ariaDescribedby = computed(() => `${this.inputId()}-described-by`);

  validations = signal(undefined);
  allCountries: Array<Country> = [];
  phoneUtil: any = lpn.PhoneNumberUtil.getInstance();
  countrySearchText = '';
  value: Nullable<string> = null;
  placeholder = computed(() => this.resolvePlaceholder());
  fieldName = computed(() => {
    switch (this.phoneType()) {
      case lpn.PhoneNumberType.FIXED_LINE:
        return 'infrabel.phone.fixed';
      case lpn.PhoneNumberType.MOBILE:
        return 'infrabel.phone.mobile';
      default:
        return 'infrabel.phone.fixedOrMobile';
    }
  });
  helpTextPhone1 = computed(() =>
    this.resolveHelpTextPhone(lpn.PhoneNumberType.FIXED_LINE),
  );
  helpTextPhone2 = computed(() =>
    this.resolveHelpTextPhone(lpn.PhoneNumberType.MOBILE),
  );
  onChangeData = output<ChangeData>();
  selectedCountry = computed<Country>(() => this.resolveSelectedCountry());

  constructor() {}

  onChange: Function = () => {};
  onTouched: Function = () => {};
  writeValue(val: string): void {
    this.changePhoneNumber(val);
  }

  registerOnChange(fn: Function): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: Function): void {
    this.onTouched = fn;
  }
  ngOnInit() {
    this.fetchCountryData();

    if (this.onlyCountries().length) {
      this.allCountries = this.allCountries.filter((c) =>
        this.onlyCountries().includes(c.iso2),
      );
    }
  }

  selectCountryFromDropdown(e: any, el: { focus: () => void }): void {
    const country: Country = e.value;
    this.selectedCountryCode.set(country.iso2);
    this.changePhoneNumber(this.value);
    el.focus();
  }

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

  onInputFocus(event: Event) {
    this.focused.set(true);
    this.onFocus.emit(event);
  }

  onInputBlur(event: Event) {
    this.focused.set(false);
    this.isBlurred.set(true);
    this.markAsTouched();
    this.onBlur.emit(event);
  }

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

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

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

  private resolveHelpTextPhone(phoneType: lpn.PhoneNumberType) {
    if (!this.selectedCountry()?.placeHolder) return '';
    if (this.phoneType() !== lpn.PhoneNumberType.FIXED_LINE_OR_MOBILE) {
      // Help text phone 2 is undefined when phone type is not mixed
      if (phoneType === lpn.PhoneNumberType.MOBILE) return undefined;
      return this.getPhoneTextByCountry(this.phoneType());
    }
    return this.getPhoneTextByCountry(phoneType);
  }

  private getPhoneTextByCountry(phoneType: lpn.PhoneNumberType) {
    return this.mergeDialCode()
      ? this.selectedCountry().placeHolder[phoneType].withDialCode
      : this.selectedCountry().placeHolder[phoneType].withoutDialCode;
  }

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

  private markAsTouched() {
    this.onTouched();
    this.isTouched.set(true);
  }
}
