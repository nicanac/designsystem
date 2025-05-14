import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { ThemeSwitchComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-theme-switch',
  standalone: true,
  imports: [ThemeSwitchComponent, Button, DemoPageSourceComponent],
  templateUrl: './theme-switch.component.html',
})
export class DemoThemeSwitchComponent {
  constructor() {}
}

