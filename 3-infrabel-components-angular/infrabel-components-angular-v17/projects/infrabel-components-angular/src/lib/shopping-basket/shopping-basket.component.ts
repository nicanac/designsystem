import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  WritableSignal,
  signal,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { InfBadgeDirective } from '../badge/badge.directive';
import { OverlayPanelWrapperBaseComponent } from '../overlay-panel-wrapper-base/overlay-panel-wrapper-base.component';
import { PositionDirective } from '../position/position.directive';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormsModule } from '@angular/forms';
import { LinkComponent } from '../link/link.component';
import { CounterDirective } from '../counter/counter.directive';

export interface ShoppingBasketItem {
  id: string;
  title: string;
  description: string;
  numberOfItems: number;
  maxNumberOfItems: number;
  icon?: string;
}

@Component({
  selector: 'inf-shopping-basket',
  standalone: true,
  imports: [
    BadgeModule,
    ButtonModule,
    FormsModule,
    InfBadgeDirective,
    CounterDirective,
    LinkComponent,
    InputNumberModule,
    PositionDirective,
    OverlayPanelModule,
    TranslateModule,
  ],
  templateUrl: './shopping-basket.component.html',
  styleUrl: './shopping-basket.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShoppingBasketComponent extends OverlayPanelWrapperBaseComponent {
  @Input() checkoutUrl: string;
  @Output() itemsChange: EventEmitter<ShoppingBasketItem[]> =
    new EventEmitter();
  @Output() onAddItem: EventEmitter<string> = new EventEmitter();
  @Output() onRemoveItem: EventEmitter<string> = new EventEmitter();
  @Output() onDeleteItem: EventEmitter<string> = new EventEmitter();

  sbNumber: WritableSignal<string> = signal('0');

  private _items: ShoppingBasketItem[];
  get items() {
    return this._items;
  }
  @Input({ required: true }) set items(val: ShoppingBasketItem[]) {
    this._items = val;
    this.sbNumber.set(
      this.items.reduce((acc, item) => acc + item.numberOfItems, 0).toString(),
    );
  }

  changeNumberOfItems(e: any, id: string) {
    if (e.formattedValue < e.value) {
      this.addItem(id, e.value);
    } else this.removeItem(id, e.value);
  }

  deleteItem(id: string) {
    const items = this.items.filter((sbItem) => sbItem.id !== id);
    this.onDeleteItem.emit(id);
    this.itemsChange.emit(items);
  }

  private addItem(id: string, val: number) {
    const items = this.items.map((sbItem) =>
      sbItem.id === id && sbItem.numberOfItems < sbItem.maxNumberOfItems
        ? <ShoppingBasketItem>{
            ...sbItem,
            numberOfItems: val,
          }
        : sbItem,
    );
    this.onAddItem.emit(id);
    this.itemsChange.emit(items);
  }
  private removeItem(id: string, val: number) {
    if (val <= 0) {
      this.deleteItem(id);
      return;
    }
    const items = this.items.map((sbItem) =>
      sbItem.id !== id
        ? sbItem
        : <ShoppingBasketItem>{
            ...sbItem,
            numberOfItems: val,
          },
    );
    this.onRemoveItem.emit(id);
    this.itemsChange.emit(items);
  }
}
