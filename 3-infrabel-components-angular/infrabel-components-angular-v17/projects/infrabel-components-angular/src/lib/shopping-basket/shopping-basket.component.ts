import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  WritableSignal,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BadgeModule } from 'primeng/badge';
import { Button } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { BaseOverlayPanelWrapperComponent } from '../base-overlay-panel-wrapper/base-overlay-panel-wrapper.component';
import { InfBadgeDirective } from '../badge/badge.directive';
import { CounterDirective } from '../counter/counter.directive';
import { LinkComponent } from '../link/link.component';
import { OverlayDirective } from '../overlay/overlay.directive';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * Represents an item in the shopping basket.
 */
export interface ShoppingBasketItem {
  /**
   * The unique identifier of the item.
   */
  id: string;
  /**
   * The title of the item.
   */
  title: string;

  /**
   * The description of the item.
   */
  description: string;

  /**
   * The number of selected items.
   */
  numberOfItems: number;

  /**
   * The maximum number of items (optional). If different from 1, multiple elements of this item can be added.
   */
  maxNumberOfItems?: number;
  /**
   * The icon of the item (optional).
   */
  icon?: string;
}

/**
 * Component for displaying a shopping basket.
 * @remarks
 * 3 types of display: a simple link to a page, an overlay with a default template, or an overlay with a custom template that you can define in `<ng-template #customTemplate></ng-template>`.
 * @example 
* <inf-shopping-basket
*   url="https://infrabel.be"
*   [appendTo]="header"
*   [(items)]="shoppingBasketItems"
*   (itemsChange)="changeSBItems()"
*   (onAddItem)="addItemToBasket($event)"
*   (onDropItem)="dropItemFromBasket($event)"
*   (onRemoveItem)="removeItemFromBasket($event)"
*   (onShow)="showBasket()"
*   (onHide)="hideBasket()"
*   class="max-tablet:hidden" />
* 
* 
* @example 
* <inf-shopping-basket
*   url="https://infrabel.be"
*   [appendTo]="header"
*   [(items)]="shoppingBasketItems"
*   class="max-tablet:hidden" />
*  
* 
* @example 
* <inf-shopping-basket
*  url="https://infrabel.be"
*  type="custom"
*  [appendTo]="header"
*  [(items)]="shoppingBasketItems"
*  class="max-tablet:hidden">
*   <ng-template #customTemplate>
*     [Your template here]
*   </ng-template>
* </inf-shopping-basket>
 
 */
@Component({
  selector: 'inf-shopping-basket',
  standalone: true,
  imports: [
    BadgeModule,
    Button,
    FormsModule,
    InfBadgeDirective,
    CounterDirective,
    LinkComponent,
    InputNumberModule,
    OverlayDirective,
    OverlayPanelModule,
    TranslocoDirective,
  ],
  templateUrl: './shopping-basket.component.html',
  styleUrl: './shopping-basket.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShoppingBasketComponent extends BaseOverlayPanelWrapperComponent {
  /**
   * Event emitted when anything on items has changed (added, deleted, removed).
   */
  @Output() itemsChange: EventEmitter<ShoppingBasketItem[]> =
    new EventEmitter();

  /**
   * Event emitted when an item is added to the shopping basket.
   */
  @Output() onAddItem: EventEmitter<string> = new EventEmitter();

  /**
   * Event emitted when an item is removed from the shopping basket.
   */
  @Output() onRemoveItem: EventEmitter<string> = new EventEmitter();

  /**
   * Event emitted when an item is dropped from the shopping basket by clicking on the trash button.
   */
  @Output() onDropItem: EventEmitter<string> = new EventEmitter();

  /**
   * The number of items in the shopping basket.
   */
  sbNumber: WritableSignal<string> = signal('0');

  private _items: ShoppingBasketItem[];

  /**
   * Get the items in the shopping basket.
   */
  get items() {
    return this._items;
  }

  /**
   * Required - Set the array of items in the shopping basket. The number in the badge is calculated from its length.
   */
  @Input({ required: true }) set items(val: ShoppingBasketItem[]) {
    this._items = val;
    this.sbNumber.set(
      this.items.reduce((acc, item) => acc + item.numberOfItems, 0).toString(),
    );
  }

  /**
   * Change the number of items for a specific item in the shopping basket through the number input.
   * @param e - The event object.
   * @param id - The ID of the item.
   */
  changeNumberOfItems(e: any, id: string) {
    if (e.formattedValue < e.value) {
      this.addItem(id, e.value);
    } else {
      this.removeItem(id, e.value);
    }
  }

  /**
   * Drop item occurrence(s) from the shopping basket by clicking on the trash button.
   * @param id - The ID of the item to drop.
   */
  dropItem(id: string) {
    const items = this.items.filter((sbItem) => sbItem.id !== id);
    this.onDropItem.emit(id);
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

  /**
   * Removes an item from the shopping basket.
   *
   * @param id - The ID of the item to be removed.
   * @param val - The new value for the number of items.
   */
  private removeItem(id: string, val: number) {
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
