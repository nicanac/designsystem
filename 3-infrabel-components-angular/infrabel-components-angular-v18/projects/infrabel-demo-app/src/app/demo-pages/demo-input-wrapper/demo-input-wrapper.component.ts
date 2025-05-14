import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { NoFormDemoComponent } from './no-form-demo/no-form-demo.component';
import { ReactiveFormDemoComponent } from './reactive-form-demo/reactive-form-demo.component';
import { TemplateDrivenFormDemoComponent } from './template-driven-form-demo/template-driven-form-demo.component';
import { ComplexFormComponent } from './complex-form/complex-form.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-wrapper-test-page',
  standalone: true,
  templateUrl: './demo-input-wrapper.component.html',
  styleUrl: './demo-input-wrapper.component.scss',
  imports: [
    ComplexFormComponent,
    DemoPageTitleComponent,
    NoFormDemoComponent,
    TemplateDrivenFormDemoComponent,
    ReactiveFormDemoComponent,
    DemoPageSourceComponent
  ],
})
export class DemoInputWrapperComponent {}


