import { Routes } from '@angular/router';
import {
  ActionMenuComponent,
  AppnameLogoPageComponent,
  ButtonComponent,
  CardComponent,
  Checkbox3StateComponent,
  CheckboxComponent,
  DatePickerComponent,
  DemoLanguageSwitchComponent,
  DemoThemeSwitchComponent,
  DropdownComponent,
  EmptyPageComponent,
  IconButtonComponent,
  InputLabeledComponent,
  InputSwitchComponent,
  InputTextComponent,
  LinkButtonComponent,
  PaginatorComponent,
  PopupDialogComponent,
  RadioButtonComponent,
  TablePaginatorComponent,
  TagPageComponent,
  TextAreaComponent,
  TimePickerComponent,
} from './demo-pages';
import { SheetDialogComponent } from './demo-pages/sheet-dialog/sheet-dialog.component';

export enum StatusClass {
  NOT_STARTED = '--subdued',
  WORK_IN_PROGRESS = '',
  WAITING_FOR_VALIDATION = '--warning',
  UI_VALIDATED = '--success',
}

export const visualsMediaRoutes: Routes = [
  {
    path: 'appname-logo',
    component: AppnameLogoPageComponent,
    title: 'Appname Logo',
    data: { statusClass: StatusClass.UI_VALIDATED },
  },
  {
    path: 'logo',
    component: EmptyPageComponent,
    title: 'Logo',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'icons',
    component: EmptyPageComponent,
    title: 'Icons',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'illustrative-icons',
    component: EmptyPageComponent,
    title: 'Illustrative Icons',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
];

export const actionRoutes: Routes = [
  {
    path: '',
    component: ButtonComponent,
    title: 'Button',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'icon-button',
    component: IconButtonComponent,
    title: 'Icon Button',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'link-button',
    component: LinkButtonComponent,
    title: 'Link Button',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'theme-switch',
    component: DemoThemeSwitchComponent,
    title: 'Theme switch',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'action-button',
    component: EmptyPageComponent,
    title: 'Action Button',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'action-menu',
    component: ActionMenuComponent,
    title: 'Action menu',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
];

export const formRoutes: Routes = [
  {
    path: 'input-field',
    component: InputLabeledComponent,
    title: 'Input Field',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'input-text',
    component: InputTextComponent,
    title: 'Input Text',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'text-area',
    component: TextAreaComponent,
    title: 'Text area',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'time-picker',
    component: TimePickerComponent,
    title: 'Time picker',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'dropdown',
    component: DropdownComponent,
    title: 'Dropdown',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'checkbox',
    component: CheckboxComponent,
    title: 'Checkbox',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'checkbox-3-state',
    component: Checkbox3StateComponent,
    title: 'Checkbox (3 states)',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'radio-button',
    component: RadioButtonComponent,
    title: 'Radio button',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'date-picker',
    component: DatePickerComponent,
    title: 'Date Picker',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'input-switch',
    component: InputSwitchComponent,
    title: 'Switch',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'input-counter',
    component: EmptyPageComponent,
    title: 'Counter',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'input-search',
    component: EmptyPageComponent,
    title: 'Search',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'input-slider',
    component: EmptyPageComponent,
    title: 'Slider',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'input-files',
    component: EmptyPageComponent,
    title: 'Upload',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
];

export const navigationRoutes: Routes = [
  {
    path: 'breadcrumb',
    component: EmptyPageComponent,
    title: 'Breadcrumb',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'language-switch',
    component: DemoLanguageSwitchComponent,
    title: 'Language Switch',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'pagination',
    component: PaginatorComponent,
    title: 'Pagination',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'table-pagination',
    component: TablePaginatorComponent,
    title: 'Table Pagination',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'header-navigation',
    component: EmptyPageComponent,
    title: 'Header navigation',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'footer-navigation',
    component: EmptyPageComponent,
    title: 'Footer navigation',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'stepper',
    component: EmptyPageComponent,
    title: 'Stepper',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'tabs',
    component: EmptyPageComponent,
    title: 'Tabs',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
];

export const listTablesRoutes: Routes = [
  {
    path: 'list',
    component: EmptyPageComponent,
    title: 'List',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'table',
    component: EmptyPageComponent,
    title: 'Table',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'filters',
    component: EmptyPageComponent,
    title: 'Filters',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'table-sorting',
    component: EmptyPageComponent,
    title: 'Table Sorting',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'bulk-actions',
    component: EmptyPageComponent,
    title: 'Bulk Actions',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'drag-drop-table',
    component: EmptyPageComponent,
    title: 'Drag & Drop Table',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
];

export const contentBlocksRoutes: Routes = [
  {
    path: 'tile',
    component: EmptyPageComponent,
    title: 'Tile',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'card',
    component: CardComponent,
    title: 'Card',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'accordion',
    component: EmptyPageComponent,
    title: 'Accordion',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'accordionfaq',
    component: EmptyPageComponent,
    title: 'Accordion FAQ',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'carrousel',
    component: EmptyPageComponent,
    title: 'Carrousel',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'content-layout',
    component: EmptyPageComponent,
    title: 'Content Layout',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
];

export const overlaysRoutes: Routes = [
  {
    path: 'notification',
    component: EmptyPageComponent,
    title: 'Notification',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'basket',
    component: EmptyPageComponent,
    title: 'Basket',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'popup-dialog',
    component: PopupDialogComponent,
    title: 'Popup dialog',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'sheet-dialog',
    component: SheetDialogComponent,
    title: 'Sheet dialog',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'toaster',
    component: EmptyPageComponent,
    title: 'Toaster',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
];

export const indicatorsRoutes: Routes = [
  {
    path: 'badge',
    component: EmptyPageComponent,
    title: 'Badge',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'tag',
    component: TagPageComponent,
    title: 'Tag/Chip',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'skeleton-loading',
    component: TagPageComponent,
    title: 'Skeleton Loading',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'progress-bar',
    component: TagPageComponent,
    title: 'Progress Bar',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'loader',
    component: TagPageComponent,
    title: 'Loader',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
  {
    path: 'scrollbar',
    component: TagPageComponent,
    title: 'Scrollbar',
    data: { statusClass: StatusClass.NOT_STARTED },
  },
];

export const routes: Routes = [
  ...navigationRoutes,
  ...visualsMediaRoutes,
  ...actionRoutes,
  ...formRoutes,
  ...navigationRoutes,
  ...listTablesRoutes,
  ...contentBlocksRoutes,
  ...overlaysRoutes,
  ...indicatorsRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

