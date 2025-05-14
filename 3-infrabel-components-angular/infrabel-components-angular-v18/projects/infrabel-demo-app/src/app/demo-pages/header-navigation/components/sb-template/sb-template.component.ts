import { CounterDirective } from './../../../../../../../infrabel-components-angular/src/lib/counter/counter.directive';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import {
  ShoppingBasketComponent,
  ShoppingBasketItem,
} from '../../../../../../../infrabel-components-angular/src/public-api';
import { TranslocoDirective } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'sb-template',
  standalone: true,
  templateUrl: './sb-template.component.html',
  styles: '',
  imports: [
    CounterDirective,
    InputNumberModule,
    Button,
    FormsModule,
    TranslocoDirective,
    DemoPageSourceComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SBTemplateComponent {
  @Input() items: ShoppingBasketItem[];
  @Input() sb: ShoppingBasketComponent;
}
