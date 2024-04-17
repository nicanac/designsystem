import { Component, Input } from '@angular/core';

@Component({
  selector: 'inf-circle-stepper',
  standalone: true,
  imports: [],
  templateUrl: './circle-stepper.component.html',
  styleUrl: './circle-stepper.component.scss',
})

export class CircleStepperComponent {
  @Input() steps: string[];
  @Input() activeStep: number;

  radius = 22;
  circumference: number = Math.PI * 2 * this.radius;
}
