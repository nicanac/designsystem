import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import {
  AppnameLogoComponent,
  AutocompleteDirective,
  CatalogComponent,
  FaqItem,
  HelpComponent,
  InfBadgeDirective,
  LanguageSwitchComponent,
  Notification,
  PositionDirective,
  PushNotificationsComponent,
  SearchBarComponent,
  ShoppingBasketComponent,
  ShoppingBasketItem,
  ThemeSwitchComponent,
  User,
  UserMenuComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { InputNumberModule } from 'primeng/inputnumber';
import { SBTemplateComponent } from './components/sb-template/sb-template.component';
import { HelpTemplateComponent } from './components/help-template/help-template.component';
import { SearchTemplateComponent } from './components/search-template/search-template.component';
import { NotificationsTemplateComponent } from './components/notifications-template/notifications-template.component';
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
    InfBadgeDirective,
    InputNumberModule,
    ButtonModule,
    CatalogComponent,
    DemoPageTitleComponent,
    DialogModule,
    FormsModule,
    NgTemplateOutlet,
    HelpComponent,
    HelpTemplateComponent,
    LanguageSwitchComponent,
    NotificationsTemplateComponent,
    OverlayPanelModule,
    PositionDirective,
    RadioButtonModule,
    SearchBarComponent,
    SearchTemplateComponent,
    SBTemplateComponent,
    ShoppingBasketComponent,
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
  showNotifButtons = false;
  searchResult: string;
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
      description: 'app.faqText',
    },
    {
      title: 'app.faq',
      description: 'app.faqText',
    },
    {
      title: 'app.faq',
      description: 'app.faqText',
    },
  ];
  userMenuItems: MenuItem[] = [];
  shoppingBasketItems: ShoppingBasketItem[] = [];
  notifications: Notification[] = [];
  helpType: NavType = 'default';
  notificationsType: NavType = 'default';
  shoppingBasketType: NavType = 'default';
  searchType: NavType = 'default';
  private randomNotifications = [
    {
      id: Math.random().toString(36).substring(2),
      isRead: false,
      time: this.randomDate(new Date(2012, 0, 1), new Date()),
      title: 'Notification with RouterLink',
      description: 'app.notificationText',
      icon: 'far fa-sun',
      routerLink: '/header-navigation',
    },
    {
      id: Math.random().toString(36).substring(2),
      isRead: false,
      time: this.randomDate(new Date(2012, 0, 1), new Date()),
      title: 'Notification with url',
      description: 'app.notificationText',
      icon: 'far fa-bell',
      url: 'https://infrabel.be',
    },
    {
      id: Math.random().toString(36).substring(2),
      isRead: false,
      time: this.randomDate(new Date(2012, 0, 1), new Date()),
      title: 'Notification as actionButton',
      description: 'app.notificationText',
      icon: 'far fa-sun',
      isButton: true,
    },
  ];

  constructor(private translate: TranslateService) {}

  addNotification(isRead?: boolean) {
    this.notifications = [
      ...this.notifications,
      {
        ...this.randomNotifications[Math.floor(Math.random() * 3)],
        id: Math.random().toString(36).substring(2),
        isRead,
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

  toggleShoppingBasketItems() {
    this.shoppingBasketItems = this.shoppingBasketItems.length
      ? []
      : [
          ...this.shoppingBasketItems,
          <ShoppingBasketItem>{
            id: Math.random().toString(36).substring(2),
            title: 'Shopping basket item',
            description: 'This is some description',
            icon: 'far fa-train',
            numberOfItems: 1,
            maxNumberOfItems: 1,
          },
          <ShoppingBasketItem>{
            id: Math.random().toString(36).substring(2),
            title: 'Multipliable shopping basket item',
            description: 'You can add multiple items of this SB item.',
            icon: 'far fa-train',
            numberOfItems: 2,
            maxNumberOfItems: 10,
          },
        ];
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

  clickNotification(notification: Notification) {
    console.log(
      `Notification clicked: ${notification.id} - ${notification.title}`,
    );
  }
  randomDate(start: Date, end: Date) {
    return new Date(
      start.getTime() + Math.random() * (end.getTime() - start.getTime()),
    );
  }
  changeSBItems(sbItems: ShoppingBasketItem[]) {
    console.log('Shopping basket items changed');
  }

  addItemToBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item added`);
  }
  removeItemFromBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item removed`);
  }
  deleteItemFromBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item deleted`);
  }
}

