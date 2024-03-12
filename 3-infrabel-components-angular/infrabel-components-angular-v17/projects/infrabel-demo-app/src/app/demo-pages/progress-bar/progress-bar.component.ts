import { Component } from '@angular/core';
import { ProgressBarModule } from 'primeng/progressbar';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-progress-bar',
  standalone: true,
  imports: [ProgressBarModule, DemoPageTitleComponent],
  templateUrl: './progress-bar.component.html',
  styleUrl: './progress-bar.component.scss',
})
export class ProgressBarDemoComponent {}

