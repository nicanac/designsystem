import { Component } from '@angular/core';
import { AppnameLogoComponent } from '../../../../../infrabel-components-angular/src/lib/appname-logo/appname-logo.component';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';


@Component({
  selector: 'demo-logo',
  standalone: true,
  imports: [DemoPageTitleComponent, AppnameLogoComponent],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
})
export class LogoComponent{
  app = { title: 'Click & Ride', short: 'C&Ride', code: 'C & R' };
}