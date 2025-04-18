import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { ThemeSwitchComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { ShowSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-theme-switch',
  standalone: true,
  imports: [ThemeSwitchComponent, Button, ShowSourceComponent],
  templateUrl: './theme-switch.component.html',
})
export class DemoThemeSwitchComponent {
  constructor() {}
}

