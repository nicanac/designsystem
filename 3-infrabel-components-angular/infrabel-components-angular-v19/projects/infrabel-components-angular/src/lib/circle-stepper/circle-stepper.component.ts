import { Component, Input } from '@angular/core';

/**
 * Component for displaying a circle stepper.
 */
@Component({
  selector: 'inf-circle-stepper',
  standalone: true,
  templateUrl: './circle-stepper.component.html',
  styleUrl: './circle-stepper.component.scss',
})
export class CircleStepperComponent {
  /**
   * Array of step titles and optional subtitles.
   */
  @Input() stepsTitles: { title: string; subtitle?: string }[];

  /**
   * Index of the active step.
   */
  @Input() activeStepIndex: number;

  /**
   * Total number of steps.
   */
  @Input() totalSteps: number;

  /**
   * Radius of the circle.
   */
  radius = 22;

  /**
   * Circumference of the circle.
   */
  circumference: number = Math.PI * 2 * this.radius;
}

