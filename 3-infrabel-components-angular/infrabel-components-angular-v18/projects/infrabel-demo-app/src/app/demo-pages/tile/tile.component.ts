import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { CardModule } from 'primeng/card';
import { IconComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

interface Item{
  title: string;
  content: string;
  icon?: string;
}
@Component({
  selector: 'demo-tile',
  standalone: true,
  imports: [DemoPageTitleComponent,CardModule, IconComponent, DemoPageSourceComponent],
  templateUrl: './tile.component.html',
  styleUrl: './tile.component.scss'
})

export class TileComponent {

  item: Item= {title : 'This is a title',
  content : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  icon : 'fa fa-house-blank' 
};
}

