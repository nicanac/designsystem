import { Component, Inject, Renderer2 } from '@angular/core';
import { ThemeSwitchComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { CommonModule, DOCUMENT } from '@angular/common';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'demo-theme-switch',
  standalone: true,
  imports: [CommonModule, ThemeSwitchComponent, ButtonModule],
  templateUrl: './theme-switch.component.html',
})
export class DemoThemeSwitchComponent {
  constructor() {}
}

