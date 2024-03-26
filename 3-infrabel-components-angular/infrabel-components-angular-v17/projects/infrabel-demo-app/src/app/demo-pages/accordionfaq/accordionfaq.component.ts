import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { AccordionModule } from 'primeng/accordion';
import { TagModule } from 'primeng/tag';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { LabelTextDirective, PositionDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';

interface ListElement {
  name: string;
  code: string;
  disabled?: boolean;
}

@Component({
  selector: 'demo-accordionfaq',
  standalone: true,
  imports: [FormsModule, CommonModule, DemoPageTitleComponent, AccordionModule, TagModule, BadgeModule,ButtonModule,LabelTextDirective,InputTextModule,PositionDirective,DropdownModule],
  templateUrl: './accordionfaq.component.html',
  styleUrl: './accordionfaq.component.scss'
})

export class AccordionFAQComponent {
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
