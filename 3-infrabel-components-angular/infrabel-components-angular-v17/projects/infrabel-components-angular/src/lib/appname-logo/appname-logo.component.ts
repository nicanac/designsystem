import { Component, Input, booleanAttribute } from '@angular/core';

@Component({
  selector: 'inf-appname-logo',
  standalone: true,
  imports: [],
  templateUrl: './appname-logo.component.html',
  styleUrl: './appname-logo.component.scss',
  host: {
    '[class.appname-logo]': 'true',
    '[class.appname-logo--acro]': 'showLogoAcro'
  },
})
export class AppnameLogoComponent {
  @Input() title: string;
  @Input() shortTitle: string;
  @Input() acroTitle: string;
  @Input({ transform: booleanAttribute }) showLogoAcro = false;
  @Input() logoColor: string = '#02BCF0';
}

