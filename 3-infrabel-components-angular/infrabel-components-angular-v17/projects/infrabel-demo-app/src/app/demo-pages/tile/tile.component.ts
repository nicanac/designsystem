import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { DataViewModule } from 'primeng/dataview';

@Component({
  selector: 'tile',
  standalone: true,
  imports: [DemoPageTitleComponent,DataViewModule],
  templateUrl: './tile.component.html',
  styleUrl: './tile.component.scss'
})

interface Item{
  title : String;
  content : String;
  icon? : String;
  secondIcon: String;
}
export class TileComponent {

  myitem: Item= {title : 'This is a title',
  content : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  icon : 'fa-regular fa-user',
  secondIcon : 'fa-regular fa-check'}

}
