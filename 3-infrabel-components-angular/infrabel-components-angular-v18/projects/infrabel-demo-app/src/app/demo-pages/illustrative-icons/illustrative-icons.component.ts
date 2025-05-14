import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { IconComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-illustrative-icons',
  standalone: true,
  imports: [DemoPageTitleComponent, IconComponent, DemoPageSourceComponent],
  templateUrl: './illustrative-icons.component.html',
  styleUrl: './illustrative-icons.component.scss',
})
export class IllustrativeIconsComponent {}
