import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import {
  CounterDirective,
  ShoppingBasketComponent,
  ShoppingBasketItem,
} from '../../../../../infrabel-components-angular/src/public-api';
import { TranslateModule } from '@ngx-translate/core';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'basket-page',
  standalone: true,
  imports: [
    ButtonModule,
    CounterDirective,
    ShoppingBasketComponent,
    FormsModule,
    InputNumberModule,
    DemoPageTitleComponent,
    TranslateModule,
  ],
  templateUrl: './basket-page.component.html',
  styleUrl: './basket-page.component.scss',
})
export class BasketPageComponent {
  showNotifButtons = false;
  emptyBasket: ShoppingBasketItem[] = [];

  shoppingBasketItems: ShoppingBasketItem[] = [
    <ShoppingBasketItem>{
      id: Math.random().toString(36).substring(2),
      title: 'Shopping basket item',
      description: 'This is some description',
      icon: 'far fa-train',
      numberOfItems: 1,
      maxNumberOfItems: 1,
    },
    <ShoppingBasketItem>{
      id: Math.random().toString(36).substring(2),
      title: 'Multipliable shopping basket item',
      description: 'You can add multiple items of this SB item.',
      icon: 'far fa-train',
      numberOfItems: 2,
      maxNumberOfItems: 10,
    },
    <ShoppingBasketItem>{
      id: Math.random().toString(36).substring(2),
      title: 'Multipliable shopping basket item',
      description: 'You can add multiple items of this SB item.',
      icon: 'far fa-train',
      numberOfItems: 4,
      maxNumberOfItems: 10,
    },
  ];

  showBasket() {
    console.log('Show Basket');
  }
  hideBasket() {
    console.log('Hide Basket');
  }
  changeSBItems(sbItems: ShoppingBasketItem[]) {
    // console.log('Shopping basket items changed');
    // console.table(sbItems);
  }

  addItemToBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item added`);
  }
  removeItemFromBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item removed`);
  }
  deleteItemFromBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item deleted`);
  }
}

