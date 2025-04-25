import { LanguageSwitchComponent } from './../../../../../infrabel-components-angular/src/lib/language-switch/language-switch.component';
import {
  EnvDirective,
  EnvironmentGroup,
} from './../../../../../infrabel-components-angular/src/lib/env/env.directive';
import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, Renderer2 } from '@angular/core';
import { InputSwitchModule } from 'primeng/inputswitch';
import {
  LabelTextDirective,
  SearchNavComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import {
  randomNotifications,
  user,
  userMenuItems,
} from '../../../../../infrabel-components-angular/src/lib/data-utils';
import {
  AppnameLogoComponent,
  BurgerComponent,
  FirstCapPipe,
  InfBadgeDirective,
  InfMenuItem,
  MegaMenuMobileComponent,
  ScrollDetectDirective,
  SideMenuComponent,
  SwipeDirective,
  ThemeSwitchComponent,
  UserMenuComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { envMapper } from 'src/app/app.component';
import { ConfigService, Environment } from 'src/app/services/config.service';
import { BadgeModule } from 'primeng/badge';
import { SidebarModule } from 'primeng/sidebar';
import { RadioButtonModule } from 'primeng/radiobutton';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-side-navigation',
  standalone: true,
  imports: [
    AppnameLogoComponent,
    BadgeModule,
    BurgerComponent,
    DemoPageTitleComponent,
    EnvDirective,
    FirstCapPipe,
    FormsModule,
    InfBadgeDirective,
    InputSwitchModule,
    InputTextModule,
    LabelTextDirective,
    LanguageSwitchComponent,
    MegaMenuMobileComponent,
    RadioButtonModule,
    ScrollDetectDirective,
    SearchNavComponent,
    SidebarModule,
    SideMenuComponent,
    SwipeDirective,
    ThemeSwitchComponent,
    TranslocoDirective,
    UserMenuComponent,
    DemoPageSourceComponent
  ],
  templateUrl: './demo-side-navigation.component.html',
  styleUrl: './demo-side-navigation.component.scss',
})
export class DemoSideNavigationComponent implements OnInit {
  envMapper = envMapper;
  envName = this.config.envName;
  envNameInput = this.envName;
  envGroup = envMapper[this.envName];
  environment = Environment;
  environmentGroup = EnvironmentGroup as Record<string, string>;
  environmentKeys = Object.keys(envMapper) as Environment[];
  showSideMenu = true;
  showDemoSideMenu = true;
  notifications = randomNotifications;
  notificationsNumber = this.notifications.length.toString();
  isMobileNavVisible = false;
  user = user;
  searchTerm = '';
  userMenuItems = userMenuItems(translate);
  menuItems: InfMenuItem[] = [
    {
      label: 'app.entry1',
      icon: 'far fa-home-blank',
      url: '/side-navigation',
    },
    {
      label: 'Entry 2',
      icon: 'far fa-tag',
      items: [
        { label: 'Sub entry 1', url: '/side-navigation' },
        { label: 'Sub entry 2', url: '/' },
        {
          label: 'Sub entry 3',
          command: () => {
            console.log('command');
          },
        },
      ],
    },
    {
      label: 'Entry 3',
      icon: 'far fa-person-walking-luggage',
      url: '/',
    },
    {
      label: 'Section title',
    },
    {
      label: 'Entry 4',
      icon: 'far fa-gauge',
      url: '/',
    },
    {
      label: 'Entry 5',
      icon: 'far fa-boxes-packing',
      url: '/',
    },
  ];
  private demoNav: HTMLElement;
  private sideMenu: HTMLElement;

  constructor(
    @Inject(DOCUMENT) private doc: Document,
    private renderer: Renderer2,
    private config: ConfigService,
  ) {
    this.envName = this.config.envName;
    this.envNameInput = this.envName;
    this.envGroup = envMapper[this.envName];
  }
  ngOnInit(): void {
    this.demoNav = this.doc.querySelector('demo-menu');
    this.sideMenu = this.doc.querySelector('inf-side-menu');
  }

  setEnvGroup() {
    this.envNameInput = this.envName;
    this.envGroup = envMapper[this.envName];
  }
  sideMenuVisibleChange(e: any) {
    console.log(e, 'You can save the side menu state in SettingsModule here');
  }
}
