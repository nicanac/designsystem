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
  @Input() set data_value(val: number) {
    this.value = val;
  }
  value: number;

  @Input() set data_mode(val: string) {
    this.mode = val;
  }
  mode: string="determinate";

  @Input() set data_unit(val: string) {
    this.unit = val;
  }
  unit: string="%";
}



