import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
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
  HelpComponent,
  FirstCapPipe,
  ThemeSwitchComponent,
  LanguageSwitchComponent,
  AppnameLogoComponent,
  EnvDirective,
  SwipeDirective,
  ScrollDetectDirective,
} from '../../../../../infrabel-components-angular/src/public-api';
import { HelpTemplateComponent } from './components/help-template/help-template.component';
import { NotificationsTemplateComponent } from './components/notifications-template/notifications-template.component';
import { SBTemplateComponent } from './components/sb-template/sb-template.component';
import { SearchTemplateComponent } from './components/search-template/search-template.component';
import { InputTextModule } from 'primeng/inputtext';
import { envMapper } from 'src/app/app.component';
import {
  catalogItems,
  faqItems,
  randomNotifications,
  searchDataToFilter,
  userMenuItems,
  user,
  shoppingBasketItems,
} from '../../../../../infrabel-components-angular/src/lib/data-utils';
import { NgTemplateOutlet } from '@angular/common';
import { SidebarModule } from 'primeng/sidebar';
type NavType = 'default' | 'custom' | 'link';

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
    EnvDirective,
    FirstCapPipe,
    FormsModule,
    HelpComponent,
    HelpTemplateComponent,
    InputTextModule,
    LanguageSwitchComponent,
    NgTemplateOutlet,
    NotificationsTemplateComponent,
    PushNotificationsComponent,
    RadioButtonModule,
    ScrollDetectDirective,
    SearchBarComponent,
    SearchTemplateComponent,
    SidebarModule,
    ShoppingBasketComponent,
    SwipeDirective,
    SBTemplateComponent,
    ThemeSwitchComponent,
    TranslateModule,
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
  @ViewChild('helpComponent') helpComponent: HelpComponent;

  envMapper = envMapper;
  envName = this.config.envName;
  envNameInput = this.envName;
  envGroup = envMapper[this.envName];
  environment = Environment;
  environmentGroup = EnvironmentGroup as Record<string, string>;
  environmentKeys = Object.keys(envMapper) as Environment[];
  isHelpDialogVisible = false;
  isSearchDialogVisible = false;
  showNotifButtons = false;
  searchResult: string;
  searchDataToFilter = searchDataToFilter;
  user = user;
  faqItems = faqItems;
  catalogItems = catalogItems;
  randomNotifications = randomNotifications;
  userMenuItems: MenuItem[] = [];
  shoppingBasketItems: ShoppingBasketItem[] = [];
  notifications: Notification[] = [];
  helpType: NavType = 'default';
  notificationsType: NavType = 'default';
  shoppingBasketType: NavType = 'default';
  searchType: NavType = 'default';
  showIcon = true;
  isMobileNavVisible = false;

  constructor(
    public config: ConfigService,
    private translate: TranslateService,
  ) {}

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
      : [...this.userMenuItems, ...userMenuItems(this.translate)];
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
    this.isHelpDialogVisible = false;
    this.searchResult = undefined;
    this.searchType = 'default';
    this.helpType = 'default';
    this.notificationsType = 'default';
    this.shoppingBasketType = 'default';
    this.showNotifButtons = false;
    this.envName = this.config.envName;
    this.envNameInput = this.envName;
    this.envGroup = envMapper[this.envName];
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
  deleteItemFromBasket(e: any) {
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

  toggleMobile() {
    this.isMobileNavVisible = !this.isMobileNavVisible;
  }
}

