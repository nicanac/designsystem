import { MenuItemCommandEvent } from 'primeng/api';

export interface InfMenuItem {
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
  command?(event: MenuItemCommandEvent): void;
}
export interface ToggleItemEvent {
  event?: any;
  item?: InfMenuItem;
  subMenu?: HTMLElement;
}
export interface ShowMenuEvent {
  event?: any;
  item?: InfMenuItem;
  target?: HTMLElement;
}
export interface HideMenuEvent {
  event?: any;
  item?: InfMenuItem;
}
export interface KeydownEvent {
  event?: any;
  btn?: HTMLElement;
}
