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
  TimePickerComponent,
} from './demo-pages';
import { ThemeSwitchComponent } from './demo-pages/theme-switch/theme-switch.component';
import { DropdownComponent } from './demo-pages/dropdown/dropdown.component';



export enum Status  {
  Work_in_progress = 0,
  Waiting_for_validation = 1,
  Ui_validated = 2
}

export const visualsMediaRoutes: Routes = [
  { path: 'appname-logo', component: AppnameLogoPageComponent, title: 'Appname Logo', data : {} },
];

export const actionRoutes: Routes = [
  { path: '', component: ButtonComponent, title: 'Button',data : {status: Status.Work_in_progress } },
  { path: 'icon-button', component: IconButtonComponent, title: 'Icon Button',data : {status: Status.Work_in_progress } },
  { path: 'link-button', component: LinkButtonComponent, title: 'Link Button',data : {status: Status.Work_in_progress } },
  {path: 'theme-switch', component: ThemeSwitchComponent,title: 'Theme switch',data : {status: Status.Work_in_progress }
  },
  { path: '', component: ButtonComponent, title: 'Button',data : {status: Status.Work_in_progress } },
  { path: 'icon-button', component: IconButtonComponent, title: 'Icon Button',data : {status: Status.Ui_validated } },
  { path: 'link-button', component: LinkButtonComponent, title: 'Link Button',data : {status: Status.Waiting_for_validation } },
];



export const formRoutes: Routes = [
  { path: 'input-text', component: InputTextComponent, title: 'Input Text',data : {status: Status.Work_in_progress } },
  {
    path: 'input-labeled',
    component: InputLabeledComponent,
    title: 'Input - Labeled',
    data : {status: Status.Work_in_progress }

  },
  { path: 'text-area', component: TextAreaComponent, title: 'Text area',data : {status: Status.Work_in_progress }},
  {
    path: 'input-switch',
    component: InputSwitchComponent,
    title: 'Input Switch',
    data : {status: Status.Work_in_progress }
  },
  { path: 'checkbox', component: CheckboxComponent, title: 'Checkbox',data : {status: Status.Work_in_progress } },
  {
    path: 'checkbox-3-state',
    component: Checkbox3StateComponent,
    title: 'Checkbox (3 states)',
    data : {status: Status.Work_in_progress }
  },
  {
    path: 'radio-button',
    component: RadioButtonComponent,
    title: 'Radio button',
    data : {status: Status.Work_in_progress }
  },
  {
    path: 'date-picker',
    component: DatePickerComponent,
    title: 'Date Picker',
    data : {status: Status.Work_in_progress }
  },
  { path: 'time-picker', component: TimePickerComponent, title: 'Time picker', data : {status: Status.Work_in_progress } },
  { path: 'time-picker', component: TimePickerComponent, title: 'Time picker' },
  { path: 'dropdown', component: DropdownComponent, title: 'Dropdown' },

];

export const routes: Routes = [
  ...visualsMediaRoutes,
  ...actionRoutes,
  ...formRoutes,
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

