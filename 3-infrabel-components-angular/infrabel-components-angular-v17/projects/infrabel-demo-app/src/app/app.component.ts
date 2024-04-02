import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { primeNGModules } from '../primeng-modules';

import { FormsModule } from '@angular/forms';
import * as lib from '../../../infrabel-components-angular/src/public-api';
import { DemoMenuComponent } from './demo-menu/demo-menu.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormsModule,
    lib.LanguageSwitchComponent,
    lib.ThemeSwitchComponent,
    lib.AppnameLogoComponent,
    lib.CatalogComponent,
    lib.PushNotificationsComponent,
    lib.SearchBarComponent,
    lib.ShoppingBasketDropdownComponent,
    lib.SwipeComponent,
    lib.UserMenuComponent,
    DemoMenuComponent,
    ...primeNGModules,
    TranslateModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
  isBasketVisible = false;
  catalogItems: MenuItem[] = [
    {
      label: 'ICT',
      url: 'https://servicecatalog.infrabel.be/web/',
    },
  ];

  user: lib.User = {
    fullname: 'John Doe',
    picture: '../../../assets/images/avatar-picture.png',
  };

  userMenuItems: MenuItem[] = [
    {
      label: this.translate.instant('app.preferences'),
      url: 'https://google.com',
      icon: 'far fa-cog',
    },
  ];

  notifications: lib.Notification[] = [
    {
      id: '1',
      isRead: true,
      title: 'Notification',
      text: 'Some text with <strong>HTML</strong>',
    },
    {
      id: '2',
      isRead: false,
      title: 'Notification 2',
      text: 'Some text with <strong>HTML</strong>',
    },
  ];

  constructor(private translate: TranslateService) {}

  search(e: any) {
    console.log(e);
  }

  markAsRead(e: any) {
    console.log(e);
  }
}

