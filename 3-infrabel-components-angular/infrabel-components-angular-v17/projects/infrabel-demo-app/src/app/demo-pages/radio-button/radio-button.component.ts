import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { RadioButtonModule } from 'primeng/radiobutton';
import { InputWrapperComponent } from '../../../../../infrabel-components-angular/src/lib/input-wrapper/input-wrapper.component';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'demo-radio-button',
  standalone: true,
  templateUrl: './radio-button.component.html',
  styleUrl: './radio-button.component.scss',
  imports: [
    FormsModule,
    RadioButtonModule,
    DemoPageTitleComponent,
    InputWrapperComponent,
    ButtonModule,
    CommonModule
  ],
})
export class RadioButtonComponent {

  brand: 'Coca Cola' | 'Pepsi Cola' = 'Coca Cola';

  disabledRadioButtonGroup: 'Disabled checked' | 'Disabled unchecked' =
    'Disabled checked';

  fruit: 'Apple' | 'Banana' | 'Cherry' = 'Apple';

  car: 'Volkswagen' | 'Porsche' = 'Volkswagen';

  sport: 'Soccer' | 'Golf' | 'Hockey' = 'Soccer';

  colors = ['Red', 'Blue'];
  selectedColor: string = null;
  colorDirty = false;

  onSubmit() {
    console.log('Submitted color ' + this.selectedColor);
  }

  onSelectColor(newColor: any) {
    console.log(newColor.value);
    this.colorDirty = true;
    this.selectedColor = newColor.value;
  }
}

