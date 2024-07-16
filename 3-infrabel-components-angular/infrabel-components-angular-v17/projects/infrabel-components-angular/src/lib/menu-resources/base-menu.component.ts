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

@Component({
  standalone: true,
  imports: [Button, LinkComponent, NgClass, NgTemplateOutlet],
  template: '',
  styles: '',
  providers: [MenuState],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BaseMenuComponent {
  styleClass = input('');
  showSearchNav = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  showLang = input(true, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  onClickItem = output<ToggleItemEvent>();
  onShowItem = output<ShowMenuEvent>();
  onHideItem = output<HideMenuEvent>();
  model: ModelSignal<InfMenuItem[]> = model([]);
  processedModel = computed(() => this.menuState.processItems(this.model()));
  isInputSearch = false;

  readonly menuState = inject(MenuState);

  protected activeItem = signal<any>(null);

  constructor() {}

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

  showItem(e: ShowMenuEvent) {
    this.onShowItem.emit(e);
  }

  hideItem(e?: HideMenuEvent) {
    this.onHideItem.emit(e);
  }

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

  keydown(e: KeydownEvent) {
    const { event, btn } = e;
    if (event.key === 'Escape') {
      this.hideItem(event);
      btn?.focus();
    }
  }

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
