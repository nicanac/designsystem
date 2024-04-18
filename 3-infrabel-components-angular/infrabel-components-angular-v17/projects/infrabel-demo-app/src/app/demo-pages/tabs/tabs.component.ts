import { TabViewModule } from 'primeng/tabview';
import { NgTemplateOutlet } from '@angular/common';
import { BadgeModule } from 'primeng/badge';
import { DynamicTabDirective } from '../../../../../infrabel-components-angular/src/lib/tabs-directives/tabs-nav-button-directive';
import { Tag } from '../../../../../infrabel-components-angular/src/lib/tag-set/tag';
import { TagSetEditComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { ChipModule } from 'primeng/chip';
import { Component, ViewChildren, TemplateRef, QueryList } from '@angular/core';
import { TabViewDirective } from '../../../../../infrabel-components-angular/src/lib/tabs-directives/tab-view-directive';

@Component({
  selector: 'demo-tabs',
  standalone: true,
  imports: [TabViewModule, BadgeModule, TagSetEditComponent, NgTemplateOutlet, DynamicTabDirective, ChipModule, TabViewDirective],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss',
})
export class TabsComponent {
  @ViewChildren(TemplateRef) templates: QueryList<TemplateRef<Object>>;
  index: number = 0;
  singleDemo: Tag[] = [{ label: 'Technician', icon: null, disabled: false }];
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

  addTab() {
    this.tabs.push({
      header: 'Added Tab' + this.lastIndex++,
      content: 'Default content ' + this.lastIndex,
      template: this.templates.toArray()[((Math.random() >= 0.5) ? 1 : 0)],
    },);
    setTimeout(() => {
      this.index = this.tabs.length - 1;
    }, 0);
  }

  handleClose(event: any) {
    this.tabs.splice(event.index, 1);
    this.index = this.tabs.length;
  }
}


