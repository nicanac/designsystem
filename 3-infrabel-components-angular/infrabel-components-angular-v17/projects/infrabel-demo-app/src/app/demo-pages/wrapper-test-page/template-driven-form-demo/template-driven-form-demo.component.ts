import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { FormElementWrapperComponent } from '../../../../../../infrabel-components-angular/src/public-api';

export class TemplateFormModel {
  constructor(
    public labeledInputFormValue?: string,
    public labeledDescriptionInputFormValue?: string,
    public requiredLabeledInputFormValue?: string,
  ) {}
}

@Component({
  selector: 'template-driven-form-demo',
  standalone: true,
  imports: [
    ButtonModule,
    DividerModule,
    FormsModule,
    FormElementWrapperComponent,
    JsonPipe,
  ],
  templateUrl: './template-driven-form-demo.component.html',
  styleUrl: './template-driven-form-demo.component.scss',
})
export class TemplateDrivenFormDemoComponent {
  templateFormModel = new TemplateFormModel(null, null, null);

  onSubmit() {}
}
