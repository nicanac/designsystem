import { Component, ViewChild, forwardRef } from '@angular/core';
import { FormControlDirective, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { ControlValueAccessorProxy } from '../../../../../../infrabel-components-angular/src/public-api';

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
export class CustomProxyComponent extends ControlValueAccessorProxy {  
  @ViewChild(FormControlDirective, {static: true})
  override formControlDirective: FormControlDirective;
}
