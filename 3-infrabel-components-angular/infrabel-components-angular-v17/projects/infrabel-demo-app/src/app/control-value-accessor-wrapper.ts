import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Directive, forwardRef } from '@angular/core';

@Directive()
export abstract class ControlValueAccessorWrapper implements ControlValueAccessor {
  // Subclasses should override this with the child ControlValueAccessor

  writeValue(obj: any): void {
    this.getChildCtrl().writeValue(obj);
  }

  registerOnChange(fn: any): void {
    this.getChildCtrl().registerOnChange(fn);
  }

  registerOnTouched(fn: any): void {
    this.getChildCtrl().registerOnTouched(fn);
  }

  setDisabledState?(isDisabled: boolean): void {
    this.getChildCtrl().setDisabledState(isDisabled);
  }

  protected abstract getChildCtrl(): ControlValueAccessor;

}