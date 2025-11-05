import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { CounterDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-counter',
  standalone: true,
  imports: [
    Button,
    CounterDirective,
    DemoPageTitleComponent,
    FormsModule,
    InputNumberModule,
    NgClass,
    DemoPageSourceComponent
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
  valueSecondary = 0;
  valueSecondary2 = 0;
}

