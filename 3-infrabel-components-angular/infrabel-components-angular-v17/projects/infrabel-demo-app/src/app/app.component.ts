import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InputSwitchModule } from 'primeng/inputswitch';
import { primeNGModules } from '../../../../../../2-infrabel-theme-primeng/infrabel-theme-primeng-v17/src/primeng-modules';

import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TriStateCheckboxModule } from 'primeng/tristatecheckbox';
import * as lib from '../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormsModule,
    InputTextModule,
    InputSwitchModule,
    TriStateCheckboxModule,
    lib.ExampleComponent,
    lib.LabelTextDirective,
    lib.SearchBarComponent,
    ...primeNGModules,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
  theme = 'light';

  firstSimpleCheckboxChecked = true;
  secondSimpleCheckboxChecked = true;
  thirdSimpleCheckboxChecked = true;
  fourthSimpleCheckboxChecked = false;

  firstListSimpleCheckboxChecked = true;
  secondListSimpleCheckboxChecked = false;
  thirdListSimpleCheckboxChecked = true;

  firstPartiallyCheckboxChecked = false;
  secondPartiallyCheckboxChecked = true;
  thirdPartiallyCheckboxChecked = false;
  fourthPartiallyCheckboxChecked = true;
  fifthPartiallyCheckboxChecked: boolean = null;

  firstListPartiallyCheckboxChecked = true;
  secondListPartiallyCheckboxChecked = false;
  thirdListPartiallyCheckboxChecked: boolean = null;

  brand: 'Coca Cola' | 'Pepsi Cola' = 'Coca Cola';
  disabledRadioButtonGroup: 'Disabled checked' | 'Disabled unchecked' =
    'Disabled checked';
  fruit: 'Apple' | 'Banana' | 'Cherry' = 'Apple';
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

