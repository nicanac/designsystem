# Top navigation

The top navigation is not an Angular component, but is componed of a `<header>` element with custom components.
It should be coupled with a sidebar containing a mobile menu.
You also can add a sub navigation in the `<header>` tag using the `inf-mega-menu` component.

@example

```
<header
    class="header-navigation"
    #header
    infEnv
    [envGroup]="envGroup"
    [envLabel]="envNameInput"
  >
    <div class="header-navigation-wrapper">
      <div class="header-navigation-bar">
        <div class="header-logo env-logo">
          <a href="">
            <inf-appname-logo
              title="Design System V3"
              shortTitle="DS.V3"
            ></inf-appname-logo>
          </a>
        </div>
        <!-- Catalog -->
        <inf-catalog
          #catalog
          [appendTo]="header"
          [btnLabel]="t('app.itBackOffice')"
          [btnSmallLabel]="t('app.catalog')"
          [model]="catalogItems"
          class="max-desktop:hidden"
        />
        <span class="header-navigation-spacer"></span>

        <!-- Search -->
        <inf-search-bar
          #searchBarComponent
          [type]="searchType"
          url="https://infrabel.be"
          [dataToFilter]="searchDataToFilter"
          (onSelect)="selectSearch($event)"
          (onClickToggleBtn)="
            searchType === 'custom' && customTemplate.overlay.toggle($event)
          "
          class="max-tablet:hidden flex gap-s"
        >
          <search-template
            #customTemplate
            #searchCustomTemplate
            [appendTo]="header"
            [searchComponent]="searchBarComponent"
          ></search-template>
        </inf-search-bar>

        <!-- Shopping basket -->
        <inf-shopping-basket
          #shoppingBasketComponent
          url="https://infrabel.be"
          [appendTo]="header"
          [type]="shoppingBasketType"
          [(items)]="shoppingBasketItems"
          (itemsChange)="changeSBItems()"
          (onAddItem)="addItemToBasket($event)"
          (onDropItem)="dropItemFromBasket($event)"
          (onRemoveItem)="removeItemFromBasket($event)"
          (onShow)="showBasket()"
          (onHide)="hideBasket()"
          class="max-tablet:hidden"
        >
          <sb-template
            #customTemplate
            #sbCustomTemplate
            [items]="shoppingBasketItems"
            [sb]="shoppingBasketComponent"
          />
        </inf-shopping-basket>

        <!-- Notifications -->
        <inf-push-notifications
          #notificationsComponent
          [type]="notificationsType"
          [appendTo]="header"
          [notifications]="notifications"
          url="https://infrabel.be"
          (onClickNotification)="clickNotification($event)"
          (onClear)="clearNotifications()"
          (onShow)="showNotifications()"
          (onHide)="hideNotifications()"
          class="max-tablet:hidden"
        >
          <notifications-template
            #customTemplate
            #notificationsCustomTemplate
            [notificationsComponent]="notificationsComponent"
            [notifications]="notifications"
          />
        </inf-push-notifications>

        <!-- User menu -->
        <inf-user-menu
          [user]="user"
          [appendTo]="header"
          [showIcon]="showIcon"
          [model]="userMenuItems"
        />

        <!-- Help -->
        <inf-link
          displayAsButton
          [outlined]="true"
          linkLabel="Need help?"
          icon="fa fa-message-question"
          iconPos="right"
          url="/"
          class="max-large:hidden"
        />

        <!-- Separator -->
        <span class="header-navigation-separator max-phone:hidden"></span>
        <!-- Language switch -->
        <inf-language-switch
          context="header"
          class="max-phone:hidden text-small"
        />

        <!-- Theme switch -->
        <inf-theme-switch class="max-desktop:hidden" />

        <!-- Burger icon -->
        <inf-burger
          #burger
          [(isMobileNavVisible)]="isMobileNavVisible"
        />
      </div>
    </div>
  </header>
  <!-- mobile -->

  <p-sidebar
    #sidebar
    [infScrollDetect]="sidebar"
    [(visible)]="isMobileNavVisible"
    infSwipe
    styleClass="mobile-navigation"
  >
    <ng-template pTemplate="header">
      <inf-search-nav [(term)]="searchTerm"></inf-search-nav>
    </ng-template>
    <inf-mega-menu-mobile
      showSearchNav
      [trigger]="burger"
      [model]="navigationType === 'simple' ? simpleNavItems : complexNavItems"
      [(visible)]="isMobileNavVisible"
      [searchTerm]="searchTerm"
      class="p-sidebar-content-main mega-menu-mobile"
    />
    <div class="p-sidebar-content-footer">
      <ul class="mega-menu-mobile__list mega-menu-mobile__list--footer">
        <li>
          <a
            routerLink="/header-navigation"
            class="mega-menu-mobile__link p-button"
          >
            <i class="fa fa-search"></i>
            {{ t('infrabel.search') }}
          </a>
        </li>
        <li>
          <a
            routerLink="/header-navigation"
            class="mega-menu-mobile__link p-button"
          >
            <i class="fa fa-shopping-cart"></i>
            {{ t('infrabel.shoppingBasket') }}
            <p-badge
              infBadge
              class="ml-auto"
              [value]="shoppingBasketItemsNumber"
            ></p-badge>
          </a>
        </li>
        <li>
          <a
            routerLink="/header-navigation"
            class="mega-menu-mobile__link p-button"
          >
            <i class="fa fa-bell"></i>
            {{ t('infrabel.notifications') }}

            <p-badge
              infBadge
              class="ml-auto"
              [value]="notificationsNumber"
            ></p-badge>
          </a>
        </li>
      </ul>
      <div
        class="flex-align-center justify-content-between py-s mb-m"
        style="height: var(--menu-item-height)"
      >
        <span class="text-small">Color Theme</span>
        <inf-theme-switch />
      </div>

      <inf-language-switch class="phone:hidden" />
    </div>
  </p-sidebar>
```
