import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SliderModule } from 'primeng/slider';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import {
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
  value2!: number;
  rangeValues: number[] = [0, 500];
}

