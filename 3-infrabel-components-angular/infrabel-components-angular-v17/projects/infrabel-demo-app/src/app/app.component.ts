import { InputSwitchModule } from 'primeng/inputswitch';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { primeNGModules } from '../../../../../../2-infrabel-theme-primeng/infrabel-theme-primeng-v17/src/primeng-modules';
import * as lib from '../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    lib.LabelTextDirective,
    RouterOutlet,
    lib.ExampleComponent,
    InputSwitchModule,
    ...primeNGModules,
  ],

  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
  theme = 'light';

  toggleTheme() {
    const newTheme = this.theme === 'light' ? 'dark' : 'light';
    const stylesheet = document.getElementById('style-mode') as HTMLLinkElement;
    stylesheet.href = `./css/infrabel-${newTheme}-mode.min.css`;

    this.theme = newTheme;
  }
}

