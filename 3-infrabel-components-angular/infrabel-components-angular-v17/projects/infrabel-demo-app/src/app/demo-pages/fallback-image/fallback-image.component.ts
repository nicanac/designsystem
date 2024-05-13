import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { FallbackImageDirective } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'fallback-image',
  standalone: true,
  imports: [
    CardModule,
    ButtonModule,
    DemoPageTitleComponent,
    FallbackImageDirective,
  ],
  templateUrl: './fallback-image.component.html',
  styleUrl: './fallback-image.component.scss',
})
export class FallbackImageComponent {}

