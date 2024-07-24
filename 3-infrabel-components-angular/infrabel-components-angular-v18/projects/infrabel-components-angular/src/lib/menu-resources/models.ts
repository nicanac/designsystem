import { MenuItemCommandEvent } from 'primeng/api';

/**
 * Represents a menu item in the application.
 */
export interface InfMenuItem {
  /** label of the menu item (optional) */
  label?: string;
  /** id of the menu item (optional) */
  id?: string;

  /** parent of the menu item (optional) - processed by the component */
  parent?: InfMenuItem;
  index?: number;
  /** url of the menu item (optional) */
  url?: string;

  /** Routerlink of the menu item (optional) */
  routerLink?: string;
  /** Icon of the menu item (optional) */
  icon?: string;

  /** Sub-items of the menu item (optional) */
  items?: InfMenuItem[];
  /** if item is a link of type "Show all" such as in Mega menu */
  isShowAll?: boolean;
  level?: number;
  /** if item is expanded */
  expanded?: boolean;
  /** if item is disabled */
  disabled?: boolean;
  /** if item is visible */
  visible?: boolean;
  /** if item is a separator (optional) */
  separator?: boolean;
  /** if item is an input switch (optional) --> add an itemTemplate (check action menu) */
  inputSwitch?: boolean;
  /** if item is a button, command to be executed (optional) */
  command?(event: MenuItemCommandEvent): void;
}

/** @ignore @internal */
export interface ToggleItemEvent {
  event?: any;
  item?: InfMenuItem;
  subMenu?: HTMLElement;
}
/** @ignore @internal */
export interface ShowMenuEvent {
  event?: any;
  item?: InfMenuItem;
  target?: HTMLElement;
}

/** @ignore @internal */
export interface HideMenuEvent {
  event?: any;
  item?: InfMenuItem;
}

/** @ignore @internal */
export interface KeydownEvent {
  event?: any;
  btn?: HTMLElement;
}
