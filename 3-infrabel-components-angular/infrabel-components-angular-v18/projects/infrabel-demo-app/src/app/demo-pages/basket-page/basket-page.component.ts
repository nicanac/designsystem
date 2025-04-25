import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import {
  CounterDirective,
  ShoppingBasketComponent,
  ShoppingBasketItem,
} from '../../../../../infrabel-components-angular/src/public-api';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { DatePipe } from '@angular/common';
import { TranslocoDirective } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';
interface ShoppingBasketItemExtend extends ShoppingBasketItem {
  title2: string;
  itemDate: Date;
  fromHour: Date;
  toHour: Date;
}

@Component({
  selector: 'basket-page',
  standalone: true,
  imports: [
    Button,
    CounterDirective,
    DatePipe,
    DemoPageTitleComponent,
    FormsModule,
    InputNumberModule,
    ShoppingBasketComponent,
    TranslocoDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './basket-page.component.html',
  styleUrl: './basket-page.component.scss',
})
export class BasketPageComponent {
  showNotifButtons = false;
  emptyBasket: ShoppingBasketItem[] = [];

  shoppingBasketItems1: ShoppingBasketItem[] = [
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
      title: 'Shopping basket item',
      icon: 'far fa-train',
      numberOfItems: 1,
    },
    <ShoppingBasketItem>{
      id: Math.random().toString(36).substring(2),
      title: 'Shopping basket item',
      description: 'Description is optional',
      icon: 'far fa-train',
      numberOfItems: 1,
    },
  ];
  shoppingBasketItems2: ShoppingBasketItem[] = [
    <ShoppingBasketItem>{
      id: Math.random().toString(36).substring(2),
      title: 'Multipliable shopping basket item',
      icon: 'far fa-train',
      numberOfItems: 2,
      maxNumberOfItems: 10,
    },
    <ShoppingBasketItem>{
      id: Math.random().toString(36).substring(2),
      title: 'Multipliable shopping basket item',
      icon: 'far fa-train',
      numberOfItems: 5,
      maxNumberOfItems: 6,
    },
    <ShoppingBasketItem>{
      id: Math.random().toString(36).substring(2),
      title: 'Multipliable shopping basket item',
      description: 'Description is optional',
      icon: 'far fa-train',
      numberOfItems: 2,
      maxNumberOfItems: 10,
    },
  ];
  shoppingBasketItems3: ShoppingBasketItemExtend[] = [
    <ShoppingBasketItemExtend>{
      id: Math.random().toString(36).substring(2),
      title: 'Antwerpen-Noord',
      title2: 'Staatsspoorweg Stations',
      itemDate: new Date(2042, 5, 5),
      fromHour: new Date(2042, 5, 5, 10, 42),
      toHour: new Date(2042, 5, 5, 16, 42),
      icon: 'far fa-train',
      numberOfItems: 1,
    },
    <ShoppingBasketItemExtend>{
      id: Math.random().toString(36).substring(2),
      title:
        'Antwerpen-Noord with a very very long long name like this can happen',
      title2: 'Staatsspoorweg Stations',
      itemDate: new Date(2042, 5, 5),
      fromHour: new Date(2042, 5, 5, 10, 42),
      toHour: new Date(2042, 5, 5, 16, 42),
      icon: 'far fa-train',
      numberOfItems: 1,
    },
  ];

  showBasket() {
    console.log('Show Basket');
  }
  hideBasket() {
    console.log('Hide Basket');
  }
  changeSBItems() {
    console.log('Shopping basket items changed');
  }

  addItemToBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item added`);
  }
  removeItemFromBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item removed`);
  }
  dropItemFromBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item deleted`);
  }
}

