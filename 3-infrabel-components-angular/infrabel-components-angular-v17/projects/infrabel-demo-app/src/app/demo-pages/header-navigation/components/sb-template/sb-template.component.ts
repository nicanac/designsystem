import { CounterDirective } from './../../../../../../../infrabel-components-angular/src/lib/counter/counter.directive';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import {
  ShoppingBasketComponent,
  ShoppingBasketItem,
} from '../../../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'sb-template',
  standalone: true,
  templateUrl: './sb-template.component.html',
  styles: '',
  imports: [
    CounterDirective,
    InputNumberModule,
    ButtonModule,
    FormsModule,
    TranslateModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SBTemplateComponent {
  @Input() items: ShoppingBasketItem[];
  @Input() sb: ShoppingBasketComponent;
}
