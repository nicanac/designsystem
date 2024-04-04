import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown'; 
import { MultiSelectModule } from 'primeng/multiselect';
import { ToastModule } from 'primeng/toast';
import { TagModule } from 'primeng/tag';
import { MessageService } from 'primeng/api';
import {AvatarModule} from 'primeng/avatar';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { ChipModule } from 'primeng/chip';
import { TooltipDirective } from '../../../../../infrabel-components-angular/src/public-api';

interface User {
  prod: string;
  stat: string;
  loc: string;
  user: string;
  act: string;
  time: string;
  image: string;
}

@Component({
  selector: 'demo-table',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    TableModule,
    FormsModule,
    ButtonModule,
    ToastModule,
    TagModule,
    MultiSelectModule,
    DropdownModule,
    AvatarModule,
    CommonModule,
    ChipModule,
    TooltipDirective
  ],
  providers: [MessageService],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent {
  loading: boolean;

  users = [
      { prod: 'Brussels', stat: 'New', loc: 'Brussels', user: 'User 1', image:'https://cdn2.iconfinder.com/data/icons/devices-148/512/Airpod-1024.png' },
      { prod: 'Brussels', stat: 'Error', loc: 'Brussels', user: 'User 2', image: 'https://cdn2.iconfinder.com/data/icons/basic-thin-line-color/21/18-512.png' },
      { prod: 'Brussels', stat: 'Warning', loc: 'Brussels', user: 'User 3', image:'https://cdn-icons-png.flaticon.com/512/12248/12248969.png' },
      { prod: 'Johannesbourg', stat: 'Success', loc: 'Brussels', user: 'User 4', image:'https://jetinternational.com/wp-content/uploads/2016/11/icon.png' },
      { prod: 'Johannesbourg', stat: 'Pending', loc: 'Brussels', user: 'User 5', image:'https://cdn2.iconfinder.com/data/icons/basic-thin-line-color/21/18-512.png' },
      { prod: 'Kinshasa', stat: 'Success', loc: 'Brussels', user: 'User 6', image:'https://a2i2.com/wp-content/uploads/2019/03/blue_books_icon.png' },
      { prod: 'Kinshasa', stat: 'New', loc: 'Brussels', user: 'User 7', image:'https://jetinternational.com/wp-content/uploads/2016/11/icon.png' },
      { prod: 'Montreal', stat: 'Error', loc: 'Brussels', user: 'User 8', image:'https://cdn-icons-png.flaticon.com/512/12248/12248969.png' },
    ];
  
    cols = [
      { field: 'prod', header: 'Product' },
      { field: 'stat', header: 'Status' },
      { field: 'loc', header: 'Location' },
      { field: 'time', header: 'Time' },
      { field: 'user', header: 'Participants' },
      { field: 'act', header: 'Action' },
    ];

    selectedUser!: User;

    constructor(private messageService: MessageService) {
      this.loading = false;
    }

    getSeverity(status: string): string {
      const classMap: { [key: string]: string } = {
        Error: 'error',
        Success: 'success',
        Warning: 'warning',
        Pending: 'pending',
      };
  
      return classMap[status] || 'info';
    }

  onRowSelect(event: any) {
      this.messageService.add({ severity: 'info', summary: 'User Selected', detail: event.data.name });
  }

  onRowUnselect(event: any) {
      this.messageService.add({ severity: 'info', summary: 'User Unselected', detail: event.data.name });
  }
}

