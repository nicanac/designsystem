import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Button } from 'primeng/button';
import { RadioButtonModule } from 'primeng/radiobutton';
import { InputWrapperComponent } from '../../../../../infrabel-components-angular/src/lib/input-wrapper/input-wrapper.component';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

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
    Button,
    ReactiveFormsModule,
    DemoPageSourceComponent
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
  flowers = ['Tulip', 'Rose'];
  submittedColor: '';
  submittedFlower: '';

  colorFormGroup = new FormGroup({
    colorSelector: new FormControl(null, [Validators.required]),
  });

  flowerFormGroup = new FormGroup({
    flowerSelector: new FormControl(null, [Validators.required]),
  });

  onSubmitColor() {
    this.submittedColor = this.colorFormGroup.controls.colorSelector.value;
  }

  onSubmitFlower() {
    this.submittedFlower = this.flowerFormGroup.controls.flowerSelector.value;
  }

  resetColor() {
    this.colorFormGroup.reset();
    this.colorFormGroup.controls.colorSelector.markAsDirty();
    this.submittedColor = '';
  }

  resetFlower() {
    this.flowerFormGroup.reset();
    this.flowerFormGroup.controls.flowerSelector.markAsDirty();
    this.submittedFlower = '';
  }
}

