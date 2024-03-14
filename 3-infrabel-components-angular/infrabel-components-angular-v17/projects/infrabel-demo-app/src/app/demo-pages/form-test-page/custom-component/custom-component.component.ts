import { CommonModule } from '@angular/common';
import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'custom-component',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  providers:  [
    {
      provide: NG_VALUE_ACCESSOR,
      // eslint-disable-next-line no-use-before-define
      useExisting: forwardRef(() => CustomComponentComponent),
      multi: true
    }
  ],
  templateUrl: './custom-component.component.html',
  styleUrl: './custom-component.component.scss'
})
export class CustomComponentComponent implements ControlValueAccessor{
  inputValue: string;
  onChange: (value: string) => void;


  writeValue(value: string): void {
    this.inputValue = value;
    // console.log('writeValue:' + value);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {

  }
  
  setDisabledState?(isDisabled: boolean): void {

  }

  onButton(value: string) {
    this.onChange(value);
    // console.log('inputValue: ' + this.inputValue);
    // console.log('value: ' + value);
  }
}
