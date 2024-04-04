import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { AccordionModule } from 'primeng/accordion';
import { ChipModule } from 'primeng/chip';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { LabelTextDirective, PositionDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { CheckboxModule } from 'primeng/checkbox';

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
    CommonModule,
    DemoPageTitleComponent,
    AccordionModule,
    ChipModule,
    BadgeModule,
    ButtonModule,
    LabelTextDirective,
    InputTextModule,
    PositionDirective,
    DropdownModule,
    CheckboxModule],
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss'
})

export class AccordionComponent {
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
