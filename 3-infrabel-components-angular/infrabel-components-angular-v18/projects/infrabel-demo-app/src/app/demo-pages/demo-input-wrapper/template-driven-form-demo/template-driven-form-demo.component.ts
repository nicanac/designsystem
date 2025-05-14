import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { InputWrapperComponent } from '../../../../../../infrabel-components-angular/src/public-api';

export class TemplateFormModel {
  constructor(
    public requiredInputValue?: string,
    public requiredInputContentValue?: string,
  ) {}
}
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'template-driven-form-demo',
  standalone: true,
  imports: [
    Button,
    DividerModule,
    FormsModule,
    InputWrapperComponent,
    JsonPipe,
    InputTextModule,
    DemoPageSourceComponent
  ],
  templateUrl: './template-driven-form-demo.component.html',
  styleUrl: './template-driven-form-demo.component.scss',
})
export class TemplateDrivenFormDemoComponent {
  templateFormModel = new TemplateFormModel(null, null);

  onSubmit() {}
}

