import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import {AvatarModule} from 'primeng/avatar';
import { CheckboxModule } from 'primeng/checkbox';

@Component({
  selector: 'demo-list',
  standalone: true,
  imports: [CommonModule,
            DemoPageTitleComponent,
            CheckboxModule,
            AvatarModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  items = Array.from({ length: 5 }, (_, i) => ({ label: 'Item', value: i }));
  remove = Array.from({ length: 5 }, (_, i) => ({ label: 'Item', value: i }));

  deleteItem(nb: any){
    for(let i = 0; i < this.remove.length; ++i){
      if (this.remove[i].value === nb) {
          this.remove.splice(i,1);
      }
    }
  };
}