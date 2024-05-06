import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import {
  LabelTextDirective,
  PositionDirective,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

interface ListElement {
  name: string;
  code: string;
  disabled?: boolean;
}

@Component({
  selector: 'demo-accordion',
  standalone: true,
  imports: [
    FormsModule,
    DemoPageTitleComponent,
    AccordionModule,
    ChipModule,
    ButtonModule,
    LabelTextDirective,
    InputTextModule,
    PositionDirective,
    DropdownModule,
    CheckboxModule,
  ],
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss',
})
export class AccordionComponent {
  simpleCheckbox = true;

  cities: ListElement[];
  selectedCity1: ListElement;
  constructor() {
    this.cities = [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ];
  }
}

