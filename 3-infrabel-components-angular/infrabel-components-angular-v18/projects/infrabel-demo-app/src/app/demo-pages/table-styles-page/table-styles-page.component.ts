import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageService } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { Button, ButtonDirective } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { TableModule } from 'primeng/table';

interface User {
  prod: string;
  stat: string;
  loc: string;
  user: string;
  act: string;
  time: string;
  image: string;
}
enum Severity {
  Error = 'error',
  Success = 'success',
  Warning = 'warning',
  Pending = 'pending',
  Info = 'info',
}

@Component({
  selector: 'table-styles-page',
  standalone: true,
  imports: [
    AvatarModule,
    Button,
    ButtonDirective,
    ChipModule,
    CommonModule,
    TableModule,
  ],
  providers: [MessageService],
  templateUrl: './table-styles-page.component.html',
  styleUrl: './table-styles-page.component.scss'
})



export class TableStylesPageComponent {
  loading: boolean;

  users = [
    {
      prod: 'Brussels',
      stat: 'New',
      loc: 'Brussels',
      user: 'User 1',
      image: './assets/images/avatar-picture.png',
      type: 'default',
    },
    {
      prod: 'Brussels',
      stat: 'Error',
      loc: 'Brussels',
      user: 'User 2',
      image: './assets/images/avatar-picture.png',
      type: 'default',
    },
    {
      prod: 'Brussels',
      stat: 'Warning',
      loc: 'Brussels',
      user: 'User 3',
      image: './assets/images/avatar-picture.png',
      type: 'default',
    },
    {
      prod: 'Johannesbourg',
      stat: 'Success',
      loc: 'Brussels',
      user: 'User 4',
      image: './assets/images/avatar-picture.png',
      type: 'default',
    },
    {
      prod: 'Johannesbourg',
      stat: 'Pending',
      loc: 'Brussels',
      user: 'User 5',
      image: './assets/images/avatar-picture.png',
      type: 'default',
    },
    {
      prod: 'Kinshasa',
      stat: 'Success',
      loc: 'Brussels',
      user: 'User 6',
      image: './assets/images/avatar-picture.png',
      type: 'error',
    },
    {
      prod: 'Kinshasa',
      stat: 'New',
      loc: 'Brussels',
      user: 'User 7',
      image: './assets/images/avatar-picture.png',
      type: 'default',
    },
    {
      prod: 'Montreal',
      stat: 'Error',
      loc: 'Brussels',
      user: 'User 8',
      image: './assets/images/avatar-picture.png',
      type: 'default',
    },
  ];

  cols = [
    { field: 'prod', header: 'Product' },
    { field: 'stat', header: 'Status' },
    { field: 'loc', header: 'Location' },
    { field: 'time', header: 'Time' },
    { field: 'user', header: 'Participants' },
    { field: 'stat2', header: 'Status' },
    { field: 'loc2', header: 'Location' },
    { field: 'time2', header: 'Time' },
    { field: 'user2', header: 'Participants' },
    { field: 'act', header: 'Action' },
  ];

  product_data = [
    {
      field: 'Max Train length (m)',
      iconClass: 'fa fa-icons',
      value: '1500 M',
    },
    {
      field: 'Max Train length (m)',
      iconClass: 'fa fa-icons',
      value: '1500 M',
    },
    {
      field: 'Max length carriages (m)',
      iconClass: 'fa fa-icons',
      value: '750 M',
    },
    { field: 'Highest plan speed', iconClass: 'fa fa-icons', value: '-' },

    { field: 'Others criteria', iconClass: 'fa fa-icons', value: '1500 M' },
    { field: 'Others criteria', iconClass: 'fa fa-icons', value: '1500 M' },
    { field: 'Line', iconClass: 'fa fa-icons', value: '12' },
    {
      field: 'Maxweight carriages (t)',
      iconClass: 'fa fa-icons',
      value: '2500 T',
    },

    { field: 'Max profile', iconClass: 'fa fa-icons', value: 'M' },
    { field: 'Reference Loco', iconClass: 'fa fa-icons', value: '600' },
    { field: 'Min brake weight percent', iconClass: 'fa fa-icons', value: 'G' },
    { field: 'Others criteria', iconClass: 'fa fa-icons', value: 'M' },

    { field: 'Others criteria', iconClass: 'fa fa-icons', value: '600' },
    { field: 'Index', iconClass: 'fa fa-icons', value: 'G90B' },
  ];

  selectedUser!: User;

  constructor(private messageService: MessageService) {
    this.loading = false;
  }

  getSeverity(status: string): string {
    const classMap: { [key: string]: Severity } = {
      Error: Severity.Error,
      Success: Severity.Success,
      Warning: Severity.Warning,
      Pending: Severity.Pending,
    };
    return classMap[status] || Severity.Info;
  }

  onRowSelect(event: any) {
    this.messageService.add({
      severity: 'info',
      summary: 'User Selected',
      detail: event.data.name,
    });
  }

  onRowUnselect(event: any) {
    this.messageService.add({
      severity: 'info',
      summary: 'User Unselected',
      detail: event.data.name,
    });
  }
}

