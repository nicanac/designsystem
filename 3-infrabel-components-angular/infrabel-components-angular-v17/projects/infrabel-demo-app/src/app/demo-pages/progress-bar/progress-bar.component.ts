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
export class ProgressBarDemoComponent {
  number: number = 0;

  ngOnInit() { 
    setInterval(() => { 
      this.number = this.number  
          + Math.floor(Math.random() * 10) + 1; 
      if (this.number >= 100) { 
        this.number = 100; 
      } 
    }, 800); 
  } 
}

