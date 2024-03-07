import {
  AppnameLogoPageComponent,
  ActionMenuComponent,
  ButtonComponent,
  Checkbox3StateComponent,
  CheckboxComponent,
  DatePickerComponent,
  IconButtonComponent,
  InputLabeledComponent,
  InputSwitchComponent,
  InputTextComponent,
  LinkButtonComponent,
  RadioButtonComponent,
  TextAreaComponent,
  TimePickerComponent,
  DemoLanguageSwitchComponent,
  PaginatorComponent,
} from './demo-pages';
import { ThemeSwitchComponent } from './demo-pages/theme-switch/theme-switch.component';
import { DropdownComponent } from './demo-pages/dropdown/dropdown.component';
import { Routes } from '@angular/router';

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
export const navigationRoutes: Routes = [
  {
    path: 'language-switch',
    component: DemoLanguageSwitchComponent,
    title: 'Language Switch',
    data: { statusClass: StatusClass.WAITING_FOR_VALIDATION },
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
    component: ThemeSwitchComponent,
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
  },
  {
    path: 'paginator',
    component: PaginatorComponent,
    title: 'Paginator',
    data: { statusClass: StatusClass.WORK_IN_PROGRESS },
  },
];

export const routes: Routes = [
  ...navigationRoutes,
  ...visualsMediaRoutes,
  ...actionRoutes,
  ...formRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

