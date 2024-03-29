import { Component } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { Subject } from 'rxjs';
import { FormElementWrapperComponent } from '../../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'no-form-demo',
  standalone: true,
  imports: [FormElementWrapperComponent, DividerModule, InputTextModule],
  templateUrl: './no-form-demo.component.html',
  styleUrl: './no-form-demo.component.scss',
})
export class NoFormDemoComponent {
  isValid: boolean = null;
  $isInputValid: Subject<boolean> = new Subject<boolean>();
  isValidContent: boolean = null;
  $isInputValidErrorContent: Subject<boolean> = new Subject<boolean>();

  onInputChanged(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    this.isValid = !!val && val.length > 1;
  }

  onInputTemplateContentChanged(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    this.isValidContent = !!val && val.length > 1;
  }
}
