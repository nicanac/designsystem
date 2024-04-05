import { Component, Input, booleanAttribute } from '@angular/core';

@Component({
  selector: 'inf-appname-logo',
  standalone: true,
  imports: [],
  templateUrl: './appname-logo.component.html',
  styleUrl: './appname-logo.component.scss',
  host: {
    'class': 'appname-logo',
  },
})
export class AppnameLogoComponent {
  @Input() title: string;
  @Input() shortTitle: string;
  @Input() code: string;
  @Input({ transform: booleanAttribute }) isInSideNav = false;
}

