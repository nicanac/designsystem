import { Component } from '@angular/core';
import { IconComponent } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'welcome-page',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './welcome-page.component.html',
  styleUrl: './welcome-page.component.scss'
})
export class WelcomePageComponent {

}
