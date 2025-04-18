import { Component } from '@angular/core';
import { IconComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { ShowSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'logo-page',
  standalone: true,
  imports: [IconComponent,ShowSourceComponent],
  templateUrl: './logo-page.component.html',
  styleUrl: './logo-page.component.scss'
})
export class LogoPageComponent {

}
