import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ThemeSwitchComponent } from '../../../../../infrabel-components-angular/src/public-api';
@Component({
  selector: 'demo-theme-switch',
  standalone: true,
  imports: [CommonModule, ThemeSwitchComponent, ButtonModule],
  templateUrl: './theme-switch.component.html',
})
export class DemoThemeSwitchComponent {
  constructor() {}
}

