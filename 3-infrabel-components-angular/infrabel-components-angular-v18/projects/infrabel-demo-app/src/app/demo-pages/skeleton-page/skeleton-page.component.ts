import { AfterViewInit, Component } from '@angular/core';
import { Button } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'skeleton-page',
  standalone: true,
  templateUrl: './skeleton-page.component.html',
  styleUrl: './skeleton-page.component.scss',
  imports: [DemoPageTitleComponent, SkeletonModule, Button,DemoPageSourceComponent],
})
export class SkeletonPageComponent implements AfterViewInit {
  readonly loadTimeInSeconds = 10;

  loaded = false;
  loadingToggle = false;

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.loaded = true;
    }, this.loadTimeInSeconds * 1000);
  }
}

