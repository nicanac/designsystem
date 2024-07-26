import { Button } from 'primeng/button';

import {
  ChangeDetectionStrategy,
  Component,
  ModelSignal,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { MenuState } from './menu-state';
import {
  ShowMenuEvent,
  HideMenuEvent,
  InfMenuItem,
  ToggleItemEvent,
  KeydownEvent,
} from './models';
import { LinkComponent } from '../link/link.component';

/**
 * Common base (by inheritance) for SideMenuComponent, MegaMenuMobileComponent, BaseMenuOverlayComponent. It should never be used directly in a project.
 */

@Component({
  standalone: true,
  imports: [Button, LinkComponent, NgClass, NgTemplateOutlet],
  template: '',
  styles: '',
  providers: [MenuState],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BaseMenuComponent {
  /**
   * The CSS class(es) to be applied to the menu component.
   */
  styleClass = input('');

  /**
   * Array of menu items for the inherited menucomponents.
   */
  model: ModelSignal<InfMenuItem[]> = model([]);
  /**
   * The processed model of the menu.
   * It is computed based on the menu state and the current model.
   */
  processedModel = computed(() => this.menuState.processItems(this.model()));
  /**
   * Event emitter for the toggle item event.
   * @event onClickItem
   * @type {EventEmitter<ToggleItemEvent>}
   */
  onClickItem = output<ToggleItemEvent>();
  /**
   * Event emitter for showing a menu item.
   *
   * @remarks
   * This event emitter is used to emit events when a menu item needs to be shown.
   *
   * @typeParam T - The type of the event payload.
   */
  onShowItem = output<ShowMenuEvent>();
  /**
   * Event emitter for hiding the menu item.
   */
  onHideItem = output<HideMenuEvent>();
  /**
   * Indicates whether there is a current search from the navigation filter or not.
   */
  isInputSearch = false;

  /**
   * Represents the state of the menu.
   */
  readonly menuState = inject(MenuState);

  /**
   * Represents the currently active item in the menu.
   */
  protected activeItem = signal<any>(null);

  /**
   * Toggles the visibility of a menu item.
   *
   * @param e - The toggle item event containing the item and event information.
   */
  toggleMenuItem(e?: ToggleItemEvent) {
    const item = e ? e.item : undefined;
    const event = e ? e.event : undefined;

    const itemId = item?.id;

    if (item && item.disabled) return;
    const shouldHide = !itemId || item.expanded || !item.items;

    this.model.set(
      this.toggleExpanded(this.processedModel(), itemId, shouldHide),
    );

    if (shouldHide) {
      this.hideItem({ event, item });
    } else this.showItem({ event, item });
  }

  /**
   * When item is shown, emits the onShowItem output
   */
  showItem(e: ShowMenuEvent) {
    this.onShowItem.emit(e);
  }
  /**
   * When item is hidden, emits the onHideItem output
   */
  hideItem(e?: HideMenuEvent) {
    this.onHideItem.emit(e);
  }

  /**
   * Handles the click event of a menu item.
   * @param e - The toggle item event containing the event and the clicked item.
   */
  clickItem(e: ToggleItemEvent) {
    this.isInputSearch = false;
    const { event, item } = e;
    if (item && item.disabled) return;
    this.onClickItem.emit(e);
    if (item && item.command)
      item.command({
        originalEvent: event,
        item,
      });
    this.toggleMenuItem(e);
  }

  /**
   * Handles the keydown event for the menu item.
   * @param e - The keydown event object.
   */
  keydown(e: KeydownEvent) {
    const { event, btn } = e;
    if (event.key === 'Escape') {
      this.hideItem(event);
      btn?.focus();
    }
  }

  /**
   * Toggles the expanded state of menu items recursively.
   *
   * @param items - The array of menu items.
   * @param itemId - The ID of the item to toggle.
   * @param shouldHide - A boolean indicating whether the item should be hidden.
   * @returns The updated array of menu items.
   */
  protected toggleExpanded(
    items: InfMenuItem[],
    itemId: string,
    shouldHide: boolean,
  ) {
    items.forEach((itemModel) => {
      let shouldHideParent = shouldHide;
      if (itemModel.items) {
        if (itemModel.items.some((x) => x.expanded)) shouldHideParent = false;
        this.toggleExpanded(itemModel.items, itemId, shouldHide);
      }
      if (shouldHideParent) {
        itemModel.expanded = false;
        this.activeItem.set(null);
      } else {
        itemModel.expanded =
          itemModel.id === itemId ? !itemModel.expanded : false;
        if (itemModel.items?.some((x) => x.id === itemId)) {
          itemModel.expanded = true;
        }
        if (itemModel.expanded && itemModel.id === itemId) {
          this.activeItem.set(itemModel);
        }
      }
    });
    return items;
  }
}
