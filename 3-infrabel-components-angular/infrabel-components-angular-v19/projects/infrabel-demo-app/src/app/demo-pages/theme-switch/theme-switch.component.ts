import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { ThemeSwitchComponent } from '../../../../../infrabel-components-angular/src/public-api';
@Component({
  selector: 'demo-theme-switch',
  standalone: true,
  imports: [ThemeSwitchComponent, Button],
  templateUrl: './theme-switch.component.html',
})
export class DemoThemeSwitchComponent {
  constructor() {}
}

