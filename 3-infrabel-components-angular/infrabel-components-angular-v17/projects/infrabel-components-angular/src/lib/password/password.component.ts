import { ButtonDirective } from 'primeng/button';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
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
import {
  TranslateModule,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { PluralTranslatePipe } from '../pipes/plural-translate.pipe';
import { NgClass } from '@angular/common';

@Component({
  selector: 'inf-password',
  standalone: true,
  imports: [
    ButtonDirective,
    InputTextModule,
    NgClass,
    PluralTranslatePipe,
    TranslateModule,
  ],

  providers: [
    {
      provide: NG_VALIDATORS,
      // eslint-disable-next-line @typescript-eslint/no-use-before-define, no-use-before-define
      useExisting: PasswordComponent,
      multi: true,
    },
    {
      provide: NG_VALUE_ACCESSOR,
      // eslint-disable-next-line @typescript-eslint/no-use-before-define, no-use-before-define
      useExisting: forwardRef(() => PasswordComponent),
      multi: true,
    },
  ],
  templateUrl: './password.component.html',
  styleUrl: './password.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordComponent implements ControlValueAccessor {
  inputId = input.required();
  placeholder = input<string>(null);
  showClear = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  required = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  disabled = model(false);
  minChars = input(8);
  minNumbers = input(1);
  minCaps = input(1);
  minSpecChars = input(1);

  ariaDescribedby = computed(() => `${this.inputId()}-described-by`);
  /**  Ensure at least min number of digits */
  regexNum = computed(
    () => new RegExp(`(?=(.*?\\d){${this.minNumbers()},})`, 'g'),
  );
  /**  Ensure at least min number of caps */
  regexCaps = computed(
    () => new RegExp(`(?=(.*?[A-Z]){${this.minCaps()},})`, 'g'),
  );
  /**  Ensure at least min number of special characters */
  regexSpecialChars = computed(
    () =>
      new RegExp(
        `(?=.*[!@#$%^&*()_=+{};:,<.>\\\\\/\\\]\\\[-]{${this.minSpecChars()}})`,
        'g',
      ),
  );
  /**  Ensure at least min number of any characters */
  regexChars = computed(() => `(?=.*.{${this.minChars()},})`);

  onFocus = output<Event>();
  onBlur = output<Event>();
  onClear = output<any>();

  validations = signal(undefined);

  input = viewChild<ElementRef>('input');

  focused = false;
  unmasked = false;

  value: Nullable<string> = null;
  isTouched = false;
  translatePipe: any;
  pluralTranslate: any;

  constructor(
    private cd: ChangeDetectorRef,
    private translate: TranslateService,
  ) {
    this.translatePipe = new TranslatePipe(this.translate, this.cd);
    this.pluralTranslate = new PluralTranslatePipe();
  }

  onChange: Function = () => {};
  onTouched: Function = () => {};

  writeValue(value: any): void {
    if (value === undefined) this.value = null;
    else this.value = value;
  }

  registerOnChange(fn: Function): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: Function): void {
    this.onTouched = fn;
  }

  onInput(event: Event) {
    this.value = (event.target as HTMLInputElement).value;
    this.onChange(this.value);
    this.markAsTouched();
  }

  onInputFocus(event: Event) {
    this.focused = true;
    this.onFocus.emit(event);
  }

  onInputBlur(event: Event) {
    this.focused = false;

    this.markAsTouched();
    this.onBlur.emit(event);
  }
  toggleInputMasked() {
    this.unmasked = !this.unmasked;
  }

  clearPassword() {
    this.value = null;
    this.onChange(this.value);
    this.writeValue(this.value);
    this.onClear.emit(null);
  }
  validate(control: FormControl) {
    const { value } = control;
    if (this.required() && !value) {
      this.validations.set({ required: true });
    } else {
      this.validations.set({});
      if (this.minChars() && value?.length < this.minChars())
        this.validations.update((v) => ({ ...v, minChars: true }));
      if (this.minNumbers() && !this.regexNum().test(value))
        this.validations.update((v) => ({ ...v, minNumbers: true }));
      if (this.minCaps() && !this.regexCaps().test(value))
        this.validations.update((v) => ({ ...v, minCaps: true }));
      if (this.minSpecChars() && !this.regexSpecialChars().test(value))
        this.validations.update((v) => ({ ...v, minSpecChars: true }));
    }

    if (InfUtils.isEmpty(this.validations())) {
      this.validations.set(undefined);
    }
    return this.validations();
  }

  getValidationTip() {
    let tip = this.translatePipe.transform('infrabel.password.intro');
    const arrayTips = [];
    if (this.minChars()) {
      arrayTips.push(this.getSingleTip(this.minChars(), 'minChars'));
    }
    if (this.minCaps()) {
      arrayTips.push(this.getSingleTip(this.minCaps(), 'minCaps'));
    }
    if (this.minSpecChars()) {
      arrayTips.push(this.getSingleTip(this.minSpecChars(), 'minSpecChars'));
    }
    if (this.minNumbers()) {
      arrayTips.push(this.getSingleTip(this.minNumbers(), 'minNumbers'));
    }
    tip += arrayTips.join(',');
    return tip;
  }

  getSingleTip(minNumber: number, item: string) {
    return ` <span class="${
      this.validations()?.[item] ? 'color-error' : 'color-success'
    }">${this.pluralTranslate.transform(`infrabel.password.${item}`, {
      minNumber,
    })}</span>`;
  }

  setDisabledState(val: boolean): void {
    this.disabled.set(val);
  }

  private markAsTouched() {
    this.onTouched();
    this.isTouched = true;
  }
}
