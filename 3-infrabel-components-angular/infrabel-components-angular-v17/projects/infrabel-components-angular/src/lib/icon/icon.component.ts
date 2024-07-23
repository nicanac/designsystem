import { NgClass } from '@angular/common';
import {
  Attribute,
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';

/**
 * Represents the illustrative icon component (duotone). Those icons are symbols from an svg sprite. Color is automatically set based on the current theme.
 */
@Component({
  selector: 'inf-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.scss'],
  standalone: true,
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  /**
   * The href of the icon.
   */
  href: string;

  /**
   * The CSS class of the icon.
   */
  iconClass: string;

  private _icon: string;

  /**
   * The ARIA label of the icon.
   */
  constructor(@Attribute('ariaLabel') public ariaLabel: string) {}

  /**
   * Gets the current icon value.
   * @returns The icon value.
   */
  get icon(): string {
    return this._icon;
  }

  /**
   * Sets the icon value (required).
   */
  @Input({ required: true }) set icon(val: string) {
    if (!val) {
      console.error('Icon value is required');
      return;
    }
    this._icon = val;
    this.iconClass = `inf-icon--${this._icon}`;
    this.href = `./assets/images/inf-icons.svg#${this._icon}`;
  }
}
