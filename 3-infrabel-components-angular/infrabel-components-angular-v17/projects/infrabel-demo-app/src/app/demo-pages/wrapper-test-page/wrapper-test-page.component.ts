import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { FormElementWrapperComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TooltipModule } from 'primeng/tooltip';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { JsonPipe } from '@angular/common';

export class TemplateFormModel {
  constructor(
    public labeledInputFormValue?: string,
    public labeledDescriptionInputFormValue?: string,
    public requiredLabeledInputFormValue?: string,
  ) {}
}

@Component({
  selector: 'demo-wrapper-test-page',
  standalone: true,
  templateUrl: './wrapper-test-page.component.html',
  styleUrl: './wrapper-test-page.component.scss',
  imports: [
    DemoPageTitleComponent,
    InputTextModule,
    InputTextareaModule,
    FormElementWrapperComponent,
    FormsModule,
    TooltipModule,
    ButtonModule,
    DividerModule,
    JsonPipe,
    ReactiveFormsModule,
  ],
})
export class WrapperTestPageComponent {
  // protected successValue: string;
  // protected errorValue: string;
  // protected errorDescriptionValue: string;
  // protected textAreaMaxLength= 20;
  // protected textAreaValue='';

  templateFormModel = new TemplateFormModel(null, null, null);

  reactiveFormGroup = this.formBuilder.group({
    labeledInputFormValue: [null],
    labeledDescriptionInputFormValue: [null],
    requiredLabeledInputFormValue: [null, Validators.required],
  });

  submittedReactive = false;
  constructor(private formBuilder: FormBuilder) {}

  onSubmit() {}

  onSubmitReactive() {
    this.submittedReactive = true;
  }

  onResetReactive() {
    this.submittedReactive = false;
  }
}
