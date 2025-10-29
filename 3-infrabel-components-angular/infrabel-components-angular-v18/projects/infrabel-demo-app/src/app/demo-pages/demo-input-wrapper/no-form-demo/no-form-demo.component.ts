import { Component, Input } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { FieldsetModule } from 'primeng/fieldset';
import { Subject } from 'rxjs';
import { InputWrapperComponent } from '../../../../../../infrabel-components-angular/src/public-api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'no-form-demo',
  standalone: true,
  imports: [
    InputWrapperComponent,
    DividerModule,
    FieldsetModule,
    InputTextModule,
    InputTextareaModule,
    FormsModule,
    CommonModule
  ],
  templateUrl: './no-form-demo.component.html',
  styleUrls: ['./no-form-demo.component.scss'],
})
export class NoFormDemoComponent {
  icon: string = '';
  isValid: boolean = null;
  isInputDirty = false;
  $isInputValid: Subject<boolean> = new Subject<boolean>();
  isValidContent: boolean = null;
  isInputContentDirty = false;
  $isInputValidErrorContent: Subject<boolean> = new Subject<boolean>();
  prefixText: string = 'Prefix';
  suffixText: string = 'Suffix';
  inputValue: string = '';
  inputValue1: string = '';
  inputValue2: string = '';
  inputValue3: string = '';
  inputValue4: string = '';
  inputValue5: string = '';
  inputValue6: string = '';
  inputValue7: string = '';
  inputValue8: string = '';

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
  
  clearInput() {
    this.inputValue = '';
    this.inputValue1 = '';
    this.inputValue2 = '';
    this.inputValue3 = '';
    this.inputValue4 = '';
    this.inputValue5 = '';
    this.inputValue6 = '';
    this.inputValue7 = '';
    this.inputValue8 = '';
    this.isInputDirty = false;
    this.isValid = false;
}
}

