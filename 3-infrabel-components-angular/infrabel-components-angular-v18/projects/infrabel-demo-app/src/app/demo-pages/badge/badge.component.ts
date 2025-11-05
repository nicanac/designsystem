import { Component } from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { InfBadgeDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';
import { Button } from 'primeng/button';

@Component({
  selector: 'demo-badge',
  standalone: true,
  imports: [BadgeModule, DemoPageTitleComponent, InfBadgeDirective, DemoPageSourceComponent, Button],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
})
export class BadgeComponent {}

