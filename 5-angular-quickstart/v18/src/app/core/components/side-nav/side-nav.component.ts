import { Component, signal } from '@angular/core';
import {
  AppnameLogoComponent,
  BurgerComponent,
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

@Component({
  selector: 'side-nav',
  standalone: true,
  imports: [
    AppnameLogoComponent,
    LanguageSwitchComponent,
    ThemeSwitchComponent,
    SideMenuComponent,
    SidebarModule,
    ScrollDetectDirective,
    MegaMenuMobileComponent,
    BurgerComponent,
    TranslocoDirective,
    SwipeDirective,
  ],
  templateUrl: './side-nav.component.html',
  styleUrl: './side-nav.component.scss',
})
export class SideNavComponent {
  protected title = 'IOB';
  protected acroTitle = 'IOB';
  protected shortTitle = 'IOB';
  protected isMobileNavVisible = false;
  protected items = signal<InfMenuItem[]>([]);
  protected user = signal<User>({ fullname: 'John Doe' });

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

