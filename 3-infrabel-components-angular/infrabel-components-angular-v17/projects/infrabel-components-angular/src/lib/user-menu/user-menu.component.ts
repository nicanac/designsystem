import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { Menu, MenuModule } from 'primeng/menu';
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
    MenuModule,
    PositionDirective,
  ],
  templateUrl: './user-menu.component.html',
  styleUrl: './user-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserMenuComponent extends Menu {
  @Input() user: User;
}
