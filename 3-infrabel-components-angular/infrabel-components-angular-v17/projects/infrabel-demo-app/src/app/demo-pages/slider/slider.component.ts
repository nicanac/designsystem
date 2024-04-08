import { Component } from '@angular/core';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SliderModule } from 'primeng/slider';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { FormsModule } from '@angular/forms';
import {
  GapTooltipSliderDirective,
  NonOverlappingSliderDirective,
  TooltipSliderDirective,
  ValuesRangePipe,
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
    TooltipSliderDirective,
    NonOverlappingSliderDirective,
    ValuesRangePipe,
    GapTooltipSliderDirective,
  ],
  providers: [ValuesRangePipe],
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
  rangeValues1: number[] = [0, 500];
}
