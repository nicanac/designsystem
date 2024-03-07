import { Routes } from '@angular/router';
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
  ProgressBarDemo,
  RadioButtonComponent,
  TextAreaComponent,
  TimePickerComponent,
  PaginatorComponent
} from './demo-pages';
import { ThemeSwitchComponent } from './demo-pages/theme-switch/theme-switch.component';
import { DropdownComponent } from './demo-pages/dropdown/dropdown.component';

export const visualsMediaRoutes: Routes = [
  { path: 'appname-logo', component: AppnameLogoPageComponent, title: 'Appname Logo' },
];

export const actionRoutes: Routes = [
  { path: '', component: ButtonComponent, title: 'Button' },
  { path: 'icon-button', component: IconButtonComponent, title: 'Icon Button' },
  { path: 'link-button', component: LinkButtonComponent, title: 'Link Button' },
  {path: 'theme-switch', component: ThemeSwitchComponent,title: 'Theme switch',
  },
  { path: 'action-menu', component: ActionMenuComponent, title: 'Action menu' },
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
    path: 'progress-bar',
    component: ProgressBarDemo,
    title: 'Progress Bar',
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
  { path: 'paginator', component: PaginatorComponent, title: 'Paginator' }
];

export const routes: Routes = [
  ...visualsMediaRoutes,
  ...actionRoutes,
  ...formRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
