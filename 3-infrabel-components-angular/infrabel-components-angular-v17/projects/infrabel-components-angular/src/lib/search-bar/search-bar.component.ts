import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  AutoCompleteCompleteEvent,
  AutoCompleteModule,
} from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'inf-search-bar',
  standalone: true,
  imports: [AutoCompleteModule, FormsModule, ButtonModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
})
export class SearchBarComponent {
  @Output() newItemEvent = new EventEmitter<string>();

  @Output() onClickEvent = new EventEmitter<any>();

  items: any[];
  selectedItem: string;
  suggestions: string[];
  dataToFilter: string[];
  isSmallSearchBar: boolean = false;

  @Input() set data(val: string[]) {
    this.dataToFilter = val;
  }

  @Input() set isSmall(val: boolean) {
    this.isSmallSearchBar = val;
  }

  search(event: AutoCompleteCompleteEvent) {
    const filtered: any[] = [];
    const query = event.query;

    for (let i = 0; i < (this.dataToFilter as any[])?.length; i++) {
      const country = (this.dataToFilter as any[])[i];
      if (country.toLowerCase().indexOf(query.toLowerCase()) === 0) {
        filtered.push(country);
      }
    }

    this.suggestions = filtered;
  }

  onSelectItem() {
    this.newItemEvent.emit(this.selectedItem);
  }

  onClick() {
    this.onClickEvent.emit();
  }
}

