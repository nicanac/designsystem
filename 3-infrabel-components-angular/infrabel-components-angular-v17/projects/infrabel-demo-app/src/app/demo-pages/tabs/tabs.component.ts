import { Component } from '@angular/core';
import { TabViewModule } from 'primeng/tabview';
import { NgClass, NgFor } from '@angular/common';
import { BadgeModule } from 'primeng/badge';

@Component({
  selector: 'demo-tabs',
  standalone: true,
  imports: [TabViewModule, BadgeModule, NgFor, NgClass],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss'
})
export class TabsComponent {
  public tabs = [
    {
      header: 'Tab 1',
      content: 'Default content 1'
    },
    {
      header: 'Tab2',
      content: 'Default content 2'
    },
    {
      header: 'Tab 3',
      content: 'Default content 3'
    }
  ];

}
