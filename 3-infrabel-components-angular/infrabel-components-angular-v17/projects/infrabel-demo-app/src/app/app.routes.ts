import { Routes } from '@angular/router';
import {
  ActionMenuComponent,
  AppnameLogoPageComponent,
  ButtonComponent,
  Checkbox3StateComponent,
  CheckboxComponent,
  DatePickerComponent,
  DemoThemeSwitchComponent,
  DemoLanguageSwitchComponent,
  DropdownComponent,
  IconButtonComponent,
  InputLabeledComponent,
  InputSwitchComponent,
  InputTextComponent,
  LinkButtonComponent,
  PaginatorComponent,
  PopupDialogComponent,
  RadioButtonComponent,
  TagPageComponent,
  TextAreaComponent,
  TimePickerComponent,
  TablePaginatorComponent
} from './demo-pages';
import { BreadCrumbsComponent } from './demo-pages/bread-crumbs/bread-crumbs.component';

export enum StatusClass {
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
    path: 'action-menu',
    component: ActionMenuComponent,
    title: 'Action menu',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
];

export const formRoutes: Routes = [
  {
    path: 'input-text',
    component: InputTextComponent,
    title: 'Input Text',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'input-labeled',
    component: InputLabeledComponent,
    title: 'Input - Labeled',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'text-area',
    component: TextAreaComponent,
    title: 'Text area',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'input-switch',
    component: InputSwitchComponent,
    title: 'Input Switch',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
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
  }
];



export const navigationRoutes: Routes = [
  {
    path: 'language-switch',
    component: DemoLanguageSwitchComponent,
    title: 'Language Switch',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  {
    path: 'paginator',
    component: PaginatorComponent,
    title: 'Paginator',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  {
    path: 'table-paginator',
    component: TablePaginatorComponent,
    title: 'Table Paginator',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
  { path: 'bread-crumbs', component: BreadCrumbsComponent, title: 'Bread crumbs',data: { statusClass: StatusClass.WORK_IN_PROGRESS } },
];
export const listTablesRoutes: Routes = [

];
export const contentBlocksRoutes: Routes = [

];
export const overlaysRoutes: Routes = [
  {
    path: 'popup-dialog',
    component: PopupDialogComponent,
    title: 'Popup dialog',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
];

export const indicatorsRoutes: Routes = [
  {
    path: 'tag',
    component: TagPageComponent,
    title: 'Tag/Chip',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
  },
  { path: 'time-picker', component: TimePickerComponent, title: 'Time picker' },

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

