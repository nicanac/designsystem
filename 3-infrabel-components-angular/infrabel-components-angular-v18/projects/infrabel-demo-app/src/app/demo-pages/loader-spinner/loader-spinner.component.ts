import { Component } from '@angular/core';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { LoaderComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { ProgressBarModule } from 'primeng/progressbar';
import { TranslocoDirective } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';
/**
 * Displays different type of loader based on type attribute.
 * There are four spinner types: spinner, spinner-small, horizontal, vertical.
 * Can also add text under the loader. Example usage:
 *
 * @example
 * <inf-loader
 *       type="spinner"
 *       loadingText="Loading"
 * />
 */

@Component({
  selector: 'loader-spinner',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    ProgressSpinnerModule,
    LoaderComponent,
    ProgressBarModule,
    TranslocoDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './loader-spinner.component.html',
  styleUrl: './loader-spinner.component.scss',
})
export class LoaderSpinnerComponent {
  isLoadedDemo = false;

  constructor() {
    setTimeout(() => {
      this.isLoadedDemo = true;
    }, 5000);
  }
}
