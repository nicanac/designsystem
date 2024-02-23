import {Component, EventEmitter, Input, OnInit, Output, SimpleChange} from '@angular/core';
import {AutoCompleteCompleteEvent, AutoCompleteModule} from "primeng/autocomplete";
import {FormsModule} from "@angular/forms";
import {ButtonModule} from "primeng/button";

@Component({
  selector: 'inf-search-bar',
  standalone: true,
  imports: [
    AutoCompleteModule,
    FormsModule,
    ButtonModule
  ],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss'
})
export class SearchBarComponent{


  @Input() set data(val: string[]) {
    this.dataToFilter = val;
  }

  @Output() newItemEvent = new EventEmitter<string>();

  @Output() onClickEvent = new EventEmitter<any>();


  items: any[] | undefined;

  selectedItem: string;

  suggestions: string[];

  dataToFilter: string[];

  search(event: AutoCompleteCompleteEvent){
    let filtered: any[] = [];
    let query = event.query;

    for (let i = 0; i < (this.dataToFilter as any[])?.length; i++) {
      let country = (this.dataToFilter as any[])[i];
      if (country.toLowerCase().indexOf(query.toLowerCase()) == 0) {
        filtered.push(country);
      }
    }

    this.suggestions = filtered;
  }

  onSelectItem() {
    this.newItemEvent.emit(this.selectedItem);
  }

  onClick(){
    this.onClickEvent.emit();
  }

}
