import { Component, HostBinding, Input, booleanAttribute } from '@angular/core';

@Component({
  selector: 'inf-appname-logo',
  standalone: true,
  imports: [],
  templateUrl: './appname-logo.component.html',
  styleUrl: './appname-logo.component.scss',
})
export class AppnameLogoComponent {
  @Input() title: string;
  @Input() shortTitle: string;
  @Input() acroTitle: string;
  @Input({ transform: booleanAttribute }) showLogoAcro = false;
  @Input() logoColor = '#02BCF0';
  @HostBinding('class')
  className = 'appname-logo';
  @HostBinding('class.appname-logo--acro') get classAcroName() {
    return this.showLogoAcro;
  }
}

