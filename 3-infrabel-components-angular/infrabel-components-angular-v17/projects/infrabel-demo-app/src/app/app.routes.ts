import {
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
} from './demo-pages';

import { Routes } from '@angular/router';

export const actionRoutes: Routes = [
  { path: '', component: ButtonComponent, title: 'Button' },
  { path: 'icon-button', component: IconButtonComponent, title: 'Icon Button' },
  { path: 'link-button', component: LinkButtonComponent, title: 'Link Button' },
  {
    path: 'language-switch',
    component: DemoLanguageSwitchComponent,
    title: 'Language Switch',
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
];

export const routes: Routes = [
  ...actionRoutes,
  ...formRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

