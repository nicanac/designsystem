import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { Button } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import {
  LabelTextDirective,
  OverlayDirective,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { HttpClient } from '@angular/common/http';
import { ShowSourceAccordionComponent } from 'src/app/demo-page-source-component/demo-page-source.component';


/**
 * Interface representing a list element with a name, code, and optional disabled property.
 */
interface ListElement {
  name: string;
  code: string;
  disabled?: boolean;
}

/**
 * AccordionComponent is a component that demonstrates the usage of PrimeNG's Accordion module.
 * It includes a checkbox, dropdown, and a list of cities.
 */
@Component({
  selector: 'demo-accordion',
  standalone: true,
  imports: [
    FormsModule,
    DemoPageTitleComponent,
    AccordionModule,
    ChipModule,
    Button,
    LabelTextDirective,
    InputTextModule,
    OverlayDirective,
    DropdownModule,
    CheckboxModule,
    ShowSourceAccordionComponent
  ],
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss',
})
export class AccordionComponent {
  simpleCheckbox = true;

  /**
   * List of cities to populate the dropdown.
   */
  cities: ListElement[];

  /**
   * Selected city from the dropdown.
   */
  selectedCity1: ListElement;

  constructor(private http: HttpClient) {
    this.cities = [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ];
  }
}