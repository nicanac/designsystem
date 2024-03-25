import { Component } from '@angular/core';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SliderModule } from 'primeng/slider';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { TooltipSliderDirective } from '../../../../../infrabel-components-angular/src/lib/slider/tooltip-slider.directive';
import { FormsModule } from '@angular/forms';
import { ValuesSliderPipe } from '../../../../../infrabel-components-angular/src/lib/slider/values-slider.pipe';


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
    ValuesSliderPipe,
    
  ],
  providers: [ValuesSliderPipe],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.scss',
})
export class SliderComponent {
  unit: string = '€';
  value1: number = 0;
  value2!: number;
  rangeValues: number[] = [0, 500];
}
