import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { Component } from '@angular/core';
import {
  AppnameLogoComponent,
  CatalogComponent,
  FaqComponent,
  FaqItem,
  InfUtils,
  LanguageSwitchComponent,
  Notification,
  PushNotificationsComponent,
  SearchBarComponent,
  ShoppingBasketOverlayComponent,
  ThemeSwitchComponent,
  User,
  UserMenuComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'demo-header-navigation',
  standalone: true,
  templateUrl: './header-navigation.component.html',
  styleUrl: './header-navigation.component.scss',
  imports: [
    AppnameLogoComponent,
    CatalogComponent,
    CommonModule,
    FaqComponent,
    LanguageSwitchComponent,
    SearchBarComponent,
    ShoppingBasketOverlayComponent,
    PushNotificationsComponent,
    ThemeSwitchComponent,
    TranslateModule,
    UserMenuComponent,
  ],
})
export class HeaderNavigationComponent {
  catalogItems: MenuItem[] = [
    {
      label: 'ICT',
      url: 'https://servicecatalog.infrabel.be/web/',
    },
  ];

  user: User = {
    fullname: 'John Doe',
    picture: '../../../assets/images/avatar-picture.png',
  };
  faqItems: FaqItem[];
  userMenuItems: MenuItem[];
  shoppingBasketItems = ['test'];

  notifications: Notification[];
  private destroy$ = InfUtils.destroy();

  constructor(private translate: TranslateService) {
    this.notifications = [
      {
        id: '1',
        isRead: true,
        title: 'app.notification1',
        text: 'app.notificationText1',
      },
      {
        id: '2',
        isRead: false,
        title: 'app.notification2',
        text: 'app.notificationText2',
      },
    ];
    this.faqItems = [
      {
        title: 'app.faq1',
        text: 'app.faqText1',
      },
      {
        title: 'app.faq2',
        text: 'app.faqText2',
      },
    ];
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
  }

  search(e: any) {
    console.log(e);
  }

  markAsRead(e: any) {
    console.log(e);
  }
}

