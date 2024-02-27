import { Component } from '@angular/core';
import { InputSwitchModule } from 'primeng/inputswitch';

@Component({
  selector: 'demo-labeled-input-switch',
  standalone: true,
  imports: [InputSwitchModule ],
  templateUrl: './labeled-input-switch.component.html',
  styleUrl: './labeled-input-switch.component.scss'
})
export class LabeledInputSwitchComponent {

}
