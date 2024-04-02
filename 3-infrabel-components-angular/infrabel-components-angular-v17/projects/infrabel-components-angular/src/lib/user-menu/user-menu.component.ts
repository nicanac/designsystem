import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { MenuModule, Menu } from 'primeng/menu';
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
    CommonModule,
    MenuModule,
    PositionDirective,
  ],
  templateUrl: './user-menu.component.html',
  styleUrl: './user-menu.component.scss',
})
export class UserMenuComponent extends Menu {
  @Input() user: User;
}
