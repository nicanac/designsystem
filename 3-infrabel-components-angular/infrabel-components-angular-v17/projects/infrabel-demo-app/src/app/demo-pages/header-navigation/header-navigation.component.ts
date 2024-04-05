import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import {
  AppnameLogoComponent,
  CatalogComponent,
  FaqComponent,
  FaqItem,
  InfUtils,
  LanguageSwitchComponent,
  Notification,
  PushNotificationsComponent,
  SearchBarExpandComponent,
  SearchBarOverlayComponent,
  ShoppingBasketOverlayComponent,
  ThemeSwitchComponent,
  User,
  UserMenuComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { FormsModule } from '@angular/forms';
type SearchBarType = 'expand' | 'overlay' | 'link';
@Component({
  selector: 'demo-header-navigation',
  standalone: true,
  templateUrl: './header-navigation.component.html',
  styleUrl: './header-navigation.component.scss',
  imports: [
    AppnameLogoComponent,
    ButtonModule,
    CatalogComponent,
    DemoPageTitleComponent,
    FormsModule,
    NgTemplateOutlet,
    FaqComponent,
    LanguageSwitchComponent,
    RadioButtonModule,
    SearchBarExpandComponent,
    SearchBarOverlayComponent,
    ShoppingBasketOverlayComponent,
    PushNotificationsComponent,
    ThemeSwitchComponent,
    TranslateModule,
    UserMenuComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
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
  };
  faqItems: FaqItem[] = [];
  userMenuItems: MenuItem[] = [];
  shoppingBasketItems: any[] = [];
  notifications: Notification[] = [];
  searchResult: string;
  searchType: SearchBarType = 'expand';
  private destroy$ = InfUtils.destroy();

  constructor(private translate: TranslateService) {}

  addNotification(isRead?: boolean) {
    this.notifications = [
      ...this.notifications,
      {
        id: Math.random().toString(36).substring(2),
        isRead,
        title: 'app.notification',
        text: 'app.notificationText',
      },
    ];
  }

  toggleUserPicture() {
    this.user.picture = !this.user.picture
      ? '../../../assets/images/avatar-picture.png'
      : undefined;
  }

  addUserMenu() {
    this.userMenuItems = [
      ...this.userMenuItems,
      {
        label: this.translate.instant('app.preferences'),
        url: 'https://google.com',
        icon: 'far fa-cog',
      },
    ];
  }
  addFaqItem() {
    this.faqItems = [
      ...this.faqItems,
      {
        title: 'app.faq',
        text: 'app.faqText',
      },
    ];
  }

  addShopingBasketItem() {
    this.shoppingBasketItems = [...this.shoppingBasketItems, 'test'];
  }
  reset() {
    this.user.picture = undefined;
    this.faqItems = [];
    this.userMenuItems = [];
    this.shoppingBasketItems = [];
    this.notifications = [];
  }

  search(searchResult: any) {
    this.searchResult = searchResult.value;
  }

  markAsRead(notification: Notification) {
    this.notifications = this.notifications.map((n) =>
      n.id === notification.id ? { ...n, isRead: true } : n,
    );
  }
}

