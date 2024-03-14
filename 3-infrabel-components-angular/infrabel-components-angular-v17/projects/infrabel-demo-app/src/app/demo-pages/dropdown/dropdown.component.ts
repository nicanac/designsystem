import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { PositionDropdownDirective } from '../../../../../infrabel-components-angular/src/public-api';

interface ListElement {
  name: string;
  code: string;
  disabled?: boolean;
}

@Component({
  selector: 'demo-dropdown',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    DropdownModule,
    MultiSelectModule,
    DemoPageTitleComponent,
    PositionDropdownDirective,
  ],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
})
export class DropdownComponent {
  cities: ListElement[];

  selectedCity1: ListElement;

  selectedCountry: ListElement;

  selectedCountry1: ListElement;

  countries: ListElement[];

  countriesDisabledItem: ListElement[];

  selectedItemMulti: string;

  selectedItemMulti1: string;

  constructor() {
    this.cities = [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ];

    this.countries = [
      { name: 'Belgium', code: 'BE' },
      { name: 'Brazil', code: 'BR' },
      { name: 'China', code: 'CN' },
      { name: 'Egypt', code: 'EG' },
      { name: 'France', code: 'FR' },
      { name: 'Germany', code: 'DE' },
      { name: 'India', code: 'IN' },
      { name: 'Japan', code: 'JP' },
      { name: 'Spain', code: 'ES' },
      { name: 'United States', code: 'US' },
    ];

    this.countriesDisabledItem = [
      { name: 'Australia', code: 'AU', disabled: true },
      ...this.countries,
    ];

    this.selectedItemMulti1 = this.countries[0].name;
  }
}

