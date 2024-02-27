import { Routes } from '@angular/router';
import { InputSwitchComponent } from './input-switch/input-switch.component';
import { InputTextComponent } from './input-text/input-text.component';
import { RadioButtonComponent } from './radio-button/radio-button.component';
import { CheckboxComponent } from './checkbox/checkbox.component';
import { ButtonComponent } from './button/button.component';
import { TextAreaComponent } from './text-area/text-area.component';
import { LabeledInputSwitchComponent } from './labeled-input-switch/labeled-input-switch.component';
import { LabeledInputComponent } from './labeled-input/labeled-input.component';

export const routes: Routes = [
  { path: 'button', component: ButtonComponent },
  { path: 'input-text', component:  InputTextComponent },
  { path: 'text-area', component: TextAreaComponent},
  { path: 'radio-button', component:  RadioButtonComponent },
  { path: 'checkbox', component:  CheckboxComponent },
  { path: 'input-switch', component: InputSwitchComponent },
  { path: 'labeled-input-switch', component: LabeledInputSwitchComponent },
  { path: 'labeled-input', component: LabeledInputComponent },
];
