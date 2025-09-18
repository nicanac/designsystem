import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SliderModule } from 'primeng/slider';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import {
  LabelTextDirective,
  SliderDirective,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'slider',
  standalone: true,
  imports: [
    FormsModule,
    SliderModule,
    DemoPageTitleComponent,
    InputNumberModule,
    InputTextModule,
    LabelTextDirective,
    SliderDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.scss',
})
export class SliderComponent {
  unit = '€';
  min = 0;
  max = 500;
  value0 = 0;
  value1 = 0;
  value2 = 0;
  value3!: number;
  value4 = 0;
  value5 = 0;
  value6 = 0;
  value7 = 0;
  value8 = 200;
  rangeValues0: number[] = [this.min, this.max];
  rangeValues1: number[] = [this.min, this.max];
  rangeValues2: number[] = [this.min, this.max];
  rangeValues3: number[] = [this.min, this.max];
  rangeValues4: number[] = [this.min, this.max];
  rangeValues5: number[] = [this.min, this.max];
  rangeValues6: number[] = [this.min, this.max];
  Math = Math;
}

