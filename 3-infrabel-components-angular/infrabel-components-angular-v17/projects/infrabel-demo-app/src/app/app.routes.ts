import { Routes } from '@angular/router';
import { ButtonsComponent } from './buttons/buttons.component';
import { InputSwitchComponent } from './input-switch/input-switch.component';
import { InputTextComponent } from './input-text/input-text.component';
import { RadioButtonComponent } from './radio-button/radio-button.component';

export const routes: Routes = [
  { path: 'buttons', component: ButtonsComponent },
  { path: 'input-switch', component: InputSwitchComponent },
  { path: 'input-text', component:  InputTextComponent },
  { path: 'radio-button', component:  RadioButtonComponent },
];
