import {ControlContainer, ControlValueAccessor, FormControl, FormControlDirective} from '@angular/forms';
import {Directive, Injector, Input} from '@angular/core';

@Directive()
export abstract class ControlValueAccessorProxy implements ControlValueAccessor {
    @Input()
    formControl: FormControl;
    @Input()
    formControlName: string;

    formControlDirective: FormControlDirective;
  
    private onTouched: any;
  
    constructor(private injector: Injector){}
  
    // Gets FormControl if formControl or formControlName is given. If formControlName is given, then this.controlContainer.control is the parent FormGroup (or FormArray) instance.
    get control(): FormControl {
      return this.formControl || this.controlContainer.control.get(this.formControlName) as FormControl;
    }
  
    private get controlContainer() {
      return this.injector.get(ControlContainer);
    }
    
    writeValue(v: any) {
        this.formControlDirective.valueAccessor.writeValue(v);
    }
  
    registerOnChange(fn: any) {
      this.formControlDirective.valueAccessor.registerOnChange(fn);
    }
  
    registerOnTouched(fn: any) {
        this.onTouched = fn;
        this.formControlDirective.valueAccessor.registerOnTouched(fn);
    }
  
    setDisabledState(isDisabled: boolean): void {
      this.formControlDirective.valueAccessor.setDisabledState(isDisabled);
    }
  
    onBlur(event: FocusEvent) {
      this.onTouched(event);
    }
}
