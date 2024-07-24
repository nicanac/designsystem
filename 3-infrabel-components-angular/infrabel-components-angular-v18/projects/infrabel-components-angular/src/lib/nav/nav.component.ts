import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  input,
  output,
  viewChild,
} from '@angular/core';
import {
  InfMenuItem,
  InfTemplateDirective,
  LabelTextDirective,
  LinkComponent,
  ToggleItemEvent,
} from '../../public-api';
import { NgTemplateOutlet, NgClass } from '@angular/common';
import { ButtonDirective } from 'primeng/button';
import { Nullable } from 'primeng/ts-helpers';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * Represents the navigation component used in Action menu, Catalog, Mega menu, Mega menu mobile, Side menu and User menu. Normally, should not be used directly in a project.
 */
@Component({
  selector: 'inf-nav',
  standalone: true,
  imports: [
    ButtonDirective,
    InfTemplateDirective,
    LabelTextDirective,
    LinkComponent,
    NgClass,
    NgTemplateOutlet,
    TranslocoDirective,
  ],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavComponent {
  /**
   * The prefix for CSS classes applied to the component.
   */
  classPrefix = input.required<string>();

  /**
   * The CSS class(es) to be applied to the component.
   */
  styleClass = input('');

  /**
   * The template for the item switch in action menu (if needed).
   */
  itemSwitchTemplate = input<Nullable<TemplateRef<any>>>();

  /**
   * The model representing the menu items.
   */
  model = input.required<InfMenuItem[]>();

  /**
   * Event emitted when an item is clicked.
   */
  onClickItem = output<ToggleItemEvent>();

  /**
   * Event emitted when a key is pressed.
   */
  onKeydown = output<{ event: KeyboardEvent; btn?: HTMLButtonElement }>();

  /**
   * Reference to the button element.
   */
  btn = viewChild<HTMLButtonElement>('btn');

  /**
   * Indicates whether the component is in a top navigation.
   */
  isHeader = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });

  constructor(public el: ElementRef) {}

  /**
   * Handles the click event on an item.
   * @param event - The click event.
   * @param item - The clicked item.
   * @param subMenu - The sub-menu element.
   */
  clickItem(event?: any, item?: InfMenuItem, subMenu?: HTMLElement) {
    this.onClickItem.emit({ event, item, subMenu });
  }

  /**
   * Handles the keydown event.
   * @param event - The keydown event.
   * @param btn - The button element.
   */
  keydown(event: KeyboardEvent, btn?: HTMLButtonElement) {
    this.onKeydown.emit({ event, btn });
  }
}
