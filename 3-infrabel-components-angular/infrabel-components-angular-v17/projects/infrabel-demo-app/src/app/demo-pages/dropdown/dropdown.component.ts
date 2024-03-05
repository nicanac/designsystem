import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SelectItemGroup, SelectItem, MenuItem } from 'primeng/api';
import { DropdownModule } from 'primeng/dropdown';
import { InputSwitchModule } from 'primeng/inputswitch';
import { SkeletonModule } from 'primeng/skeleton';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { LabelTextDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { MultiSelectModule } from 'primeng/multiselect';

interface City {
  name: string,
  code: string
}
@Component({
  selector: 'demo-dropdown',
  standalone: true,
  imports: [FormsModule,CommonModule ,DropdownModule,SkeletonModule,TieredMenuModule,InputSwitchModule, LabelTextDirective,MultiSelectModule ],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss'
})
export class DropdownComponent {
  cities: City[];

  selectedCity1: City;

  selectedCity2: City;

  selectedCity3: string;

  selectedCountry: City;

  countries: any[];

  groupedCities: SelectItemGroup[];

  items: SelectItem[];

  lazyItems: SelectItem[];

  selectedItem1: string;

  selectedItem2: string;

  loading: boolean = false;

  loadLazyTimeout: any;
  itemsm: MenuItem[] | undefined;
  constructor( private http: HttpClient,private router: Router ) {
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
      this.itemsm = [
        {
          label: 'Router',
          icon: 'pi pi-check',
          items: [
            {
              label: 'Theming',
              route: '/theming',
            },
            {
              label: 'Colors',
              route: '/colors',
            },
          ],
        },
        {
          label: 'Input Switch',
          icon: 'pi pi-home',
          items: [
            {
              label: 'Input',
            },
            {
              label: 'Input',
            },
          ],
        },
      ];
      this.lazyItems = Array.from({ length: 100000 });
  }

  onLazyLoad(event: { first: any; last: any; }) {
      this.loading = true;

      if (this.loadLazyTimeout) {
          clearTimeout(this.loadLazyTimeout);
      }

      //imitate delay of a backend call
      this.loadLazyTimeout = setTimeout(() => {
          const { first, last } = event;
          const lazyItems = [...this.lazyItems];

          for (let i = first; i < last; i++) {
              lazyItems[i] = { label: `Item #${i}`, value: i };
          }

          this.lazyItems = lazyItems;
          this.loading = false;
      }, Math.random() * 1000 + 250);
  }
}
