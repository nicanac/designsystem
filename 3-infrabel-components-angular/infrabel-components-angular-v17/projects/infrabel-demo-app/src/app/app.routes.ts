import { Routes } from '@angular/router';
import { InputSwitchComponent } from './input-switch/input-switch.component';
import { InputTextComponent } from './input-text/input-text.component';
import { RadioButtonComponent } from './radio-button/radio-button.component';
import { CheckboxComponent } from './checkbox/checkbox.component';
import { ButtonComponent } from './button/button.component';

export const routes: Routes = [
  { path: 'button', component: ButtonComponent },
  { path: 'input-switch', component: InputSwitchComponent },
  { path: 'input-text', component:  InputTextComponent },
  { path: 'radio-button', component:  RadioButtonComponent },
  { path: 'checkbox', component:  CheckboxComponent },
];
