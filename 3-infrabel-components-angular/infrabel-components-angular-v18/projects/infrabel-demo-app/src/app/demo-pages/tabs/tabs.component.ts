import { TabViewModule } from 'primeng/tabview';
import { NgTemplateOutlet } from '@angular/common';
import { BadgeModule } from 'primeng/badge';
import { ChipModule } from 'primeng/chip';
import { Component, ViewChildren, TemplateRef, QueryList } from '@angular/core';
import {
  AddTabDirective,
  TabViewDirective,
  Tag,
  TagSetEditComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';
/**
 * TabsComponent is a component that demonstrates the usage of PrimeNG's TabViewModule.
 * Different states and styles of tabs are implemented such as the standard dynamic
 * tabs, tab disabled state, multiple tabs with a scroll option to display the complete list,
 * tabs with icons, delete option, tags in the name and a function to dynamically add a tab.
 */

@Component({
  selector: 'demo-tabs',
  standalone: true,
  imports: [
    TabViewModule,
    BadgeModule,
    TagSetEditComponent,
    NgTemplateOutlet,
    AddTabDirective,
    ChipModule,
    TabViewDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss',
})
export class TabsComponent {
  @ViewChildren(TemplateRef) templates: QueryList<TemplateRef<Object>>;
  /**
   * The index is used for adding new tabs dynamically
   */
  index = 0;
  /**
   * @ignore
   */
  singleDemo: Tag[] = [{ label: 'Technician', icon: null, disabled: false }];
  /**
   * Example of a simple tab array
   */
  defaultTabs: any = [
    {
      header: 'Tab 1',
      content: 'Default content 1',
    },
    {
      header: 'Tab2',
      content: 'Default content 2',
    },
    {
      header: 'Tab 3',
      content: 'Default content 3',
    },
  ];
  /**
   * Example of a simple tab array used for the dynamic add feature
   */
  tabs: any = [
    {
      header: 'Tab 1',
      content: 'Default content 1',
    },
    {
      header: 'Tab2',
      content: 'Default content 2',
    },
    {
      header: 'Tab 3',
      content: 'Default content 3',
    },
  ];

  lastIndex = this.tabs.length;

  /**
   * Dynamically adds a new tab to the tabs array
   */
  addTab() {
    this.tabs.push({
      header: 'Added Tab' + this.lastIndex++,
      content: 'Default content ' + this.lastIndex,
      template: this.templates.toArray()[Math.random() >= 0.5 ? 1 : 0],
    });
    setTimeout(() => {
      this.index = this.tabs.length - 1;
    }, 0);
  }

  /**
   * Used to remove the last added tab when leaving the demo page
   * @ignore
   * @param event
   */
  handleClose(event: any) {
    this.tabs.splice(event.index, 1);
    this.index = this.tabs.length;
  }
}

