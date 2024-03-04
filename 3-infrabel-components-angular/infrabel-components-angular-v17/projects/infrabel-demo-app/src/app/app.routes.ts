import { Routes } from '@angular/router';
import {
  ButtonComponent,
  Checkbox3StateComponent,
  CheckboxComponent,
  DatePickerComponent,
  InputLabeledComponent,
  InputSwitchComponent,
  InputSwitchLabeledComponent,
  InputTextComponent,
  RadioButtonComponent,
  TextAreaComponent,
  TimePickerPageComponent,
} from './demo-pages';
import { TimePickerWrapperComponent } from './demo-pages/time-picker-wrapper/time-picker-wrapper.component';
import { WrapperTestPageComponent } from './demo-pages/wrapper-test-page/wrapper-test-page.component';

export const componentRoutes: Routes = [
  { path: 'button', component: ButtonComponent, title: 'Buttons' },
];

export const formRoutes: Routes = [
  { path: 'checkbox', component: CheckboxComponent, title: 'Checkbox' },
  {
    path: 'checkbox-3-state',
    component: Checkbox3StateComponent,
    title: 'Checkbox (3 states)',
  },
  { path: 'input-text', component: InputTextComponent, title: 'Input Text' },
  {
    path: 'input-labeled',
    component: InputLabeledComponent,
    title: 'Input - Labeled',
  },
  {
    path: 'input-switch',
    component: InputSwitchComponent,
    title: 'Input Switch',
  },
  {
    path: 'input-switch-labeled',
    component: InputSwitchLabeledComponent,
    title: 'Input Switch - Labeled ',
  },
  {
    path: 'radio-button',
    component: RadioButtonComponent,
    title: 'Radio button',
  },
  { path: 'text-area', component: TextAreaComponent, title: 'Text area' },
  {
    path: 'date-picker',
    component: DatePickerComponent,
    title: 'Date Picker',
  },
  { path: 'time-picker', component: TimePickerPageComponent, title: 'Time picker' },
  { path: 'time-picker-wrapper', component: TimePickerWrapperComponent, title: 'Time picker wrapper' },
  { path: 'wrapper-test', component: WrapperTestPageComponent, title: 'Wrapper test page' },
];

export const routes: Routes = [...componentRoutes, ...formRoutes];

