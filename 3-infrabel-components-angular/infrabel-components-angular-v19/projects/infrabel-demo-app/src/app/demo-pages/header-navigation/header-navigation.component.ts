import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MenuItem } from 'primeng/api';
import { Button } from 'primeng/button';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { ConfigService, Environment } from 'src/app/services/config.service';
import {
  CatalogComponent,
  EnvironmentGroup,
  Notification,
  ShoppingBasketItem,
  SearchBarComponent,
  ShoppingBasketComponent,
  PushNotificationsComponent,
  UserMenuComponent,
  FirstCapPipe,
  ThemeSwitchComponent,
  LanguageSwitchComponent,
  AppnameLogoComponent,
  EnvDirective,
  SwipeDirective,
  ScrollDetectDirective,
  BurgerComponent,
  LinkComponent,
  MegaMenuComponent,
  SearchNavComponent,
  MegaMenuMobileComponent,
  InfBadgeDirective,
  LabelTextDirective,
  InfMenuItem,
} from '../../../../../infrabel-components-angular/src/public-api';
import { NotificationsTemplateComponent } from './components/notifications-template/notifications-template.component';
import { SBTemplateComponent } from './components/sb-template/sb-template.component';
import { SearchTemplateComponent } from './components/search-template/search-template.component';
import { InputTextModule } from 'primeng/inputtext';
import { envMapper } from 'src/app/app.component';
import {
  catalogItems,
  randomNotifications,
  searchDataToFilter,
  userMenuItems,
  user,
  shoppingBasketItems,
  subnavItems,
} from '../../../../../infrabel-components-angular/src/lib/data-utils';
import { NgTemplateOutlet } from '@angular/common';
import { SidebarModule } from 'primeng/sidebar';
import { InputSwitchModule } from 'primeng/inputswitch';
import { BadgeModule } from 'primeng/badge';
import { TranslocoDirective, translate } from '@jsverse/transloco';

type NavType = 'default' | 'custom' | 'link';

@Component({
  selector: 'demo-header-navigation',
  standalone: true,
  templateUrl: './header-navigation.component.html',
  styleUrl: './header-navigation.component.scss',
  imports: [
    AppnameLogoComponent,
    Button,
    BadgeModule,
    BurgerComponent,
    CatalogComponent,
    DemoPageTitleComponent,
    EnvDirective,
    FirstCapPipe,
    FormsModule,
    InfBadgeDirective,
    InputTextModule,
    InputSwitchModule,
    LabelTextDirective,
    LinkComponent,
    LabelTextDirective,
    LanguageSwitchComponent,
    MegaMenuComponent,
    MegaMenuMobileComponent,
    NgTemplateOutlet,
    NotificationsTemplateComponent,
    PushNotificationsComponent,
    RadioButtonModule,
    ScrollDetectDirective,
    SearchBarComponent,
    SearchNavComponent,
    SearchTemplateComponent,
    SidebarModule,
    ShoppingBasketComponent,
    SwipeDirective,
    SBTemplateComponent,
    ThemeSwitchComponent,
    TranslocoDirective,
    UserMenuComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderNavigationComponent {
  @ViewChild('searchBarComponent') searchBarComponent: SearchBarComponent;
  @ViewChild('shoppingBasketComponent')
  shoppingBasketComponent: ShoppingBasketComponent;
  @ViewChild('notificationsComponent')
  notificationsComponent: PushNotificationsComponent;
  simpleNavItems: InfMenuItem[] = [
    {
      label: 'Get started',
      icon: 'far fa-home-blank',
      url: '/header-navigation',
    },
    {
      label: 'Foundations',
      icon: 'far fa-bank',
      url: 'https://infrabel.be',
    },
    {
      label: 'Components',
      icon: 'far fa-bullseye',
      url: 'https://infrabel.be',
    },
    {
      label: 'Library',
      icon: 'far fa-book-open',
      url: 'https://infrabel.be',
    },
  ];
  complexNavItems = subnavItems;
  envMapper = envMapper;
  envName = this.config.envName;
  envNameInput = this.envName;
  envGroup = envMapper[this.envName];
  environment = Environment;
  environmentGroup = EnvironmentGroup as Record<string, string>;
  environmentKeys = Object.keys(envMapper) as Environment[];
  isSearchDialogVisible = false;
  showNotifButtons = false;
  searchResult: string;
  searchDataToFilter = searchDataToFilter;
  user = user;
  catalogItems = catalogItems;
  randomNotifications = randomNotifications;
  userMenuItems: MenuItem[] = [];
  shoppingBasketItems: ShoppingBasketItem[] = [];
  notifications: Notification[] = [];
  notificationsType: NavType = 'default';
  shoppingBasketType: NavType = 'default';
  searchType: NavType = 'default';
  navigationType = 'default';
  showIcon = true;
  isMobileNavVisible = false;
  searchTerm = '';
  shoppingBasketItemsNumber = shoppingBasketItems.length.toString();
  notificationsNumber = this.notifications.length.toString();
  showSubNav = false;
  constructor(public config: ConfigService) {}

  addNotification() {
    this.notifications = [
      ...this.notifications,
      {
        ...this.randomNotifications[Math.floor(Math.random() * 3)],
        id: Math.random().toString(36).substring(2),
      },
    ];
  }

  toggleUserIcon() {
    this.showIcon = true;
  }

  toggleUserPicture() {
    this.showIcon = false;
    this.user = {
      ...this.user,
      picture: './assets/images/avatar-picture.png',
    };
  }

  toggleUserMenu() {
    this.userMenuItems = this.userMenuItems.length
      ? []
      : [...this.userMenuItems, ...userMenuItems(translate)];
  }

  toggleUserInitials(): void {
    this.showIcon = false;
    this.user = {
      ...this.user,
      picture: undefined,
    };
  }

  toggleShoppingBasketItems() {
    this.shoppingBasketItems = this.shoppingBasketItems.length
      ? []
      : [...this.shoppingBasketItems, ...shoppingBasketItems];
  }
  reset() {
    this.user.picture = undefined;
    this.userMenuItems = [];
    this.shoppingBasketItems = [];
    this.notifications = [];
    this.searchResult = undefined;
    this.searchType = 'default';
    this.notificationsType = 'default';
    this.shoppingBasketType = 'default';
    this.showNotifButtons = false;
    this.envName = this.config.envName;
    this.envNameInput = this.envName;
    this.envGroup = envMapper[this.envName];
    this.navigationType = 'default';
  }

  selectSearch(searchResult: any) {
    this.searchResult = searchResult.value;
  }

  clickNotification(notification: Notification) {
    console.log(
      `Notification clicked: ${notification.id} - ${notification.title}`,
    );
  }
  changeSBItems() {
    console.log('Shopping basket items changed');
  }
  showBasket() {
    console.log('Show Basket');
  }
  hideBasket() {
    console.log('Hide Basket');
  }
  addItemToBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item added`);
  }
  removeItemFromBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item removed`);
  }
  dropItemFromBasket(e: any) {
    console.log(`Shopping basket item ${e}: : 1 item deleted`);
  }

  clearNotifications() {
    this.notifications = [];
  }

  showNotifications() {
    console.log('show Notifications');
  }

  hideNotifications() {
    console.log('Hide Notifications');
  }

  setEnvGroup() {
    this.envNameInput = this.envName;
    this.envGroup = envMapper[this.envName];
  }
}

