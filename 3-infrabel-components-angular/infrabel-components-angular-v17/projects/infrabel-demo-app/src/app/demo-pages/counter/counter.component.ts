import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormsModule  } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { CounterButtonDisablerDirective } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-counter',
  standalone: true,
  imports: [CommonModule, DemoPageTitleComponent, ButtonModule, FormsModule, CounterButtonDisablerDirective, InputNumberModule],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.scss',
})
export class CounterComponent {
  value = 20;
  valueFloat = 30;
  valueDirty = 5;
  valueDisable = 100;
  valueLimit1 = 0;
  valueLimit2 = 50;
  valueLimit3 = 10;
  ValueStep = 0;
  valueBiggerStep = 0;
  minValue = 0;
  maxValue = 50;
  isDisablePlus = false;
  isDisableMinus = false;

  constructor() {}

  isIncrementDisabled(): number {
    this.valueLimit3 = this.valueLimit3 + 1;
    if (this.valueLimit3 < 15){
      this.isDisablePlus = false;
      this.isDisableMinus = false;
    } else {
      this.isDisablePlus = true;
    }
    return this.valueLimit3;
  }

  isDecrementDisabled(): number {
    this.valueLimit3 = this.valueLimit3 - 1;
    if (this.valueLimit3 > 5){
      this.isDisableMinus = false;
      this.isDisablePlus = false;
    } else {
      this.isDisableMinus = true ;
    }
    
    return this.valueLimit3;
  }
 }