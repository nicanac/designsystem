import { Routes } from '@angular/router';
import { ButtonsComponent } from './buttons/buttons.component';
import { InputSwitchComponent } from './input-switch/input-switch.component';

export const routes: Routes = [
  { path: 'buttons', component: ButtonsComponent },
  { path: 'input-switch', component: InputSwitchComponent },
];
