import { Routes } from '@angular/router';
import {
  AppnameLogoPageComponent,
  ButtonComponent,
  Checkbox3StateComponent,
  CheckboxComponent,
  DatePickerComponent,
  IconButtonComponent,
  InputLabeledComponent,
  InputSwitchComponent,
  InputTextComponent,
  LinkButtonComponent,
  PaginatorComponent,
  RadioButtonComponent,
  TextAreaComponent,
  TimePickerComponent,
} from './demo-pages';
import { DropdownComponent } from './demo-pages/dropdown/dropdown.component';
import { PopupDialogComponent } from './demo-pages/popup-dialog/popup-dialog.component';
import { ThemeSwitchComponent } from './demo-pages/theme-switch/theme-switch.component';

export const visualsMediaRoutes: Routes = [
  {
    path: 'appname-logo',
    component: AppnameLogoPageComponent,
    title: 'Appname Logo',
  },
];

export const actionRoutes: Routes = [
  { path: '', component: ButtonComponent, title: 'Button' },
  { path: 'icon-button', component: IconButtonComponent, title: 'Icon Button' },
  { path: 'link-button', component: LinkButtonComponent, title: 'Link Button' },
  {
    path: 'theme-switch',
    component: ThemeSwitchComponent,
    title: 'Theme switch',
  },
];

export const formRoutes: Routes = [
  { path: 'input-text', component: InputTextComponent, title: 'Input Text' },
  {
    path: 'input-labeled',
    component: InputLabeledComponent,
    title: 'Input - Labeled',
  },
  { path: 'text-area', component: TextAreaComponent, title: 'Text area' },
  {
    path: 'input-switch',
    component: InputSwitchComponent,
    title: 'Input Switch',
  },
  { path: 'checkbox', component: CheckboxComponent, title: 'Checkbox' },
  {
    path: 'checkbox-3-state',
    component: Checkbox3StateComponent,
    title: 'Checkbox (3 states)',
  },
  {
    path: 'radio-button',
    component: RadioButtonComponent,
    title: 'Radio button',
  },
  {
    path: 'date-picker',
    component: DatePickerComponent,
    title: 'Date Picker',
  },
  { path: 'time-picker', component: TimePickerComponent, title: 'Time picker' },
  { path: 'dropdown', component: DropdownComponent, title: 'Dropdown' },
  { path: 'paginator', component: PaginatorComponent, title: 'Paginator' },
];

export const overlaysRoutes: Routes = [
  {
    path: 'popup-dialog',
    component: PopupDialogComponent,
    title: 'Popup dialog',
  },
];

export const routes: Routes = [
  ...visualsMediaRoutes,
  ...actionRoutes,
  ...formRoutes,
  ...overlaysRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
