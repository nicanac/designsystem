import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { TieredMenu, TieredMenuModule } from 'primeng/tieredmenu';
import { PositionDirective } from '../position/position.directive';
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
    PositionDirective,
  ],
  templateUrl: './user-menu.component.html',
  styleUrl: './user-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserMenuComponent extends TieredMenu {
  @Input() user: User;
}
