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
  HelpComponent,
  FaqItem,
  LanguageSwitchComponent,
  Notification,
  PushNotificationsComponent,
  SearchBarExpandComponent,
  SearchBarOverlayComponent,
  ShoppingBasketOverlayComponent,
  ThemeSwitchComponent,
  User,
  UserMenuComponent,
  AutocompleteDirective,
  PositionDirective,
} from '../../../../../infrabel-components-angular/src/public-api';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { AutoCompleteModule } from 'primeng/autocomplete';
type NavType = 'default' | 'custom' | 'link';
@Component({
  selector: 'demo-header-navigation',
  standalone: true,
  templateUrl: './header-navigation.component.html',
  styleUrl: './header-navigation.component.scss',
  imports: [
    AppnameLogoComponent,
    AutocompleteDirective,
    AutoCompleteModule,
    ButtonModule,
    CatalogComponent,
    DemoPageTitleComponent,
    DialogModule,
    FormsModule,
    NgTemplateOutlet,
    HelpComponent,
    LanguageSwitchComponent,
    OverlayPanelModule,
    PositionDirective,
    RadioButtonModule,
    SearchBarExpandComponent,
    SearchBarOverlayComponent,
    ShoppingBasketOverlayComponent,
    OverlayPanelModule,
    PushNotificationsComponent,
    ThemeSwitchComponent,
    TranslateModule,
    UserMenuComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderNavigationComponent {
  isHelpDialogVisible = false;
  isSearchDialogVisible = false;
  catalogItems: MenuItem[] = [
    {
      label: 'ICT',
      url: 'https://servicecatalog.infrabel.be/web/',
    },
  ];

  searchDataToFilter = ['Search', 'Infrabel', 'abcdefghijklmnopqrstuvwxyz'];

  user: User = {
    fullname: 'John Doe',
  };
  faqItems: FaqItem[] = [
    {
      title: 'app.faq',
      text: 'app.faqText',
    },
    {
      title: 'app.faq',
      text: 'app.faqText',
    },
    {
      title: 'app.faq',
      text: 'app.faqText',
    },
  ];
  userMenuItems: MenuItem[] = [];
  shoppingBasketItems: any[] = [];
  notifications: Notification[] = [];
  searchResult: string;
  helpType: NavType = 'default';
  notificationsType: NavType = 'default';
  searchType: NavType = 'default';

  constructor(private translate: TranslateService) {}

  addNotification(isRead?: boolean) {
    this.notifications = [
      ...this.notifications,
      {
        id: Math.random().toString(36).substring(2),
        isRead,
        time: this.randomDate(new Date(2012, 0, 1), new Date()),
        title: 'app.notification',
        text: 'app.notificationText',
        icon: 'far fa-sun',
      },
    ];
  }

  toggleUserPicture() {
    this.user = {
      ...this.user,
      picture: !this.user.picture
        ? '../../../assets/images/avatar-picture.png'
        : undefined,
    };
  }

  toggleUserMenu() {
    this.userMenuItems = this.userMenuItems.length
      ? []
      : [
          ...this.userMenuItems,
          {
            label: this.translate.instant('app.preferences'),
            url: 'https://google.com',
            icon: 'far fa-cog',
          },
          {
            label: this.translate.instant('app.logout'),
            url: 'https://google.com',
            icon: 'far fa-cross',
          },
        ];
  }

  addShopingBasketItem() {
    this.shoppingBasketItems = [...this.shoppingBasketItems, 'test'];
  }
  reset() {
    this.user.picture = undefined;
    this.userMenuItems = [];
    this.shoppingBasketItems = [];
    this.notifications = [];
    this.isHelpDialogVisible = false;
    this.searchResult = undefined;
    this.searchType = 'default';
    this.helpType = 'default';
    this.notificationsType = 'default';
  }

  selectSearch(searchResult: any) {
    this.searchResult = searchResult.value;
  }

  markAsRead(notification: Notification) {
    this.notifications = this.notifications.map((n) =>
      n.id === notification.id ? { ...n, isRead: true } : n,
    );
  }
  randomDate(start: Date, end: Date) {
    return new Date(
      start.getTime() + Math.random() * (end.getTime() - start.getTime()),
    );
  }
}

