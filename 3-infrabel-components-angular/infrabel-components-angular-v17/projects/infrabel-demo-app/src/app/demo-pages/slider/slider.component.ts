import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SliderModule } from 'primeng/slider';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import {
  LabelTextDirective,
  RangeSuffixPipe,
  SliderDirective,
} from '../../../../../infrabel-components-angular/src/public-api';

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
    RangeSuffixPipe,
  ],
  providers: [RangeSuffixPipe],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.scss',
})
export class SliderComponent {
  unit = '€';
  min = 0;
  max = 500;
  value1 = 0;
  value2 = 0;
  value3!: number;
  value4 = 0;
  value5 = 0;
  value6 = 0;
  rangeValues1: number[] = [this.min, this.max];
  rangeValues2: number[] = [this.min, this.max];
  rangeValues3: number[] = [this.min, this.max];
  rangeValues4: number[] = [this.min, this.max];
  rangeValues5: number[] = [this.min, this.max];
  rangeValues6: number[] = [this.min, this.max];
  Math = Math;
}

