/**
 * Import necessary Angular modules and components.
 */
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import { OverlayDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';
/**
 * Define the interface for list elements.
 */
interface ListElement {
  name: string;
  code: string;
  disabled?: boolean;
}

/**
 * DropdownComponent is a standalone Angular component that demonstrates dropdown and multiselect features.
 */

@Component({
  selector: 'demo-dropdown',
  standalone: true,
  imports: [
    FormsModule,
    DropdownModule,
    MultiSelectModule,
    DemoPageTitleComponent,
    OverlayDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
})
export class DropdownComponent {
  /**
   * List of cities with their respective codes.
   */
  cities: ListElement[];

  /**
   * Selected city from the cities list.
   */
  selectedCity1: ListElement;

  /**
   * Selected country from the countries list.
   */
  selectedCountry: ListElement;

  /**
   * Selected country from the countries list (alternative property).
   */
  selectedCountry1: ListElement;

  /**
   * List of countries with their respective codes.
   */
  countries: ListElement[];

  /**
   * List of countries with their respective codes, with one item disabled.
   */
  countriesDisabledItem: ListElement[];

  /**
   * Selected item from the multi-select dropdown.
   */
  selectedItemMulti: string;

  /**
   * Selected item from the multi-select dropdown (alternative property).
   */
  selectedItemMulti1: string;

  constructor() {
    // Initialize cities list
    this.cities = [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ];

    // Initialize countries list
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

    // Initialize countries list with one item disabled
    this.countriesDisabledItem = [
      { name: 'Australia', code: 'AU', disabled: true },
      ...this.countries,
    ];

    // Set the initial selected item for the multi-select dropdown
    this.selectedItemMulti1 = this.countries[0].name;
  }
}