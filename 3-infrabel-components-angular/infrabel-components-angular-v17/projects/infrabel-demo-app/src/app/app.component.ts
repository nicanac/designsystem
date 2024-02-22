import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { primeNGModules } from '../../../../../../2-infrabel-theme-primeng/infrabel-theme-primeng-v17/src/primeng-modules';

import * as lib from '../../../infrabel-components-angular/src/public-api';
import { TriStateCheckboxModule } from 'primeng/tristatecheckbox';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    InputTextModule,
    TriStateCheckboxModule,
    RouterOutlet,
    lib.ExampleComponent,
    ...primeNGModules,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
  theme = 'light';

  firstSimpleCheckboxChecked: boolean = true;
  secondSimpleCheckboxChecked: boolean = true;
  thirdSimpleCheckboxChecked: boolean = true;
  fourthSimpleCheckboxChecked: boolean = false;

  firstListSimpleCheckboxChecked: boolean = true;
  secondListSimpleCheckboxChecked: boolean = false;
  thirdListSimpleCheckboxChecked: boolean = true;

  firstPartiallyCheckboxChecked: boolean = false;
  secondPartiallyCheckboxChecked: boolean = true;
  thirdPartiallyCheckboxChecked: boolean = false;
  fourthPartiallyCheckboxChecked: boolean = true;
  fifthPartiallyCheckboxChecked: boolean = null;

  firstListPartiallyCheckboxChecked: boolean = true;
  secondListPartiallyCheckboxChecked: boolean = false;
  thirdListPartiallyCheckboxChecked: boolean = null;

  brand: 'Coca Cola' | 'Pepsi Cola' = 'Coca Cola';
  disabledRadioButtonGroup: 'Disabled checked' | 'Disabled unchecked' =
    'Disabled checked';
  fruit: 'Apple' | 'Banana' | 'Cherry' = 'Apple';

  toggleTheme() {
    const newTheme = this.theme === 'light' ? 'dark' : 'light';
    const stylesheet = document.getElementById('style-mode') as HTMLLinkElement;
    stylesheet.href = `./css/infrabel-${newTheme}-mode.min.css`;

    this.theme = newTheme;
  }
}

