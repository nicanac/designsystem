import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Button } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { InputWrapperComponent } from '../../../../../../infrabel-components-angular/src/public-api';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'reactive-form-demo',
  standalone: true,
  imports: [
    Button,
    DividerModule,
    InputWrapperComponent,
    JsonPipe,
    ReactiveFormsModule,
    InputTextModule,
    RadioButtonModule,
    DemoPageSourceComponent
  ],
  templateUrl: './reactive-form-demo.component.html',
  styleUrl: './reactive-form-demo.component.scss',
})
export class ReactiveFormDemoComponent {
  reactiveFormGroup = this.formBuilder.group({
    requiredInputFormValue: [null, Validators.required],
    requiredInputContentFormValue: [null, Validators.required],
    requiredRadio: [null, Validators.required],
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

