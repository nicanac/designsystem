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
    lib.SearchBarComponent,
    DemoMenuComponent,
    ...primeNGModules,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
  theme = 'light';

  country = ['Argentina', 'Belgium', 'France', 'Morocco', 'Portugal', 'Spain'];

  textOutput= '';

  toggleTheme() {
    const newTheme = this.theme === 'light' ? 'dark' : 'light';
    const stylesheet = document.getElementById('style-mode') as HTMLLinkElement;
    stylesheet.href = `./css/infrabel-${newTheme}-mode.min.css`;

    this.theme = newTheme;
  }

  newItemSelected(item: string){
    this.textOutput = item;
  }

  onClickAutoCompleteButton(event: any){
    window.location.href= 'https://www.infrabel.be/nl';
  }

}

