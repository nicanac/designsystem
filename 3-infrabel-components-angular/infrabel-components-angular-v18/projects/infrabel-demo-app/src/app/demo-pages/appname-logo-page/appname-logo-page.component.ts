import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { AppnameLogoComponent } from '../../../../../infrabel-components-angular/src/lib/appname-logo/appname-logo.component';
import { ShowSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-appname-logo-page',
  standalone: true,
  imports: [AppnameLogoComponent, DemoPageTitleComponent, ShowSourceComponent],
  templateUrl: './appname-logo-page.component.html',
  styleUrl: './appname-logo-page.component.scss'
})
export class AppnameLogoPageComponent {
  app = { title: 'Click & Ride', short: 'C&Ride', code: 'C & R' };
}
