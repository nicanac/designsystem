import { CommonModule } from '@angular/common';
import {
  Attribute,
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';

@Component({
  selector: 'inf-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.scss'],
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  href: string;
  iconClass: string;

  private _icon: string;

  constructor(@Attribute('ariaLabel') public ariaLabel: string) {}

  get icon(): string {
    return this._icon;
  }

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
