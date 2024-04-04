import { Component } from '@angular/core';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SliderModule } from 'primeng/slider';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { TooltipSliderDirective } from '../../../../../infrabel-components-angular/src/lib/slider/tooltip-slider.directive';
import { FormsModule } from '@angular/forms';
import { NonOverlappingSliderDirective } from '../../../../../infrabel-components-angular/src/lib/slider/non-overlapping-slider.directive';

import { ValuesRangePipe } from '../../../../../infrabel-components-angular/src/lib/slider/values-range.pipe';
import { GapSliderDirective } from '../../../../../infrabel-components-angular/src/lib/slider/gap-slider.directive';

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
    GapSliderDirective,
    
  ],
  providers: [ValuesRangePipe],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.scss',
})
export class SliderComponent {
  unit = '€';
  value1 = 0;
  value2!: number;
  rangeValues: number[] = [0, 500];
  rangeValues1: number[] = [0, 500];
}
