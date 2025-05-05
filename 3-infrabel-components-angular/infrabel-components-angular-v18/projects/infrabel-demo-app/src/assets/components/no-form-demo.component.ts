import { Component } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { FieldsetModule } from 'primeng/fieldset';
import { Subject } from 'rxjs';
import { InputWrapperComponent } from '../../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'no-form-demo',
  standalone: true,
  imports: [
    InputWrapperComponent,
    DividerModule,
    FieldsetModule,
    InputTextModule,
    InputTextareaModule,
    DemoPageSourceComponent
  ],
  templateUrl: './no-form-demo.component.html',
  styleUrl: './no-form-demo.component.scss',
})
export class NoFormDemoComponent {
  isValid: boolean = null;
  isInputDirty = false;
  $isInputValid: Subject<boolean> = new Subject<boolean>();
  isValidContent: boolean = null;
  isInputContentDirty = false;
  $isInputValidErrorContent: Subject<boolean> = new Subject<boolean>();

  onInputChanged(e: Event) {
    this.isInputDirty = true;
    const val = (e.target as HTMLInputElement).value;
    this.isValid = !!val && val.length > 1;
  }

  onInputTemplateContentChanged(e: Event) {
    this.isInputContentDirty = true;
    const val = (e.target as HTMLInputElement).value;
    this.isValidContent = !!val && val.length > 1;
  }
}

