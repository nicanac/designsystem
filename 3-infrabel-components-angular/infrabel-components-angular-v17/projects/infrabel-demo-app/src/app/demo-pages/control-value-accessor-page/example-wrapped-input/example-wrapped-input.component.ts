import { Component, ViewChild, forwardRef } from '@angular/core';
import { FormControlDirective, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { ControlValueAccessorProxy } from '../../../../../../infrabel-components-angular/src/public-api';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'example-wrapped-input',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    InputTextModule
  ],
  providers:  [
    {
      provide: NG_VALUE_ACCESSOR,
      // eslint-disable-next-line no-use-before-define
      useExisting: forwardRef(() => ExampleWrappedInputComponent),
      multi: true
    }
  ],
  templateUrl: './example-wrapped-input.component.html',
  styleUrl: './example-wrapped-input.component.scss'
})
export class ExampleWrappedInputComponent extends ControlValueAccessorProxy {  
  @ViewChild(FormControlDirective, {static: true})
  override formControlDirective: FormControlDirective;
}