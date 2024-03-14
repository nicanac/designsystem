import { CommonModule, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormsModule, NgForm, Validators, ReactiveFormsModule } from '@angular/forms';
import { CustomComponentComponent } from './custom-component/custom-component.component';
import { CustomProxyComponent } from './custom-proxy/custom-proxy.component';
import { CustomProxyTemplateComponent } from './custom-proxy-template/custom-proxy-template.component';

@Component({
  selector: 'form-test-page',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CustomComponentComponent,
    CustomProxyComponent,
    CustomProxyTemplateComponent
  ],
  providers: [
    JsonPipe
  ],
  templateUrl: './form-test-page.component.html',
  styleUrl: './form-test-page.component.scss',
})
export class FormTestPageComponent {

  noFormValue: string;
  formValue: string;
  cvaNoFormValue = 'this is a test';
  cvaNoFormProxyValue = 'this is a proxy test';
  noFormProxyValue: string;
  cvaNoFormProxyTemplateValue: string;


  reactiveForm = this.formBuilder.group({
    reactiveFormValue1: ['', Validators.required],
    reactiveFormValue2: ['', Validators.required]
  });

  proxyForm = this.formBuilder.group({
    cvaNoFormProxyValue: ['test', Validators.required],
  });

  proxyTemplateForm = this.formBuilder.group({
    cvaNoFormProxyTemplateValue: ['test', Validators.required],
  });
  
  constructor(private formBuilder: FormBuilder){

  }

  get reactiveFormValue1(): string{
    return this.reactiveForm.get('reactiveFormValue1').value;
  }
  get reactiveFormValue2(): string{
    return this.reactiveForm.get('reactiveFormValue2').value;
  }

  onSubmit(form: NgForm) {
    console.log(form.valid);
  }

  onSubmitReactive() {
    console.log(this.reactiveForm.valid);
  }

  click(){
    this.proxyForm.setValue({cvaNoFormProxyValue: 'AZERTYUIO'});
  }

  clickTemplate(){
    this.proxyTemplateForm.setValue({cvaNoFormProxyTemplateValue: 'AZERTYUIO'});
  }
}
