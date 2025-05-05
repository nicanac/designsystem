import { Component } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { Button } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-list',
  standalone: true,
  imports: [DemoPageTitleComponent, CheckboxModule, AvatarModule, Button, DemoPageSourceComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  items = Array.from({ length: 5 }, (_, i) => ({ label: 'Item', value: i }));
  removeItems = Array.from({ length: 5 }, (_, i) => ({
    label: 'Item',
    value: i,
  }));
  removeItems2 = Array.from({ length: 5 }, (_, i) => ({
    label: 'Item',
    value: i,
  }));
  removeItems3 = Array.from({ length: 5 }, (_, i) => ({
    label: 'Item',
    value: i,
  }));

  deleteItem(item: any, list: any): void {
    interface ListItem {
      value: number;
    }

    const index = list.findIndex((i: ListItem) => i.value === item.value);
    list.splice(index, 1);
  }
}

