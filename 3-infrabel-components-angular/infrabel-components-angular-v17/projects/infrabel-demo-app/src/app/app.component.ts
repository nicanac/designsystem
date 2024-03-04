import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InputSwitchModule } from 'primeng/inputswitch';
import { primeNGModules } from '../primeng-modules';

import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TriStateCheckboxModule } from 'primeng/tristatecheckbox';
import * as lib from '../../../infrabel-components-angular/src/public-api';
import { SelectItem, SelectItemGroup } from 'primeng/api';
import { DemoCalendarComponent } from '../demo-calendar/demo-calendar.component';
import { BrowserModule } from '@angular/platform-browser';
import { DropdownComponent } from '../dropdown/dropdown.component';
interface City {
  name: string,
  code: string
}
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    DemoCalendarComponent,
    RouterOutlet,
    FormsModule,
    InputTextModule,
    InputSwitchModule,
    TriStateCheckboxModule,
    lib.ExampleComponent,
    lib.LabelTextDirective,
    ...primeNGModules,
    DropdownComponent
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
timepickerDisabled: Date;
constructor(){
  this.items = [];
  for (let i = 0; i < 10000; i++) {
      this.items.push({label: 'Item ' + i, value: 'Item ' + i});
  }

  this.cities = [
      {name: 'New York', code: 'NY'},
      {name: 'Rome', code: 'RM'},
      {name: 'London', code: 'LDN'},
      {name: 'Istanbul', code: 'IST'},
      {name: 'Paris', code: 'PRS'}
  ];

  this.groupedCities = [
      {
          label: 'Germany', value: 'de', 
          items: [
              {label: 'Berlin', value: 'Berlin'},
              {label: 'Frankfurt', value: 'Frankfurt'},
              {label: 'Hamburg', value: 'Hamburg'},
              {label: 'Munich', value: 'Munich'}
          ]
      },
      {
          label: 'USA', value: 'us', 
          items: [
              {label: 'Chicago', value: 'Chicago'},
              {label: 'Los Angeles', value: 'Los Angeles'},
              {label: 'New York', value: 'New York'},
              {label: 'San Francisco', value: 'San Francisco'}
          ]
      },
      {
          label: 'Japan', value: 'jp', 
          items: [
              {label: 'Kyoto', value: 'Kyoto'},
              {label: 'Osaka', value: 'Osaka'},
              {label: 'Tokyo', value: 'Tokyo'},
              {label: 'Yokohama', value: 'Yokohama'}
          ]
      }
  ];

  this.countries = [
      {name: 'Australia', code: 'AU'},
      {name: 'Brazil', code: 'BR'},
      {name: 'China', code: 'CN'},
      {name: 'Egypt', code: 'EG'},
      {name: 'France', code: 'FR'},
      {name: 'Germany', code: 'DE'},
      {name: 'India', code: 'IN'},
      {name: 'Japan', code: 'JP'},
      {name: 'Spain', code: 'ES'},
      {name: 'United States', code: 'US'}
  ];


}
  toggleTheme() {
    const newTheme = this.theme === 'light' ? 'dark' : 'light';
    const stylesheet = document.getElementById('style-mode') as HTMLLinkElement;
    stylesheet.href = `./css/infrabel-${newTheme}-mode.min.css`;

    this.theme = newTheme;
  }
}

