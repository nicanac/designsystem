import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { IconComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

interface Item{
  title: string;
  content: string;
  icon?: string;
}

@Component({
  selector: 'button-placeholder-page',
  standalone: true,
  imports: [Button, DemoPageSourceComponent, CardModule, IconComponent],
  templateUrl: './button-placeholder-page.component.html',
  styleUrl: './button-placeholder-page.component.scss'
})
export class ButtonPlaceholderPageComponent {
  item: Item= {title : 'This is a title',
  content : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  icon : 'fa fa-house-blank' 
  }
}
