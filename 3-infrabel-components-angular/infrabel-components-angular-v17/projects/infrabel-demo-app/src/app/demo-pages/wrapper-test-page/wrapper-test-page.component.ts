import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { NoFormDemoComponent } from './no-form-demo/no-form-demo.component';
import { ReactiveFormDemoComponent } from './reactive-form-demo/reactive-form-demo.component';
import { TemplateDrivenFormDemoComponent } from './template-driven-form-demo/template-driven-form-demo.component';

@Component({
  selector: 'demo-wrapper-test-page',
  standalone: true,
  templateUrl: './wrapper-test-page.component.html',
  styleUrl: './wrapper-test-page.component.scss',
  imports: [
    DemoPageTitleComponent,
    NoFormDemoComponent,
    TemplateDrivenFormDemoComponent,
    ReactiveFormDemoComponent,
  ],
})
export class WrapperTestPageComponent {
  // protected successValue: string;
  // protected errorValue: string;
  // protected errorDescriptionValue: string;
  // protected textAreaMaxLength= 20;
  // protected textAreaValue='';
}
