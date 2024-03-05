import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import {SearchBarComponent} from "@infrabel/infrabel-components-angular/src/lib/search-bar/search-bar.component";

@Component({
  selector: 'demo-search-bar-big',
  standalone: true,
  imports: [DemoPageTitleComponent, SearchBarComponent],
  templateUrl: './search-bar-big.component.html',
  styleUrl: './search-bar-big.component.scss'
})
export class SearchBarBigComponent {

  country = ['Argentina', 'Belgium', 'France', 'Morocco', 'Portugal', 'Spain'];

  textOutput= '';

  newItemSelected(item: string){
    this.textOutput = item;
  }

  onClickAutoCompleteButton(event: any){
    window.location.href= 'https://www.infrabel.be/nl';
  }

}
