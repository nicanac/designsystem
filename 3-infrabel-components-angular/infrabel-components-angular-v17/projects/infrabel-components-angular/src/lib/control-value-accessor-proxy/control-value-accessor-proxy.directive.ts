import { ControlValueAccessor, FormControl, FormControlDirective, NgControl } from '@angular/forms';
import { Directive, Injector } from '@angular/core';

@Directive()
export abstract class ControlValueAccessorProxy implements ControlValueAccessor {
  formControlDirective: FormControlDirective;

  private onTouched: any;

  constructor(private injector: Injector) {}

  get control(): FormControl {
    return this.ngControl.control as FormControl;
  }

  private get ngControl() {
    return this.injector.get(NgControl);
  }

  writeValue(v: any) {
    this.formControlDirective.valueAccessor.writeValue(v);
  }

  registerOnChange(fn: (_: any) => void): void {
    this.formControlDirective.valueAccessor.registerOnChange(fn);
  }

  registerOnTouched(fn: any) {
    this.onTouched = fn;
    this.formControlDirective.valueAccessor.registerOnTouched(fn);
  }

  setDisabledState(isDisabled: boolean): void {
    this.formControlDirective.valueAccessor.setDisabledState(isDisabled);
  }

  onBlur() {
    this.onTouched();
  }
}
