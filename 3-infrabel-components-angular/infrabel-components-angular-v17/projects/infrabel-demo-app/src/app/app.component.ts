import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { primeNGModules } from '../primeng-modules';

import { FormsModule } from '@angular/forms';
import * as lib from '../../../infrabel-components-angular/src/public-api';
import { DemoMenuComponent } from './demo-menu/demo-menu.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormsModule,
    lib.ExampleComponent,
    lib.LabelTextDirective,
    lib.LanguageSwitchComponent,
    lib.ThemeSwitchComponent,
    lib.TimePickerDirective,
    DemoMenuComponent,
    ...primeNGModules,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
}

