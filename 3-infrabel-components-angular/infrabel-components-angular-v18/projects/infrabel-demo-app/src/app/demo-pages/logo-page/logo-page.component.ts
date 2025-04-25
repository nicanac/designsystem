import { Component } from '@angular/core';
import { IconComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'logo-page',
  standalone: true,
  imports: [IconComponent,DemoPageSourceComponent],
  templateUrl: './logo-page.component.html',
  styleUrl: './logo-page.component.scss'
})
export class LogoPageComponent {

}
