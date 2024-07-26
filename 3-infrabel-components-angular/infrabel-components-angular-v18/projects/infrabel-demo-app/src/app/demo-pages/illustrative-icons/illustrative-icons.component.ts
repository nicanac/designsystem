import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { IconComponent } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-illustrative-icons',
  standalone: true,
  imports: [DemoPageTitleComponent, IconComponent],
  templateUrl: './illustrative-icons.component.html',
  styleUrl: './illustrative-icons.component.scss',
})
export class IllustrativeIconsComponent {}
