import { Component, Input } from '@angular/core';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'inf-progress-bar',
  standalone: true,
  imports: [ProgressBarModule],
  templateUrl: './progress-bar.component.html',
  styleUrl: './progress-bar.component.scss'
})
export class ProgressBarComponent {
  @Input() set dataValue(val: number) {
    this.value = val;
  }
  value: number;

  @Input() set dataMode(val: string) {
    this.mode = val;
  }
  mode: string="determinate";

  @Input() set dataUnit(val: string) {
    this.unit = val;
  }
  unit: string="%";
}



