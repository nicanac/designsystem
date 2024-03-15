import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import {AutoCompleteCompleteEvent, AutoCompleteModule} from "primeng/autocomplete";
import {FormsModule} from "@angular/forms";
import {ButtonModule} from "primeng/button";

@Component({
  selector: 'demo-search-bar-big',
  standalone: true,
  imports: [DemoPageTitleComponent, AutoCompleteModule, FormsModule, ButtonModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
})
export class SearchBarComponent {
  dataToFilter = ['Argentina', 'Belgium', 'China', 'Djibouti',
    'Ethiopia', 'France', 'Gibraltar', 'Honduras', 'Isle of Man',
    'Jordan', 'Korea', 'Lebanon', 'Morocco', 'Namibia', 'Oman',
    'Portugal', 'Qatar', 'Reunion', 'Spain', 'Switzerland', 'Serbia', 'Slovenia', 'Thailand', 'Uruguay',
     'Vanuatu', 'Wallis and Futuna', 'Yemen', 'Zimbabwe'];

  textOutput1 = '';
  textOutput2 = '';
  textOutput3 = '';
  textOutput4 = '';
  selectedItem1: string;
  selectedItem2: string;
  selectedItem3: string;
  selectedItem4: string;
  suggestions: string[];

  select(item: any) {
    if(item === this.selectedItem1)
      this.textOutput1 = item;
    if(item === this.selectedItem2)
      this.textOutput2 = item;
    if(item === this.selectedItem3)
      this.textOutput3 = item;
    if(item === this.selectedItem4)
      this.textOutput4 = item;
  }

  click(event: any) {
    window.location.href = 'https://www.infrabel.be/nl';
  }

  search(event: AutoCompleteCompleteEvent) {
    const filtered: any[] = [];
    const query = event.query;

    for (let i = 0; i < (this.dataToFilter as any[])?.length; i++) {
      const item = (this.dataToFilter as any[])[i];
      if (item.toLowerCase().indexOf(query.toLowerCase()) === 0) {
        filtered.push(item);
      }
    }

    this.suggestions = filtered;
  }

}

