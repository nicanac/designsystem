import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { FormElementWrapperComponent } from '../../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'reactive-form-demo',
  standalone: true,
  imports: [
    ButtonModule,
    DividerModule,
    FormElementWrapperComponent,
    JsonPipe,
    ReactiveFormsModule,
    InputTextModule,
  ],
  templateUrl: './reactive-form-demo.component.html',
  styleUrl: './reactive-form-demo.component.scss',
})
export class ReactiveFormDemoComponent {
  reactiveFormGroup = this.formBuilder.group({
    labeledInputFormValue: [null],
    labeledDescriptionInputFormValue: [null],
    requiredLabeledInputFormValue: [null, Validators.required],
  });

  submittedReactive = false;
  constructor(private formBuilder: FormBuilder) {}

  onSubmitReactive() {
    this.submittedReactive = true;
  }

  onResetReactive() {
    this.submittedReactive = false;
  }
}
