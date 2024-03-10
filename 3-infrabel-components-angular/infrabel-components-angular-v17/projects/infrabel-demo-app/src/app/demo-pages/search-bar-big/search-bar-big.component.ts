import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { SearchBarComponent } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-search-bar-big',
  standalone: true,
  imports: [DemoPageTitleComponent, SearchBarComponent],
  templateUrl: './search-bar-big.component.html',
  styleUrl: './search-bar-big.component.scss',
})
export class SearchBarBigComponent {
  country = ['Argentina', 'Belgium', 'China', 'Djibouti',
    'Ethiopia', 'France', 'Gibraltar', 'Honduras', 'Isle of Man',
    'Jordan', 'Korea', 'Lebanon', 'Morocco', 'Namibia', 'Oman',
    'Portugal', 'Qatar', 'Reunion', 'Spain', 'Thailand', 'Uruguay',
     'Vanuatu', 'Wallis and Futuna', 'Yemen', 'Zimbabwe'];

  textOutput = '';

  newItemSelected(item: string) {
    this.textOutput = item;
  }

  onClickAutoCompleteButton(event: any) {
    window.location.href = 'https://www.infrabel.be/nl';
  }
}

