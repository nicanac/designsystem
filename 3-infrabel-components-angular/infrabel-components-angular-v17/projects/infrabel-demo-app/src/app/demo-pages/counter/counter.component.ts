import { Component } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { CounterDirective } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-counter',
  standalone: true,
  imports: [
    ButtonModule,
    CounterDirective,
    DemoPageTitleComponent,
    FormsModule,
    InputNumberModule,
    NgClass,
  ],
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
  valueLimit3 = 0;
  ValueStep = 0;
  valueBiggerStep = 0;
  minValue = 0;
  maxValue = 50;
}

