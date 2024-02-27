import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { PageTitleComponent } from '../../page-title/page-title.component';

@Component({
  selector: 'demo-radio-button',
  standalone: true,
  imports: [FormsModule, RadioButtonModule, PageTitleComponent],
  templateUrl: './radio-button.component.html',
  styleUrl: './radio-button.component.scss',
})
export class RadioButtonComponent {
  brand: 'Coca Cola' | 'Pepsi Cola' = 'Coca Cola';
  disabledRadioButtonGroup: 'Disabled checked' | 'Disabled unchecked' =
    'Disabled checked';

  fruit: 'Apple' | 'Banana' | 'Cherry' = 'Apple';
}

