import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import {
  BurgerComponent,
  MegaMenuComponent,
  MegaMenuMobileComponent,
  ScrollDetectDirective,
  SwipeDirective,
} from '../../../../../infrabel-components-angular/src/public-api';
import { SidebarModule } from 'primeng/sidebar';
import * as lib from '../../../../../infrabel-components-angular/src/public-api';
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
  selector: 'app-layout-centered-page',
  standalone: true,
  imports: [
    BurgerComponent,
    NgTemplateOutlet,
    MegaMenuComponent,
    MegaMenuMobileComponent,
    ScrollDetectDirective,
    SidebarModule,
    SwipeDirective,
    lib.LanguageSwitchComponent,
    lib.ThemeSwitchComponent,
    lib.AppnameLogoComponent,
    DemoPageSourceComponent
  ],
  templateUrl: './app-layout-centered-page.component.html',
  styleUrl: './app-layout-centered-page.component.scss'
})
export class AppLayoutCenteredPageComponent {
  title = 'Infrabel Library demo app';
  isMobileNavVisible = false;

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
  constructor() {
  }
}

