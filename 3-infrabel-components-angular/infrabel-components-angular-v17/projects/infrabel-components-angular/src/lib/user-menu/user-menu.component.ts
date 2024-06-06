import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { TieredMenu, TieredMenuModule } from 'primeng/tieredmenu';
import { OverlayDirective } from '../overlay/overlay.directive';
export interface User {
  [key: string]: string;
  fullname: string;
  picture?: string;
}
@Component({
  selector: 'inf-user-menu',
  standalone: true,
  imports: [
    AvatarModule,
    ButtonModule,
    NgTemplateOutlet,
    TieredMenuModule,
    OverlayDirective,
  ],
  templateUrl: './user-menu.component.html',
  styleUrl: './user-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserMenuComponent extends TieredMenu {
  @Input() showIcon = false;

  public userInitials: string;
  private _user: User;

  public get initials(): string {
    return this.userInitials;
  }

  public get user(): User {
    return this._user;
  }
  @Input() set user(val: User) {
    if (!val) {
      return;
    }
    this._user = val;
    if (!!this._user.fullname) {
      this.userInitials = this._user.fullname
        .split(' ')
        .slice(0, 2)
        .map((name) => name[0].toUpperCase())
        .join('');
    }
  }
}
