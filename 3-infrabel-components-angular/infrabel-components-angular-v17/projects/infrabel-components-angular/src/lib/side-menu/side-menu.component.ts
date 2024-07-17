import {
  Component,
  ElementRef,
  HostBinding,
  OnDestroy,
  OnInit,
  Renderer2,
  ViewEncapsulation,
  effect,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Button } from 'primeng/button';
import { InfBadgeDirective } from '../badge/badge.directive';
import { LinkComponent } from '../link/link.component';
import {
  Notification,
  PushNotificationsComponent,
} from '../push-notifications/push-notifications.component';
import { AppnameLogoComponent } from '../appname-logo/appname-logo.component';
import { UserMenuComponent } from '../user-menu/user-menu.component';
import { ThemeSwitchComponent } from '../theme-switch/theme-switch.component';
import { LanguageSwitchComponent } from '../language-switch/language-switch.component';
import { LowerCasePipe, NgTemplateOutlet } from '@angular/common';
import { NavComponent } from '../nav/nav.component';
import { BaseMenuComponent } from '../menu-resources/base-menu.component';
import { MenuState } from '../menu-resources/menu-state';
import { EnvDirective } from '../env/env.directive';
import { SearchNavComponent } from '../search-nav/search-nav.component';
import { FilterNavPipe } from '../pipes/filter-nav.pipe';
import { ToggleItemEvent } from '../menu-resources/models';
import { filter } from 'rxjs';
import { InfUtils } from '../inf-utils';
import { DividerModule } from 'primeng/divider';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  selector: 'inf-side-menu',
  standalone: true,
  imports: [
    AppnameLogoComponent,
    InfBadgeDirective,
    Button,
    DividerModule,
    FilterNavPipe,
    LanguageSwitchComponent,
    LinkComponent,
    LowerCasePipe,
    NavComponent,
    NgTemplateOutlet,
    PushNotificationsComponent,
    SearchNavComponent,
    ThemeSwitchComponent,
    TranslocoDirective,
    UserMenuComponent,
  ],
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.scss',
  providers: [MenuState],
  hostDirectives: [
    {
      directive: EnvDirective,
      inputs: ['envGroup', 'envLabel'],
    },
  ],
  encapsulation: ViewEncapsulation.None,
})
export class SideMenuComponent
  extends BaseMenuComponent
  implements OnInit, OnDestroy
{
  @HostBinding('class.side-menu') sideMenuClass = true;
  
  logoTitle = input('');
  logoAcroTitle = input('');
  logoUrl = input('');
  
  nav = viewChild<NavComponent>('nav');
  visible = model(false);
  onShow = output<MouseEvent>();
  onHide = output<MouseEvent>();
  onClickNotifications = output<MouseEvent>();
  notificationsUrl = input('');
  user = input(null);
  userMenuItems = input([]);
  showNotifications = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  showUserIcon = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  unreadNumber = '0';
  notifications = input<Notification[]>();
  searchTerm = signal('');
  protected destroy$ = InfUtils.destroy();

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {
    super();
    this.menuState.toggle$
      .pipe(
        filter((x) => !!x),
        this.destroy$(),
      )
      .subscribe((event: any) => {
        this.menuState.unbindOutsideClickListener();
        this.toggleMenuItem({
          event,
          item: event.type === 'resize' && this.activeItem(),
        });
      });
    effect(() => {
      const searchTerm = this.searchTerm();
      // effect needed because isInputSearch can be modified by a click
      this.isInputSearch = typeof searchTerm === 'string';
    });
    effect(() => {
      // second effect: should depend only of this.notifications()
      const showNotifications = this.showNotifications();
      if (!showNotifications || this.notificationsUrl()) return;
      console.warn(
        'Please add parameter notificationsUrl to SideNavigationComponent',
      );
    });
  }
  @HostBinding('class.--collapsed') get isOpen() {
    return !this.visible();
  }

  ngOnInit(): void {
    this.el = this.el.nativeElement;

    // Add transition only after init to avoid ungraceful visual effect
    setTimeout(() => {
      this.renderer.addClass(this.el, 'left-bar--transition');
    }, 100);
  }

  clickNotification() {
    this.unreadNumber = '0';
    this.onClickNotifications.emit(null);
  }

  toggleMenu() {
    this.visible.set(!this.visible());
    this.menuState.unbindOutsideClickListener();
    if (this.activeItem())
      this.menuState.bindOutsideClickListener(this.nav().el);
  }
  override clickItem(e: ToggleItemEvent): void {
    super.clickItem(e);
    this.menuState.unbindOutsideClickListener();
    if (!this.visible()) this.menuState.bindOutsideClickListener(this.nav().el);
  }
  ngOnDestroy() {
    this.menuState.unbindOutsideClickListener();
    this.menuState.unbindResizeListener();
  }
}
