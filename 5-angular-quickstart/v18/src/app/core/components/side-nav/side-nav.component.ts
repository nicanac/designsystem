import { Component, computed, inject, signal } from '@angular/core';
import {
  AppnameLogoComponent,
  BurgerComponent,
  EnvDirective,
  EnvironmentGroup,
  InfMenuItem,
  LanguageSwitchComponent,
  MegaMenuMobileComponent,
  ScrollDetectDirective,
  SideMenuComponent,
  SwipeDirective,
  ThemeSwitchComponent,
  User,
} from '@infrabel/infrabel-components-angular';
import { TranslocoDirective } from '@jsverse/transloco';
import { SidebarModule } from 'primeng/sidebar';
import { routes } from '../../../app.routes';
import { ConfigService, Environment } from '../../services';
import { RouterLink } from '@angular/router';
export const envMapper = {
  [Environment.DEV]: EnvironmentGroup.DEV,
  [Environment.INT]: EnvironmentGroup.DEV,
  [Environment.DEG]: EnvironmentGroup.DEV,
  [Environment.BLD]: EnvironmentGroup.DEV,
  [Environment.TST]: EnvironmentGroup.TST,
  [Environment.ACC]: EnvironmentGroup.QAT,
  [Environment.PRE]: EnvironmentGroup.PRE,
  [Environment.EVA]: EnvironmentGroup.PRE,
  [Environment.EDU]: EnvironmentGroup.PRE,
  [Environment.PRD]: EnvironmentGroup.NONE,
};
@Component({
  selector: 'side-nav',
  standalone: true,
  imports: [
    AppnameLogoComponent,
    EnvDirective,
    LanguageSwitchComponent,
    ThemeSwitchComponent,
    SideMenuComponent,
    SidebarModule,
    ScrollDetectDirective,
    MegaMenuMobileComponent,
    BurgerComponent,
    TranslocoDirective,
    RouterLink,
    SwipeDirective,
  ],
  templateUrl: './side-nav.component.html',
  styleUrl: './side-nav.component.scss',
})
export class SideNavComponent {
  title = 'IOB';
  acroTitle = 'IOB';
  shortTitle = 'IOB';
  isMobileNavVisible = false;
  items = signal<InfMenuItem[]>([]);
  user = signal<User>({ fullname: 'John Doe' });
  envName = computed(() => this.config.envName);
  envGroup = computed(() => envMapper[this.envName()]);
  private config = inject(ConfigService);

  constructor() {
    this.constructMenu();
  }

  private constructMenu() {
    this.items.set(this.mapRoutes());
  }

  private mapRoutes() {
    return routes.map((x) => ({
      label: <string>x.title,
      routerLink: x.path,
      icon: x.data?.['icon'],
    }));
  }
}

