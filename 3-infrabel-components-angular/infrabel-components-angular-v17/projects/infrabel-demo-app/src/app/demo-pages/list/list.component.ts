import { Component } from '@angular/core';
import { ListboxModule } from 'primeng/listbox';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule  } from '@angular/forms';
import { MultiSelectModule } from 'primeng/multiselect';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import {AvatarModule} from 'primeng/avatar';

@Component({
  selector: 'demo-list',
  standalone: true,
  imports: [CommonModule,
            MultiSelectModule,
            FormsModule,
            ReactiveFormsModule,
            ListboxModule,
            DemoPageTitleComponent,
            AvatarModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  items = Array.from({ length: 10 }, (_, i) => ({ label: 'Item', value: i }));
}

