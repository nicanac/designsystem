import { Component } from '@angular/core';
import { ListboxModule } from 'primeng/listbox';
import { CommonModule } from '@angular/common';
import { FormsModule, FormControl, FormGroup, ReactiveFormsModule  } from '@angular/forms';
import { MultiSelectModule } from 'primeng/multiselect';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import {AvatarModule} from 'primeng/avatar';

interface City {
  name: string;
  code: string;
}

interface Country {
  name: string;
  code: string;
}

@Component({
  selector: 'listbox',
  standalone: true,
  imports: [CommonModule,
            MultiSelectModule,
            FormsModule,
            ReactiveFormsModule,
            ListboxModule,
            DemoPageTitleComponent,
            AvatarModule],
  templateUrl: './listbox.component.html',
  styleUrl: './listbox.component.scss',
})
export class ListboxComponent {
  cities!: City[];

  citiesRemove!: City[];

  countries!: Country[];

  items = Array.from({ length: 10 }, (_, i) => ({ label: `Item${i}`, value: i }));
  remove = Array.from({ length: 5 }, (_, i) => ({ label: 'Item', value: i }));

  selectedCity!: City;

  selectedCountry!: Country;

  selectedItems!: any[];

  selectAll = false;

  formGroup!: FormGroup;

  constructor() {
    this.cities = [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ];

    this.citiesRemove = [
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

    this.formGroup = new FormGroup({
      selectedCity: new FormControl<City | null>(null),
      selectedCountry: new FormControl<Country | null>(null)
    });

  }

  onSelectAllChange(event: any) {
    this.selectedItems = event.checked ? [...this.items] : [];
    this.selectAll = event.checked;
    event.updateModel(this.selectedItems, event.originalEvent);
  }

  onChange(event: any) {
      const { originalEvent, value } = event;
      if(value) this.selectAll = value.length === this.items.length;
  }

  deleteItem(item: any): void{
    const index = this.citiesRemove.findIndex(i => i.name === item.name);
    console.log(index);
    this.citiesRemove.splice(index, 1);
  };

}

