import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TableModule, Table } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown'; 
import { TagModule } from 'primeng/tag';
import { MessageService } from 'primeng/api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

interface User {
  prod: string;
  stat: string;
  loc: string;
  user: string;
  act: string;
  time: string;
}

@Component({
  selector: 'demo-table',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    TableModule,
    FormsModule,
    ButtonModule,
    TagModule,
    DropdownModule,
    CommonModule,
  ],
  providers: [MessageService],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent {
  loading: boolean;

  activityValues: number[] = [0, 100];

  users = [
      { prod: 'Brussels', stat: 'New', loc: 'Brussels', user: 'User_1' },
      { prod: 'Brussels', stat: 'Error', loc: 'Brussels', user: 'User_2' },
      { prod: 'Brussels', stat: 'Pending', loc: 'Brussels', user: 'User_3' },
      { prod: 'Johannesbourg', stat: 'Sucess', loc: 'Brussels', user: 'User_4' },
      { prod: 'Johannesbourg', stat: 'Pending', loc: 'Brussels', user: 'User_5' },
      { prod: 'Kinshasa', stat: 'Success', loc: 'Brussels', user: 'User_6' },
      { prod: 'Kinshasa', stat: 'New', loc: 'Brussels', user: 'User_7' },
      { prod: 'Montreal', stat: 'Error', loc: 'Brussels', user: 'User_8' },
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

    clear(table: Table) {
      table.clear();
    }

    getSeverity(status: string) {
      switch (status) {
        case 'Error':
          return 'danger';

        case 'Success':
          return 'success';

        case 'Pending':
          return 'warning';

        case 'New':
          return null;

        default :
          return null;
      }
  }

  onRowSelect(event: any) {
      this.messageService.add({ severity: 'info', summary: 'Product Selected', detail: event.data.name });
  }

  onRowUnselect(event: any) {
      this.messageService.add({ severity: 'info', summary: 'Product Unselected', detail: event.data.name });
  }
}

