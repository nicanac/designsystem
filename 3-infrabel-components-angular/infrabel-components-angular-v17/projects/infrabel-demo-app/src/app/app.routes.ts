import { Routes } from '@angular/router';
import {
  ActionMenuComponent,
  AppnameLogoPageComponent,
  ButtonComponent,
  Checkbox3StateComponent,
  CheckboxComponent,
  DatePickerComponent,
  DemoThemeSwitchComponent,
  DropdownComponent,
  IconButtonComponent,
  InputLabeledComponent,
  InputSwitchComponent,
  InputTextComponent,
  LinkButtonComponent,
  PaginatorComponent,
  RadioButtonComponent,
  TextAreaComponent,
  TimePickerComponent,
  PaginatorComponent,
  TablePaginatorComponent
} from './demo-pages';
import { PopupDialogComponent } from './demo-pages/popup-dialog/popup-dialog.component';

export enum Status {
  work_in_progress = 0,
  waiting_for_validation = 1,
  ui_validated = 2,
}

export const visualsMediaRoutes: Routes = [
  {
    path: 'appname-logo',
    component: AppnameLogoPageComponent,
    title: 'Appname Logo',
    data: { status: Status.ui_validated },
  },
];

export const actionRoutes: Routes = [
  {
    path: '',
    component: ButtonComponent,
    title: 'Button',
    data: { status: Status.waiting_for_validation },
  },
  {
    path: 'icon-button',
    component: IconButtonComponent,
    title: 'Icon Button',
    data: { status: Status.waiting_for_validation },
  },
  {
    path: 'link-button',
    component: LinkButtonComponent,
    title: 'Link Button',
    data: { status: Status.waiting_for_validation },
  },
  {
    path: 'theme-switch',
    component: DemoThemeSwitchComponent,
    title: 'Theme switch',
    data: { status: Status.waiting_for_validation },
  },
  {
    path: 'action-menu',
    component: ActionMenuComponent,
    title: 'Action menu',
    data: { status: Status.work_in_progress },
  },
];

export const formRoutes: Routes = [
  {
    path: 'input-text',
    component: InputTextComponent,
    title: 'Input Text',
    data: { status: Status.waiting_for_validation },
  },
  {
    path: 'input-labeled',
    component: InputLabeledComponent,
    title: 'Input - Labeled',
    data: { status: Status.work_in_progress },
  },
  {
    path: 'text-area',
    component: TextAreaComponent,
    title: 'Text area',
    data: { status: Status.waiting_for_validation },
  },
  {
    path: 'input-switch',
    component: InputSwitchComponent,
    title: 'Input Switch',
    data: { status: Status.waiting_for_validation },
  },
  {
    path: 'checkbox',
    component: CheckboxComponent,
    title: 'Checkbox',
    data: { status: Status.waiting_for_validation },
  },
  {
    path: 'checkbox-3-state',
    component: Checkbox3StateComponent,
    title: 'Checkbox (3 states)',
    data: { status: Status.waiting_for_validation },
  },
  {
    path: 'radio-button',
    component: RadioButtonComponent,
    title: 'Radio button',
    data: { status: Status.waiting_for_validation },
  },
  {
    path: 'date-picker',
    component: DatePickerComponent,
    title: 'Date Picker',
    data: { status: Status.work_in_progress },
  },
  {
    path: 'time-picker',
    component: TimePickerComponent,
    title: 'Time picker',
    data: { status: Status.work_in_progress },
  },
  {
    path: 'dropdown',
    component: DropdownComponent,
    title: 'Dropdown',
    data: { status: Status.work_in_progress },
  },
  {
    path: 'paginator',
    component: PaginatorComponent,
    title: 'Paginator',
    data: { status: Status.work_in_progress },
  },
];

export const overlaysRoutes: Routes = [
  {
    path: 'popup-dialog',
    component: PopupDialogComponent,
    title: 'Popup dialog',
    data: { status: Status.work_in_progress },
  },
  { path: 'time-picker', component: TimePickerComponent, title: 'Time picker' , data : {status: Status.work_in_progress }},
  { path: 'dropdown', component: DropdownComponent, title: 'Dropdown', data : {status: Status.work_in_progress }},
  { path: 'paginator', component: PaginatorComponent, title: 'Paginator', data : {status: Status.work_in_progress }},
  { path: 'table-paginator', component: TablePaginatorComponent, title: 'Table Paginator', data : {status: Status.work_in_progress }}
];

export const routes: Routes = [
  ...visualsMediaRoutes,
  ...actionRoutes,
  ...formRoutes,
  ...overlaysRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

