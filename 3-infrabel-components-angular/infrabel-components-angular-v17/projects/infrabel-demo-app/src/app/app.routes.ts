import { Routes } from '@angular/router';
import { ButtonsComponent } from './buttons/buttons.component';
import { InputSwitchComponent } from './input-switch/input-switch.component';
import { InputTextComponent } from './input-text/input-text.component';

export const routes: Routes = [
  { path: 'buttons', component: ButtonsComponent },
  { path: 'input-switch', component: InputSwitchComponent },
  { path: 'input-text', component:  InputTextComponent },
];
