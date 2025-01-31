import { Button } from 'primeng/button';

import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { NgClass, NgTemplateOutlet } from '@angular/common';

import { BaseMenuComponent } from './base-menu.component';
import { OverlayMenuState } from './overlay-menu-state';
import { KeydownEvent } from './models';
import { LinkComponent } from '../link/link.component';
import { InfUtils } from '../inf-utils';
import { MenuState } from './menu-state';
import { Subscription, filter } from 'rxjs';
import { OverlayPanel } from 'primeng/overlaypanel';
/**
 * Represents a base menu overlay component.
 * This component extends the `BaseMenuComponent` class and is a base (by inheritance) for menus with overlays, such as the mega menu. It should never be used directly in a project.

   * @extends BaseMenuComponent
   * It inherits some elements from BaseMenuComponent:
   * - styleClass: input for The CSS class(es) to be applied to the navigation block.
   * - model: input which is an Array of menu items for the navigation block.
 */

@Component({
  standalone: true,
  imports: [Button, LinkComponent, NgClass, NgTemplateOutlet],
  template: '',
  styles: '',
  providers: [MenuState, OverlayMenuState],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BaseMenuOverlayComponent
  extends BaseMenuComponent
  implements OnDestroy
{
  /**
   * The trigger element that will open the menu overlay.
   */
  trigger: any;
  /**
   * The overlay panel used for displaying the menu resources.
   */
  overlay = viewChild(OverlayPanel);
  /**
   * Represents the state of the menu overlay.
   */
  override readonly menuState = inject(OverlayMenuState);
  protected destroy$ = InfUtils.destroy();
  /**
   * Subscription for the overlay.
   */
  private overlaySubscription: Subscription;

  /**
   * Constructs a new instance of the BaseMenuOverlayComponent.
   * @param el - The ElementRef representing the component's element.
   */
  constructor(protected el: ElementRef) {
    super();

    this.menuState.toggle$
      .pipe(
        filter((x) => !!x),
        this.destroy$(),
      )
      .subscribe((event: any) => {
        this.toggleMenuItem({
          event,
          item: event.type === 'resize' && this.activeItem(),
        });
      });
    effect(() => {
      if (this.overlay() && !this.overlaySubscription) {
        this.overlaySubscription = this.menuState.subscribeToOverlay(
          this.overlay(),
        );
      }
    });

    effect(() => {
      const activeItem = this.activeItem();

      if (InfUtils.isNotEmpty(activeItem)) {
        this.menuState.bindOutsideClickListener(el);
        this.menuState.bindResizeListener();
      } else {
        this.menuState.unbindOutsideClickListener();
        this.menuState.unbindResizeListener();
      }
    });
  }

  /**
   * Handles the keydown event for the menu overlay component.
   * Overrides the base implementation and adds additional functionality.
   * @param e - The keydown event object.
   */
  override keydown(e: KeydownEvent) {
    super.keydown(e);
    if (e.event.key === 'Escape') {
      this.trigger?.focus();
    }
  }

  /**
   * Unbinds the outside click listener and the resize listener.
   */
  ngOnDestroy() {
    if (this.overlaySubscription) this.overlaySubscription.unsubscribe();
    this.menuState.unbindOutsideClickListener();
    this.menuState.unbindResizeListener();
  }
}
