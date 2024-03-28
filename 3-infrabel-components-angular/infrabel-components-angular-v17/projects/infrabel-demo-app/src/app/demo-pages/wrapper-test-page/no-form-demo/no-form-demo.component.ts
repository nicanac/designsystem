import { Component } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { FormElementWrapperComponent } from '../../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'no-form-demo',
  standalone: true,
  imports: [FormElementWrapperComponent, DividerModule],
  templateUrl: './no-form-demo.component.html',
  styleUrl: './no-form-demo.component.scss',
})
export class NoFormDemoComponent {}
