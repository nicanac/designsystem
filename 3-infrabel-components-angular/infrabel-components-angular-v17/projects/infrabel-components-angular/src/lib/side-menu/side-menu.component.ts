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

/**
 * Represents a side menu component that extends BaseMenuComponent.
 *
 * @extends BaseMenuComponent
 * It inherits some elements from BaseMenuComponent:
 * - styleClass: input for The CSS class(es) to be applied to the navigation block.
 * - model: input which is an Array of menu items for the navigation block.
 * @remarks
 * This component is responsible for rendering a side menu on desktop with various features such as logo, navigation items, user menu, and notifications.
 */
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
  /**
   * Sets 'side-menu' class to the component.
   */
  @HostBinding('class.side-menu') sideMenuClass = true;
  /**
   * The title for the logo
   * @type {string}
   */
  logoTitle = input('');
  /**
   * The acronym for the logo
   * @type {string}
   */
  logoAcroTitle = input('');
  /**
   * The url for the logo
   * @type {string}
   */
  logoUrl = input('');
  /**
   * The URL for the notifications page.
   */
  notificationsUrl = input('');
  /**
   * User object for the user menu.
   */
  user = input(null);
  /**
   * User menu items for the user menu displayed in side menu component.
   */
  userMenuItems = input([]);
  /**
   * Determines whether the search navigation is shown or hidden.
   *
   * @defaultValue `false`
   * If true, no param is needed
   * @example
   * ```
   * <inf-side-menu showSearchNav />
   * ```
   */
  showSearchNav = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * Determines whether the language should be shown.
   *
   * @defaultValue `true`
   */
  showLang = input(true, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * Determines whether notifications should be shown.
   *
   * @defaultValue `false`
   * If true, no param is needed
   * @example
   * ```
   * <inf-side-menu showNotifications />
   * ```
   */
  showNotifications = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * Determines whether user icon should be shown.
   *
   * @defaultValue `false`
   * If true, no param is needed
   * @example
   * ```
   * <inf-side-menu showUserIcon />
   * ```
   */
  showUserIcon = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * An array of Notifications items.
   *
   * In order to be displayed, should be used with showNotifications
   */
  notifications = input<Notification[]>();
  /**
   * The number of unread items.
   */
  unreadNumber = '0';

  nav = viewChild<NavComponent>('nav');
  /**
   * Visibility of the side menu component (2 way binding)
   * @type {boolean}
   */
  visible = model(false);
  /**
   * Event emitter when Side menu is displayed
   * @type {Mousevent}
   */
  onShow = output<MouseEvent>();
  /**
   * Event emitter when Side menu is hidden
   * @type {Mousevent}
   */
  onHide = output<MouseEvent>();
  /**
   * Event emitter when notifications are clicked
   * @type {Mousevent}
   */
  onClickNotifications = output<MouseEvent>();

  /**
   * The search term used for filtering the side menu items.
   */
  searchTerm = signal('');
  /**
   * Allows automatic unsubscriptions when the component is destroyed.
   */
  protected destroy$ = InfUtils.destroy();

  /**
   * Constructs a new instance of the SideMenuComponent.
   *
   * @param el - The ElementRef used to access the component's DOM element.
   * @param renderer - The Renderer2 used to manipulate the component's DOM element.
   * Subscribes to menu state toggle and adds effects for isInputSearch and showNotifications.
   */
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
  /**
   * adds class '--collapsed' to the side menu if the side menu is open, removes it if it is collapsed.
   */
  @HostBinding('class.--collapsed') get isOpen() {
    return !this.visible();
  }

  /**
   * Adds class 'left-bar--transition' to the element of the side menu
   */
  ngOnInit(): void {
    this.el = this.el.nativeElement;

    // Add transition only after init to avoid ungraceful visual effect
    setTimeout(() => {
      this.renderer.addClass(this.el, 'left-bar--transition');
    }, 100);
  }

  /**
   * Handles the click event for the notification button.
   * Sets the unreadNumber to '0' and emits the onClickNotifications event.
   */
  clickNotification() {
    this.unreadNumber = '0';
    this.onClickNotifications.emit(null);
  }

  /**
   * Toggles the visibility of the menu and updates the menu state accordingly.
   * If an active item is set, it binds an outside click listener to the navigation element.
   */
  toggleMenu() {
    this.visible.set(!this.visible());
    this.menuState.unbindOutsideClickListener();
    if (this.activeItem())
      this.menuState.bindOutsideClickListener(this.nav().el);
  }
  /**
   * Handles the click event on a menu item.
   * Overrides the base class's clickItem method and performs additional logic.
   * @param e - The ToggleItemEvent object containing information about the clicked item.
   */
  override clickItem(e: ToggleItemEvent): void {
    super.clickItem(e);
    this.menuState.unbindOutsideClickListener();
    if (!this.visible()) this.menuState.bindOutsideClickListener(this.nav().el);
  }
  /**
   * Unsubscriptions
   */
  ngOnDestroy() {
    this.menuState.unbindOutsideClickListener();
    this.menuState.unbindResizeListener();
  }
}
