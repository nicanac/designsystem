import { Component } from '@angular/core';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SliderModule } from 'primeng/slider';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { TooltipSliderDirective } from '../../../../../infrabel-components-angular/src/lib/slider/tooltip-slider.directive';
import { FormsModule } from '@angular/forms';
import { ValuesRangePipe } from '../../../../../infrabel-components-angular/src/lib/slider/values-range.pipe';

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
    ValuesRangePipe,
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
  onSliderChange(event: any) {
    let [leftHandleValue, rightHandleValue] = event.values;

    // Check if the right handle is trying to move past the left handle
    if (rightHandleValue < leftHandleValue) {
      rightHandleValue = leftHandleValue;
    }

    // Check if the left handle is trying to move past the right handle
    if (leftHandleValue > rightHandleValue) {
      leftHandleValue = rightHandleValue;
    }

    // Update the model with the corrected values to ensure handles do not cross
    this.rangeValues = [leftHandleValue, rightHandleValue];
  }
}
