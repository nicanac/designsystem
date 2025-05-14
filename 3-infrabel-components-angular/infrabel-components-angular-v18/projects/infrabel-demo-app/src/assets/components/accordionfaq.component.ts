import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { Button } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { LabelTextDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { TranslocoDirective } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

/** 
 * The `interface ListElement` is defining a structure for objects that will be used in the `cities`
* array within the `AccordionFAQComponent` class. It specifies that each object in the `cities` array
* should have properties `name` and `code` of type string. Additionally, it includes an optional
* property `disabled` of type boolean. This interface helps enforce a specific shape for the objects
* stored in the `cities` array, making it easier to work with and ensuring consistency in the data
* structure used within the component. 
* */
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
    Button,
    LabelTextDirective,
    InputTextModule,
    DropdownModule,
    TranslocoDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './accordionfaq.component.html',
  styleUrl: './accordionfaq.component.scss',
})
export class AccordionFAQComponent {
  cities: ListElement[];
  selectedCity1: ListElement;
/**
 * This constructor initializes an array of city objects with name and code properties.
 */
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

