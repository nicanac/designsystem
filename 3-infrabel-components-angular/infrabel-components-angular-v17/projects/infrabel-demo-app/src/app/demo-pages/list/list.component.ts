import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import {AvatarModule} from 'primeng/avatar';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'demo-list',
  standalone: true,
  imports: [CommonModule,
            DemoPageTitleComponent,
            CheckboxModule,
            AvatarModule,
            ButtonModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  items = Array.from({ length: 5 }, (_, i) => ({ label: 'Item', value: i }));
  removeItems = Array.from({ length: 5 }, (_, i) => ({ label: 'Item', value: i }));
  removeItems2 = Array.from({ length: 5 }, (_, i) => ({ label: 'Item', value: i }));
  removeItems3 = Array.from({ length: 5 }, (_, i) => ({ label: 'Item', value: i }));

  deleteItem(item: any): void{
    const index = this.removeItems.findIndex(i => i.value === item.value);
    console.log(index);
    this.removeItems.splice(index, 1);
  };
}