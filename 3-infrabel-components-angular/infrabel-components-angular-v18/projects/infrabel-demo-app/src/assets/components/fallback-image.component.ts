import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { Button } from 'primeng/button';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { FallbackImageDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'fallback-image',
  standalone: true,
  imports: [CardModule, Button, DemoPageTitleComponent, FallbackImageDirective,DemoPageSourceComponent],
  templateUrl: './fallback-image.component.html',
  styleUrl: './fallback-image.component.scss',
})
export class FallbackImageComponent {}

