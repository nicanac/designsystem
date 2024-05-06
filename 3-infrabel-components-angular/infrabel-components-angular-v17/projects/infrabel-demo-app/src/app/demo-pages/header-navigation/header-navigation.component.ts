import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { ConfigService, Environment } from 'src/app/services/config.service';
import {
  AppnameLogoComponent,
  CatalogComponent,
  EnvDirective,
  EnvironmentGroup,
  FaqItem,
  FirstCapPipe,
  HelpComponent,
  LanguageSwitchComponent,
  Notification,
  PushNotificationsComponent,
  SearchBarComponent,
  ShoppingBasketComponent,
  ShoppingBasketItem,
  SwipeDirective,
  ThemeSwitchComponent,
  User,
  UserMenuComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { HelpTemplateComponent } from './components/help-template/help-template.component';
import { NotificationsTemplateComponent } from './components/notifications-template/notifications-template.component';
import { SBTemplateComponent } from './components/sb-template/sb-template.component';
import { SearchTemplateComponent } from './components/search-template/search-template.component';
import { InputTextModule } from 'primeng/inputtext';
import { envMapper } from 'src/app/app.component';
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
    FirstCapPipe,
    FormsModule,
    EnvDirective,
    HelpComponent,
    HelpTemplateComponent,
    InputTextModule,
    LanguageSwitchComponent,
    NotificationsTemplateComponent,
    RadioButtonModule,
    SearchBarComponent,
    SearchTemplateComponent,
    SBTemplateComponent,
    ShoppingBasketComponent,
    SidebarModule,
    SwipeDirective,
    PushNotificationsComponent,
    ThemeSwitchComponent,
    TranslateModule,
    UserMenuComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderNavigationComponent {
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
  showIcon = true;
  isMobileNavVisible = false;

  private randomNotifications = [
    {
      id: Math.random().toString(36).substring(2),
      time: this.randomDate(new Date(2012, 0, 1), new Date()),
      title: 'Notification with RouterLink',
      description: 'app.notificationText',
      icon: 'far fa-sun',
      url: '/header-navigation',
    },
    {
      id: Math.random().toString(36).substring(2),
      time: this.randomDate(new Date(2012, 0, 1), new Date()),
      title: 'Notification with url',
      description: 'app.notificationText',
      icon: 'far fa-bell',
      url: 'https://infrabel.be',
    },
    {
      id: Math.random().toString(36).substring(2),
      time: this.randomDate(new Date(2012, 0, 1), new Date()),
      title: 'Notification as actionButton',
      description: 'app.notificationText',
      icon: 'far fa-sun',
    },
  ];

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
      : [
          ...this.userMenuItems,
          {
            label: this.translate.instant('app.preferences'),
            url: 'https://infrabel.be',
            icon: 'far fa-cog',
          },
          { separator: true },
          {
            label: this.translate.instant('app.logout'),
            url: 'https://infrabel.be',
            icon: 'fa fa-sign-out',
          },
        ];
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
  private randomDate(start: Date, end: Date) {
    return new Date(
      start.getTime() + Math.random() * (end.getTime() - start.getTime()),
    );
  }
}

