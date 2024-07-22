import { FilterNavPipe } from '../pipes/filter-nav.pipe';
import { NavComponent } from '../nav/nav.component';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostBinding,
  OnDestroy,
  effect,
  input,
  model,
  viewChild,
} from '@angular/core';

import { LinkComponent } from '../link/link.component';
import { NgTemplateOutlet } from '@angular/common';
import { HideMenuEvent } from '../menu-resources/models';
import { BaseMenuComponent } from '../menu-resources/base-menu.component';
import { MenuState } from '../menu-resources/menu-state';
import { InfUtils } from '../inf-utils';
import { filter } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { SearchNavComponent } from '../search-nav/search-nav.component';

/**
 * Represents a mobile mega menu component.
 * This component is responsible for displaying a menu or a mega menu on mobile devices. It should be used with a side menu or a header menu for the desktops.
 
   * @extends BaseMenuComponent
   * It inherits some elements from BaseMenuComponent:
   * - styleClass: input for The CSS class(es) to be applied to the navigation block.
   * - model: input which is an Array of menu items for the navigation block.
 */
@Component({
  selector: 'inf-mega-menu-mobile',
  standalone: true,
  imports: [
    LinkComponent,
    FilterNavPipe,
    NavComponent,
    NgTemplateOutlet,
    SearchNavComponent,
  ],
  templateUrl: './mega-menu-mobile.component.html',
  providers: [MenuState],
  styleUrl: './mega-menu-mobile.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MegaMenuMobileComponent
  extends BaseMenuComponent
  implements OnDestroy
{
  /**
   * The search term used for filtering menu items.
   */
  searchTerm = input('');

  /**
   * Indicates whether the mega menu is visible or not (2 way binding).
   */
  visible = model(false);

  visible$ = toObservable(this.visible);

  /**
   * The trigger for displaying the mega menu.
   */
  trigger = input<any>();

  megamenu = viewChild<NavComponent>('megaMenu');

  protected destroy$ = InfUtils.destroy();

  /**
   * Constructs a new instance of the MegaMenuMobileComponent.
   * @param el - The ElementRef used to access the component's DOM element.
   */
  constructor(protected el: ElementRef) {
    super();
    this.menuState.bindResizeListener();
    this.menuState.toggle$
      .pipe(
        filter((x) => !!x),
        this.destroy$(),
      )
      .subscribe(() => {
        this.toggleMenuItem(null);
        this.visible.set(false);
      });

    this.visible$.pipe(this.destroy$()).subscribe((visible) => {
      if (!visible)
        setTimeout(() => {
          this.toggleMenuItem(null);
        }, 100);
    });

    effect(() => {
      this.isInputSearch = typeof this.searchTerm() === 'string';
    });
  }

  @HostBinding('class.is-open')
  get isOpen() {
    return this.visible();
  }

  /**
   * Hides the menu item and updates the visibility state.
   * @param e - The HideMenuEvent object containing information about the item to hide.
   */
  override hideItem(e: HideMenuEvent) {
    super.hideItem(e);

    if (!!e.item?.items?.length) return;
    this.visible.set(false);
  }

  /**
   * Lifecycle hook that is called when the component is destroyed.
   * It is used to clean up any resources or subscriptions that the component has created.
   */
  ngOnDestroy() {
    this.menuState.unbindResizeListener();
  }
}
