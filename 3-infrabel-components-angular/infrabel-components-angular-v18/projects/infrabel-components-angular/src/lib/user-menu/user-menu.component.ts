import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  input,
  output,
} from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { Button } from 'primeng/button';
import { OverlayDirective } from '../overlay/overlay.directive';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { NavComponent } from '../nav/nav.component';
import { BaseMenuOverlayComponent } from '../menu-resources/base-menu-overlay.component';
import { HideMenuEvent } from '../menu-resources/models';
import { MenuState } from '../menu-resources/menu-state';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';
/**
 * Represents a user.
 */
export interface User {
  [key: string]: string;
  /**
   * The full name of the user.
   */
  fullname: string;
  /**
   * The URL of the user's picture.
   */
  picture?: string;
}
/**
 * Represents a user menu component.
 *
 * @extends BaseMenuOverlayComponent
 *  It inherits some elements from BaseMenuComponent:
 * - styleClass: input for The CSS class(es) to be applied to the navigation block.
 * - model: input which is an Array of menu items for the navigation block.

 */
@Component({
  selector: 'inf-user-menu',
  standalone: true,
  imports: [
    AvatarModule,
    Button,
    NgTemplateOutlet,
    OverlayPanelModule,
    NavComponent,
    OverlayDirective,
  ],
  templateUrl: './user-menu.component.html',
  styleUrl: './user-menu.component.scss',
  providers: [MenuState, OverlayMenuState],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserMenuComponent
  extends BaseMenuOverlayComponent
  implements OnDestroy
{
  /**
   * Determines whether to show the user icon.
   */
  showIcon = input(false);
  /**
   * Specifies the alignment of the user menu.
   * @remarks
   * The `alignMenu` property accepts one of the following values:
   * - `'center'`: Aligns the user menu to the center.
   * - `'left'`: Aligns the user menu to the left.
   * - `'right'`: Aligns the user menu to the right.
   */
  alignMenu = input<'center' | 'left' | 'right'>('center');
  /**
   * The element to which the user menu will be appended.
   * This can be a DOM element or a CSS selector.
   * If not specified, the user menu will be appended to the document body.
   */
  appendTo = input<any>();
  /**
   * Represents the user object.
   */
  user = input<User>();
  /**
   * Event emitter for when the user menu is displayed.
   * @event onShow
   * @type {EventEmitter<MouseEvent>}
   */
  onShow = output<MouseEvent>();
  /**
   * Event emitter for when the user menu is hidden.
   * @event onShow
   * @type {EventEmitter<MouseEvent>}
   */
  onHide = output<MouseEvent>();

  initials = computed(
    () =>
      this.user()
        ?.fullname?.split(' ')
        .slice(0, 2)
        .map((name) => name[0].toUpperCase())
        .join(''),
  );
  constructor(protected override el: ElementRef) {
    super(el);
  }

  /**
   * Toggles the overlay visibility and emits events based on the overlay state.
   *
   * @param e - The mouse event that triggered the toggle.
   * @param trigger - The trigger element for the overlay. If not provided, it will be determined based on the event target.
   */
  toggleOverlay(e: MouseEvent, trigger?: any) {
    this.trigger = trigger || e.currentTarget || e.target;
    this.menuState.toggleOverlay(e, trigger, this.overlay());
    if (this.overlay()?.overlayVisible) this.onShow.emit(e);
    else this.onHide.emit(e);
  }

  override hideItem(e: HideMenuEvent) {
    super.hideItem(e);
    if (e.item?.items) return;
    this.overlay()?.hide();
    this.onHide.emit(e.event);
  }
}
