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
  RadioButtonComponent,
  TextAreaComponent,
  TimePickerPageComponent,
} from './demo-pages';
import { ThemeSwitchComponent } from './demo-pages/theme-switch/theme-switch.component';
import { DropdownComponent } from './demo-pages/dropdown/dropdown.component';
import { TimePickerWrapperComponent } from './demo-pages/time-picker-wrapper/time-picker-wrapper.component';

export const visualsMediaRoutes: Routes = [
  { path: 'appname-logo', component: AppnameLogoPageComponent, title: 'Appname Logo' },
];

export const actionRoutes: Routes = [
  { path: '', component: ButtonComponent, title: 'Button' },
  { path: 'icon-button', component: IconButtonComponent, title: 'Icon Button' },
  { path: 'link-button', component: LinkButtonComponent, title: 'Link Button' },
  {path: 'theme-switch', component: ThemeSwitchComponent,title: 'Theme switch',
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
  { path: 'time-picker', component: TimePickerPageComponent, title: 'Time picker' },
  { path: 'time-picker-wrapper', component: TimePickerWrapperComponent, title: 'Time picker wrapper' },
  { path: 'dropdown', component: DropdownComponent, title: 'Dropdown' },

];

export const routes: Routes = [
  ...visualsMediaRoutes,
  ...actionRoutes,
  ...formRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

