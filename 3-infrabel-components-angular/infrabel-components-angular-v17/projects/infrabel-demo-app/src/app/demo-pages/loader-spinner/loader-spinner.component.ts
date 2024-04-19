import { Component } from '@angular/core';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { LoaderComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { ProgressBarModule } from 'primeng/progressbar';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'loader-spinner',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    ProgressSpinnerModule,
    LoaderComponent,
    ProgressBarModule,
    TranslateModule,
  ],
  templateUrl: './loader-spinner.component.html',
  styleUrl: './loader-spinner.component.scss',
})
export class LoaderSpinnerComponent {}

