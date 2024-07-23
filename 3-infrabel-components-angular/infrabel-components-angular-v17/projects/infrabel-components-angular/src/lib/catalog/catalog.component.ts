import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  input,
  output,
} from '@angular/core';
import { Button } from 'primeng/button';
import { OverlayDirective } from '../overlay/overlay.directive';
import { NavComponent } from '../nav/nav.component';
import { HideMenuEvent } from '../menu-resources/models';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { BaseMenuOverlayComponent } from '../menu-resources/base-menu-overlay.component';
import { MenuState } from '../menu-resources/menu-state';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';

/**
 * Represents the CatalogComponent class.
 * This component is responsible for displaying a catalog of items.
 *
 * @extends BaseMenuOverlayComponent
 *  It inherits some elements from BaseMenuComponent:
 * - styleClass: input for The CSS class(es) to be applied to the navigation block.
 * - model: input which is an Array of menu items for the navigation block.
 */
@Component({
  selector: 'inf-catalog',
  standalone: true,
  imports: [Button, OverlayPanelModule, NavComponent, OverlayDirective],
  providers: [MenuState, OverlayMenuState],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent
  extends BaseMenuOverlayComponent
  implements OnDestroy
{
  /**
   * The label for the button (required).
   */
  btnLabel = input.required();

  /**
   * The small label for the button.
   */
  btnSmallLabel = input<string>();

  /**
   * The element to which the overlay should be appended.
   */
  appendTo = input<any>();

  /**
   * Event emitted when the overlay is shown.
   */
  onShow = output<MouseEvent>();

  /**
   * Event emitted when the overlay is hidden.
   */
  onHide = output<MouseEvent>();

  /**
   * Constructs a new instance of the CatalogComponent class.
   * @param el - The ElementRef instance.
   */
  constructor(protected override el: ElementRef) {
    super(el);
  }

  /**
   * Toggles the overlay visibility.
   * @param e - The MouseEvent that triggered the toggle.
   * @param trigger - The trigger element for the overlay.
   */
  toggleOverlay(e: MouseEvent, trigger?: any) {
    this.trigger = trigger || e.currentTarget || e.target;
    this.menuState.toggleOverlay(e, trigger, this.overlay());
    if (this.overlay()?.overlayVisible) this.onShow.emit(e);
    else this.onHide.emit(e);
  }

  /**
   * Hides the menu item and the overlay.
   * @param e - The HideMenuEvent object.
   */
  override hideItem(e: HideMenuEvent) {
    super.hideItem(e);
    if (e.item?.items) return;
    this.overlay()?.hide();
    this.onHide.emit(e.event);
  }
}
