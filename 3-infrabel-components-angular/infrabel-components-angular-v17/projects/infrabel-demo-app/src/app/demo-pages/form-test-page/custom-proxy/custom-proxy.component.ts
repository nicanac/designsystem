import { CommonModule } from '@angular/common';
import { Component, Injector, Input, ViewChild, forwardRef } from '@angular/core';
import { ControlContainer, ControlValueAccessor, FormControl, FormControlDirective, FormGroupDirective, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

// export const  formDirectiveProvider:  any  =  {
//   provide:  ControlContainer,
//   useExisting:  forwardRef(()  =>  FormGroupDirective)
//   };

@Component({
  selector: 'custom-proxy',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  providers:  [
    {
      provide: NG_VALUE_ACCESSOR,
      // eslint-disable-next-line no-use-before-define
      useExisting: forwardRef(() => CustomProxyComponent),
      multi: true
    }
  ],
  templateUrl: './custom-proxy.component.html',
  styleUrl: './custom-proxy.component.scss'
})
export class CustomProxyComponent implements ControlValueAccessor {
  @ViewChild(FormControlDirective, {static: true})
  formControlDirective: FormControlDirective;
  @Input()
  formControl: FormControl;
  @Input()
  formControlName: string;

  private onTouched: any;

  constructor(private injector: Injector){}

  /* get hold of FormControl instance no matter formControl or formControlName is given. If formControlName is given, then this.controlContainer.control is the parent FormGroup (or FormArray) instance. */
  get control(): FormControl {
    return this.formControl || this.controlContainer.control.get(this.formControlName) as FormControl;
  }

  get controlContainer() {
    return this.injector.get(ControlContainer);
  }
  
  // From ControlValueAccessor interface
  writeValue(v: any) {
      this.formControlDirective.valueAccessor.writeValue(v);
  }

  // From ControlValueAccessor interface
  registerOnChange(fn: any) {
    this.formControlDirective.valueAccessor.registerOnChange(fn);
  }

  // From ControlValueAccessor interface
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
