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
    DemoCalendarComponent,
    RouterOutlet,
    FormsModule,
    lib.ExampleComponent,
    lib.LabelTextDirective,
    DemoMenuComponent,
    ...primeNGModules,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  cities: City[];

  selectedCity1: City;

  selectedCity2: City;

  selectedCity3: string;

  selectedCountry: string;

  countries: any[];

  groupedCities: SelectItemGroup[];

  items: SelectItem[];

  item: string;


  title = 'Infrabel Library demo app';
  theme = 'light';

  toggleTheme() {
    const newTheme = this.theme === 'light' ? 'dark' : 'light';
    const stylesheet = document.getElementById('style-mode') as HTMLLinkElement;
    stylesheet.href = `./css/infrabel-${newTheme}-mode.min.css`;

    this.theme = newTheme;
  }
}

