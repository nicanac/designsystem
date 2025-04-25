import { Component, OnInit } from '@angular/core';
import { ProgressBarModule } from 'primeng/progressbar';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { LoaderComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { TranslocoDirective } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-progress-bar',
  standalone: true,
  imports: [
    ProgressBarModule,
    DemoPageTitleComponent,
    LoaderComponent,
    TranslocoDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './progress-bar.component.html',
  styleUrl: './progress-bar.component.scss',
})
export class ProgressBarDemoComponent implements OnInit {
  number = 0;

  ngOnInit() {
    setInterval(() => {
      this.number = this.number + Math.floor(Math.random() * 10) + 1;
      if (this.number >= 100) {
        this.number = 100;
      }
    }, 800);
  }
}

