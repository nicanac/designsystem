import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { primeNGModules } from '../primeng-modules';
import { InfUtils } from './../../../infrabel-components-angular/src/lib/inf-utils';

import { FormsModule } from '@angular/forms';
import {
  TranslateModule,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import * as lib from '../../../infrabel-components-angular/src/public-api';
import { DemoMenuComponent } from './demo-menu/demo-menu.component';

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
  providers: [TranslateService],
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
  translatePipe: TranslatePipe;

  userMenuItems: MenuItem[];

  notifications: lib.Notification[];
  private destroy$ = InfUtils.destroy();

  constructor(private translate: TranslateService) {
    this.translate.onLangChange.pipe(this.destroy$()).subscribe(() => {
      this.setTranslations();
    });
  }
  setTranslations() {
    this.userMenuItems = [
      {
        label: this.translate.instant('app.preferences'),
        url: 'https://google.com',
        icon: 'far fa-cog',
      },
    ];
    this.notifications = [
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
  }

  search(e: any) {
    console.log(e);
  }

  markAsRead(e: any) {
    console.log(e);
  }
}

