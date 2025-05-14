import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import {
  AppnameLogoComponent,
  BurgerComponent,
  MegaMenuMobileComponent,
  ScrollDetectDirective,
  SideMenuComponent,
  SwipeDirective,
  ThemeSwitchComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import {
  userMenuItems,
} from '../../../../../infrabel-components-angular/src/lib/data-utils';

import { SidebarModule } from 'primeng/sidebar';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';
interface FooterLink {
  link?: string;
  label: string;
}

interface InfMenuItem {
  label?: string;
  id?: string;
  parent?: InfMenuItem;
  index?: number;
  url?: string;
  routerLink?: string;
  icon?: string;
  items?: InfMenuItem[];
  isShowAll?: boolean;
  level?: number;
  expanded?: boolean;
  disabled?: boolean;
  visible?: boolean;
  separator?: boolean;
  inputSwitch?: boolean;
  summaryIcon?: string;
  summaryText?: string;
  summaryBtnText?: string;
  summaryBtnUrl?: string;
}


@Component({
  selector: 'app-layout-sidebar-page',
  standalone: true,
  imports: [
    AppnameLogoComponent,
    BurgerComponent,
    MegaMenuMobileComponent,
    NgTemplateOutlet,
    ScrollDetectDirective,
    SidebarModule,
    SideMenuComponent,
    SwipeDirective,
    ThemeSwitchComponent,
    TranslocoDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './app-layout-sidebar-page.component.html',
  styleUrl: './app-layout-sidebar-page.component.scss'
})
export class AppLayoutSidebarPageComponent {
  title = 'Infrabel Library demo app';
  isMobileNavVisible = false;
  showSideMenu = true;
  userMenuItems = userMenuItems(translate);

  legals: FooterLink[] = [
    { label: 'Accessibility', link: 'https://infrabel.be' },
    { label: 'Legal Notice', link: 'https://infrabel.be' },
    { label: 'Privacy', link: 'https://infrabel.be' },
    { label: 'Cookies', link: 'https://infrabel.be' },
    { label: 'Help', link: 'https://infrabel.be' },
  ];

  generals: FooterLink[] = [
    { label: '© Infrabel 2024' },
    { label: 'Service catalog', link: 'https://infrabel.be' },
    { label: '20230525.1' },
  ];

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
          label: 'Sub entry 3', url: '/'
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
  constructor() {
  }

  sideMenuVisibleChange(e: any) {
    console.log(e, 'You can save the side menu state in SettingsModule here');
  }
}
