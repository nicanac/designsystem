import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'inf-radio-button',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './radio-button.component.html',
  styleUrl: './radio-button.component.scss'
})
export class RadioButtonComponent {

  brand: 'Coca Cola' | 'Pepsi Cola' = 'Coca Cola';

}
