import { JsonPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  OnDestroy,
} from '@angular/core';
import { Button } from 'primeng/button';
import { LinkComponent } from '../link/link.component';
import { MenuState } from '../menu-resources/menu-state';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';
import { BaseMenuOverlayComponent } from '../menu-resources/base-menu-overlay.component';
import { NavComponent } from '../nav/nav.component';

/**
 * Represents a mega menu component.
 *
 * @remarks
 * This component is responsible for rendering a mega menu, which is a large dropdown menu typically used in navigation bars.
 * It extends the `BaseMenuOverlayComponent` class and implements the `OnDestroy` interface.
 *
 * @example
 * ```
 * <inf-mega-menu></inf-mega-menu>
 * ```
 *
 * @publicApi
 */
/**
 * Represents the MegaMenuComponent which is a custom Angular component used for displaying a sub navigation mega menu. It should be used within the <header>.
 * @extends BaseMenuOverlayComponent
 * It inherits some elements from BaseMenuComponent:
 * - styleClass: input for The CSS class(es) to be applied to the navigation block.
 * - model: input which is an Array of menu items for the navigation block.
 */
@Component({
  selector: 'inf-mega-menu',
  standalone: true,
  imports: [
    Button,
    JsonPipe,
    LinkComponent,
    NavComponent,
    NgClass,
    NgTemplateOutlet,
  ],
  providers: [MenuState, OverlayMenuState],
  templateUrl: './mega-menu.component.html',
  styleUrl: './mega-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MegaMenuComponent
  extends BaseMenuOverlayComponent
  implements OnDestroy
{
  /**
   * Represents the HostBinding decorator that adds the 'header-menu' class to the component.
   */
  @HostBinding('class.header-menu') headerMenuClass = true;
}
