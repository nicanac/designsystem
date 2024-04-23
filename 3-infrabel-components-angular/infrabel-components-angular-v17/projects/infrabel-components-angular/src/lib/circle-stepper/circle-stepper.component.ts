import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'inf-circle-stepper',
  standalone: true,
  imports: [
    TranslateModule,
  ],
  templateUrl: './circle-stepper.component.html',
  styleUrl: './circle-stepper.component.scss',
})

export class CircleStepperComponent {
  @Input() stepsTitles: {title: string; subtitle?: string}[];
  @Input() activeStepIndex: number;
  @Input() totalSteps: number;

  radius = 22;
  circumference: number = Math.PI * 2 * this.radius;
}
