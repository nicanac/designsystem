import { Component } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { Subject } from 'rxjs';
import { InputWrapperComponent } from '../../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'no-form-demo',
  standalone: true,
  imports: [InputWrapperComponent, DividerModule, InputTextModule],
  templateUrl: './no-form-demo.component.html',
  styleUrl: './no-form-demo.component.scss',
})
export class NoFormDemoComponent {
  isValid: boolean = null;
  isInputPristine = true;
  $isInputValid: Subject<boolean> = new Subject<boolean>();
  isValidContent: boolean = null;
  isInputContentPristine = true;
  $isInputValidErrorContent: Subject<boolean> = new Subject<boolean>();

  onInputChanged(e: Event) {
    this.isInputPristine = false;
    const val = (e.target as HTMLInputElement).value;
    this.isValid = !!val && val.length > 1;
  }

  onInputTemplateContentChanged(e: Event) {
    this.isInputContentPristine = false;
    const val = (e.target as HTMLInputElement).value;
    this.isValidContent = !!val && val.length > 1;
  }
}
