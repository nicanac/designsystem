import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { SearchBarComponent } from '../../../../../infrabel-components-angular/src/public-api';
import {AutoCompleteCompleteEvent, AutoCompleteModule} from "primeng/autocomplete";
import {FormsModule} from "@angular/forms";
import {ButtonModule} from "primeng/button";

@Component({
  selector: 'demo-search-bar-big',
  standalone: true,
  imports: [DemoPageTitleComponent, SearchBarComponent, AutoCompleteModule, FormsModule, ButtonModule],
  templateUrl: './search-bar-big.component.html',
  styleUrl: './search-bar-big.component.scss',
})
export class SearchBarBigComponent {
  dataToFilter = ['Argentina', 'Belgium', 'China', 'Djibouti',
    'Ethiopia', 'France', 'Gibraltar', 'Honduras', 'Isle of Man',
    'Jordan', 'Korea', 'Lebanon', 'Morocco', 'Namibia', 'Oman',
    'Portugal', 'Qatar', 'Reunion', 'Spain', 'Thailand', 'Uruguay',
     'Vanuatu', 'Wallis and Futuna', 'Yemen', 'Zimbabwe'];

  textOutput = '';
  selectedItem: string;
  suggestions: string[];

  select(item: any) {
    this.textOutput = item;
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

