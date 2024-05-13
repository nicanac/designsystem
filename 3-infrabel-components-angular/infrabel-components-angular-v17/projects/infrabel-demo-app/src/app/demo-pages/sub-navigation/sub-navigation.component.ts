import { ShoppingBasketComponent } from './../../../../../infrabel-components-angular/src/lib/shopping-basket/shopping-basket.component';
import { EnvDirective } from './../../../../../infrabel-components-angular/src/lib/env/env.directive';
import { Component } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { envMapper } from 'src/app/app.component';
import { ConfigService, Environment } from 'src/app/services/config.service';
import {
  AppnameLogoComponent,
  EnvironmentGroup,
  HelpComponent,
  LanguageSwitchComponent,
  MegaMenuComponent,
  MegaMenuMobileComponent,
  PushNotificationsComponent,
  ScrollDetectDirective,
  SearchBarComponent,
  SwipeDirective,
  ThemeSwitchComponent,
  UserMenuComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import {
  catalogItems,
  faqItems,
  randomNotifications,
  searchDataToFilter,
  shoppingBasketItems,
  subnavItems,
  user,
  userMenuItems,
} from '../../../../../infrabel-components-angular/src/lib/data-utils';
import { SidebarModule } from 'primeng/sidebar';

@Component({
  selector: 'sub-navigation',
  standalone: true,
  imports: [
    AppnameLogoComponent,
    EnvDirective,
    HelpComponent,
    LanguageSwitchComponent,
    MegaMenuComponent,
    MegaMenuMobileComponent,
    PushNotificationsComponent,
    ScrollDetectDirective,
    SearchBarComponent,
    SidebarModule,
    ShoppingBasketComponent,
    SwipeDirective,
    ThemeSwitchComponent,
    TranslateModule,
    UserMenuComponent,
  ],
  templateUrl: './sub-navigation.component.html',
  styleUrl: './sub-navigation.component.scss',
})
export class SubNavigationComponent {
  envGroup: EnvironmentGroup;
  envName: Environment;
  subnavItems = subnavItems;
  faqItems = faqItems;
  user = user;
  searchDataToFilter = searchDataToFilter;
  catalogItems = catalogItems;
  isMobileNavVisible = false;
  userMenuItems = userMenuItems(this.translate);
  shoppingBasketItems = shoppingBasketItems;
  notifications = [
    {
      ...randomNotifications[Math.floor(Math.random() * 3)],
      id: Math.random().toString(36).substring(2),
    },
    {
      ...randomNotifications[Math.floor(Math.random() * 3)],
      id: Math.random().toString(36).substring(2),
    },
    {
      ...randomNotifications[Math.floor(Math.random() * 3)],
      id: Math.random().toString(36).substring(2),
    },
  ];

  constructor(
    private config: ConfigService,
    private translate: TranslateService,
  ) {
    this.envName = this.config.envName;
    this.envGroup = envMapper[this.envName];
  }

  toggleMobile() {
    this.isMobileNavVisible = !this.isMobileNavVisible;
  }
}
