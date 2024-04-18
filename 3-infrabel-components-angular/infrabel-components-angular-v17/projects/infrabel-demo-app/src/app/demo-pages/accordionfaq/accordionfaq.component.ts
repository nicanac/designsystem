import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { LabelTextDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { TranslateModule } from '@ngx-translate/core';

interface ListElement {
  name: string;
  code: string;
  disabled?: boolean;
}

@Component({
  selector: 'demo-accordionfaq',
  standalone: true,
  imports: [
    FormsModule,
    DemoPageTitleComponent,
    AccordionModule,
    ButtonModule,
    LabelTextDirective,
    InputTextModule,
    DropdownModule,
    TranslateModule,
  ],
  templateUrl: './accordionfaq.component.html',
  styleUrl: './accordionfaq.component.scss',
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

