import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';

interface Item{
  title: String;
  content: String;
  icon?: String;
  secondIcon: String;
}
@Component({
  selector: 'tile',
  standalone: true,
  imports: [DemoPageTitleComponent,PanelModule, CardModule],
  templateUrl: './tile.component.html',
  styleUrl: './tile.component.scss'
})

export class TileComponent {

  item: Item= {title : 'This is a title',
  content : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  icon : 'fa fa-house-blank',
  secondIcon : 'fa-regular fa-check'};
}

