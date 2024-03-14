import { Component, forwardRef } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'custom-proxy-template',
  standalone: true,
  imports: [
    FormsModule
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      // eslint-disable-next-line no-use-before-define
      useExisting: forwardRef(() => CustomProxyTemplateComponent),
      multi: true
    }
  ],
  templateUrl: './custom-proxy-template.component.html',
  styleUrl: './custom-proxy-template.component.scss'
})
export class CustomProxyTemplateComponent {
  private innerValue: string;

  // Placeholders for the callbacks which are later provided
  // by the Control Value Accessor
  private onTouchedCallback: () => void;
  private onChangeCallback: (_: any) => void;

  get value(){
    return this.innerValue;
  }

  set value(v: string){
    if(v !== this.innerValue ){
      this.innerValue = v;
      this.onChangeCallback(v);
    }
  }


  // From ControlValueAccessor interface
  writeValue(value: any) {
     this.innerValue = value;
  }

  // From ControlValueAccessor interface
  registerOnChange(fn: any) {
    this.onChangeCallback = fn;
  }

  // From ControlValueAccessor interface
  registerOnTouched(fn: any) {
    this.onTouchedCallback = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    //
  }

  onBlur() {
    this.onTouchedCallback();
  }
}
