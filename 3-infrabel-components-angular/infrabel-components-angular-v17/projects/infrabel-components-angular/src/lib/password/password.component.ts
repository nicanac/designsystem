/* eslint-disable no-use-before-define */
import { ButtonDirective } from 'primeng/button';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  forwardRef,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormControl,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { InfUtils } from '../inf-utils';
import { Nullable } from 'primeng/ts-helpers';

import { PluralTranslatePipe } from '../pipes/plural-translate.pipe';
import { NgClass } from '@angular/common';
import { TranslocoDirective, translate } from '@jsverse/transloco';

/**
 * Represents the PasswordComponent class.
 * This component is responsible for rendering a password input field with validation rules.
 */
@Component({
  selector: 'inf-password',
  standalone: true,
  imports: [
    ButtonDirective,
    InputTextModule,
    NgClass,
    PluralTranslatePipe,
    TranslocoDirective,
  ],
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: PasswordComponent,
      multi: true,
    },
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PasswordComponent),
      multi: true,
    },
  ],
  templateUrl: './password.component.html',
  styleUrl: './password.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordComponent implements ControlValueAccessor {
  /**
   * The ID of the password input field (required).
   */
  inputId = input.required();

  /**
   * The placeholder text for the password input field.
   */
  placeholder = input<string>(null);

  /**
   * Indicates whether the password input field is required or not.
   */
  required = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });

  /**
   * Indicates whether the password input field is disabled or not (2 way binding).
   */
  disabled = model(false);

  /**
   * The minimum number of characters required for the password.
   */
  minChars = input(8);

  /**
   * The minimum number of numeric characters required for the password.
   */
  minNumbers = input(1);

  /**
   * The minimum number of capital letters required for the password.
   */
  minCaps = input(1);

  /**
   * The minimum number of special characters required for the password.
   */
  minSpecChars = input(1);

  /**
   * The ID of the element that describes the password input field.
   */
  ariaDescribedby = computed(() => `${this.inputId()}-described-by`);

  /**
   * Regular expression to ensure the minimum number of digits in the password.
   */
  regexNum = computed(
    () => new RegExp(`(?=(.*?\\d){${this.minNumbers()},})`, 'g'),
  );

  /**
   * Regular expression to ensure the minimum number of capital letters in the password.
   */
  regexCaps = computed(
    () => new RegExp(`(?=(.*?[A-Z]){${this.minCaps()},})`, 'g'),
  );

  /**
   * Regular expression to ensure the minimum number of special characters in the password.
   */
  regexSpecialChars = computed(
    () =>
      new RegExp(
        `(?=.*[!@#$%^&*()_=+{};:,<.>\\\\\/\\\]\\\[-]{${this.minSpecChars()}})`,
        'g',
      ),
  );

  /**
   * Regular expression to ensure the minimum number of any characters in the password.
   */
  regexChars = computed(() => `(?=.*.{${this.minChars()},})`);

  /**
   * Event emitted when the password input field receives focus.
   */
  onFocus = output<Event>();

  /**
   * Event emitted when the password input field loses focus.
   */
  onBlur = output<Event>();

  /**
   * Signal to store the validation results.
   */
  validations = signal(undefined);

  /**
   * Reference to the password input field.
   */
  input = viewChild<ElementRef>('input');

  /**
   * Indicates whether the password input field is focused or not.
   */
  focused = false;

  /**
   * Indicates whether the password input field is unmasked or not.
   */
  unmasked = false;

  /**
   * The value of the password input field.
   */
  value: Nullable<string> = null;

  /**
   * Indicates whether the password input field has been touched or not.
   */
  isTouched = false;

  /**
   * Instance of the PluralTranslatePipe class.
   */
  pluralTranslate: any;

  /**
   * Initializes a new instance of the PasswordComponent class.
   */
  constructor() {
    this.pluralTranslate = new PluralTranslatePipe();
  }

  /**
   * Function to be called when the value of the password input field changes.
   */
  onChange: Function = () => {};

  /**
   * Function to be called when the password input field is touched.
   */
  onTouched: Function = () => {};

  /**
   * Writes a new value to the password input field.
   * @param value - The new value for the password input field.
   */
  writeValue(value: string | null | undefined): void {
    if (value === undefined) this.value = null;
    else this.value = value;
  }

  /**
   * Registers a callback function to be called when the value of the password input field changes.
   * @param fn - The callback function to be registered.
   */
  registerOnChange(fn: Function): void {
    this.onChange = fn;
  }

  /**
   * Registers a callback function to be called when the password input field is touched.
   * @param fn - The callback function to be registered.
   */
  registerOnTouched(fn: Function): void {
    this.onTouched = fn;
  }

  /**
   * Event handler for the input event of the password input field.
   * @param event - The input event object.
   */
  onInput(event: Event) {
    this.value = (event.target as HTMLInputElement).value;
    this.onChange(this.value);
    this.markAsTouched();
  }

  /**
   * Event handler for the focus event of the password input field.
   * @param event - The focus event object.
   */
  onInputFocus(event: Event) {
    this.focused = true;
    this.onFocus.emit(event);
  }

  /**
   * Event handler for the blur event of the password input field.
   * @param event - The blur event object.
   */
  onInputBlur(event: Event) {
    this.focused = false;
    this.markAsTouched();
    this.onBlur.emit(event);
  }

  /**
   * Toggles the visibility of the password input field.
   */
  toggleInputMasked() {
    this.unmasked = !this.unmasked;
  }

  /**
   * Validates the value of the password input field.
   * @param control - The form control object.
   * @returns The validation result.
   */
  validate(control: FormControl) {
    const { value } = control;
    const validationResults: any = {};

    if (this.required() && !value) {
      validationResults['required'] = true;
    }
    this.checkMinChars(value, validationResults);
    this.checkMinNumbers(value, validationResults);
    this.checkMinCaps(value, validationResults);
    this.checkMinSpecChars(value, validationResults);

    const isEmpty = InfUtils.isEmpty(validationResults);
    this.validations.set(isEmpty ? undefined : validationResults);
    return this.validations();
  }

  /**
   * Gets the validation tip for the password input field.
   * @returns The validation tip.
   */
  getValidationTip() {
    let tip = translate('infrabel.password.intro');
    const arrayTips = [];
    if (this.minChars()) {
      arrayTips.push(`${this.getSingleTip(this.minChars(), 'minChars')}`);
    }
    if (this.minCaps()) {
      arrayTips.push(`${this.getSingleTip(this.minCaps(), 'minCaps')}`);
    }
    if (this.minSpecChars()) {
      arrayTips.push(
        `${this.getSingleTip(this.minSpecChars(), 'minSpecChars')}`,
      );
    }
    if (this.minNumbers()) {
      arrayTips.push(`${this.getSingleTip(this.minNumbers(), 'minNumbers')}`);
    }
    tip += arrayTips.join(',');
    return tip;
  }

  /**
   * Gets a single validation tip for a specific validation rule.
   * @param minNumber - The minimum number required for the validation rule.
   * @param item - The name of the validation rule.
   * @returns The single validation tip.
   */
  getSingleTip(minNumber: number, item: string) {
    return ` <strong class="${
      this.isTouched
        ? this.validations()?.[item]
          ? 'color-error'
          : 'color-success'
        : ''
    }">${this.pluralTranslate.transform(`infrabel.password.${item}`, {
      number: minNumber,
    })}</strong>`;
  }

  /**
   * Translates the password validation item.
   * @param item - The name of the validation item.
   * @param minNumber - The minimum number required for the validation item.
   * @returns The translated password validation item.
   */
  pTranslate(item: string, minNumber: number) {
    const suffix =
      minNumber === 0 ? 'none' : minNumber === 1 ? 'singular' : 'plural';
    return translate(`infrabel.password.${item}.${suffix}`);
  }

  /**
   * Sets the disabled state of the password input field.
   * @param val - The disabled state value.
   */
  setDisabledState(val: boolean): void {
    this.disabled.set(val);
  }

  /**
   * Checks the minimum number of characters in the password.
   * @param value - The value of the password input field.
   * @param results - The validation results object.
   */
  private checkMinChars(value: string, results: any) {
    if (this.minChars() && value?.length < this.minChars()) {
      results['minChars'] = true;
    }
  }

  /**
   * Checks the minimum number of numeric characters in the password.
   * @param value - The value of the password input field.
   * @param results - The validation results object.
   */
  private checkMinNumbers(value: string, results: any) {
    if (this.minNumbers() && !this.regexNum().test(value)) {
      results['minNumbers'] = true;
    }
  }

  /**
   * Checks the minimum number of capital letters in the password.
   * @param value - The value of the password input field.
   * @param results - The validation results object.
   */
  private checkMinCaps(value: string, results: any) {
    if (this.minCaps() && !this.regexCaps().test(value)) {
      results['minCaps'] = true;
    }
  }

  /**
   * Checks the minimum number of special characters in the password.
   * @param value - The value of the password input field.
   * @param results - The validation results object.
   */
  private checkMinSpecChars(value: string, results: any) {
    if (this.minSpecChars() && !this.regexSpecialChars().test(value)) {
      results['minSpecChars'] = true;
    }
  }

  /**
   * Marks the password input field as touched.
   */
  private markAsTouched() {
    this.onTouched();
    this.isTouched = true;
  }
}
