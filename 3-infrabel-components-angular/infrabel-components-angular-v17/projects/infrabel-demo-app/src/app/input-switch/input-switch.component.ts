import { Component } from '@angular/core';
import { InputSwitchModule } from 'primeng/inputswitch';


@Component({
  selector: 'inf-input-switch',
  standalone: true,
  imports: [
    InputSwitchModule,
  ],
  templateUrl: './input-switch.component.html',
  styleUrl: './input-switch.component.scss'
})
export class InputSwitchComponent {

}
