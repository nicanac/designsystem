import { Component } from '@angular/core';
import { FilterMatchMode, FilterService, MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { MultiSelect, MultiSelectModule } from 'primeng/multiselect';
import { DropdownModule } from 'primeng/dropdown';
import { AvatarModule } from 'primeng/avatar';
import { ChipModule } from 'primeng/chip';
import { TooltipModule } from 'primeng/tooltip';

import {
  OverlayDirective,
  TableFilterComponent,
  FilterDirective,
  TableHeaderComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { DividerModule } from 'primeng/divider';
import { JsonPipe } from '@angular/common';
import { TranslocoDirective, TranslocoPipe } from '@jsverse/transloco';
import { InputTextModule } from 'primeng/inputtext';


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
  selector: 'table-filter-page',
  standalone: true,
  templateUrl: './table-filter-page.component.html',
  styleUrls: ['./table-filter-page.component.scss'],
  imports: [
    TableModule,
    FormsModule,
    ButtonModule,
    TagModule,
    MultiSelectModule,
    DropdownModule,
    AvatarModule,
    ChipModule,
    DividerModule,
    JsonPipe,
    FilterDirective,
    OverlayDirective,
    TooltipModule,
    DemoPageTitleComponent,
    TableFilterComponent,
    TranslocoDirective,
    InputTextModule,
    TranslocoPipe,
    TableHeaderComponent
  ],
  providers: [MessageService, FilterService],
})
export class TableFilterPageComponent {
  loading: boolean;
  public matchMode = FilterMatchMode;
  users = [
    {
      id: 1,
      prod: 'Brussels',
      stat: 'New',
      loc: 'Brussels',
      user: 'User 1',
      time: '11:37',
      image: './assets/images/avatar-picture.png',
    },
    {
      id: 2,
      prod: 'Brussels',
      stat: 'Error',
      loc: 'Brussels',
      user: 'User 2',
      time: '11:37',
      image: './assets/images/avatar-picture.png',
    },
    {
      id: 3,
      prod: 'Brussels',
      stat: 'Warning',
      loc: 'Brussels',
      user: 'User 3',
      time: '11:37',
      image: './assets/images/avatar-picture.png',
    },
    {
      id: 4,
      prod: 'Johannesbourg',
      stat: 'Success',
      loc: 'Brussels',
      user: 'User 4',
      time: '11:37',
      image: './assets/images/avatar-picture.png',
    },
    {
      id: 5,
      prod: 'Johannesbourg',
      stat: 'Pending',
      loc: 'Brussels',
      user: 'User 5',
      time: '11:37',
      image: './assets/images/avatar-picture.png',
    },
    {
      id: 6,
      prod: 'Kinshasa',
      stat: 'Success',
      loc: 'Brussels',
      user: 'User 6',
      time: '11:37',
      image: './assets/images/avatar-picture.png',
    },
    {
      id: 7,
      prod: 'Kinshasa',
      stat: 'New',
      loc: 'Brussels',
      user: 'User 7',
      time: '11:37',
      image: './assets/images/avatar-picture.png',
    },
    {
      id: 8,
      prod: 'Montreal',
      stat: 'Error',
      loc: 'Brussels',
      user: 'User 8',
      time: '11:37',
      image: './assets/images/avatar-picture.png',
    },
    {
      id: 9,
      prod: 'Antwerpen',
      stat: 'New',
      loc: 'Antwerpen',
      user: 'User 1',
      time: '11:37',
      image: './assets/images/avatar-picture.png',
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

  public prodOptions = [...new Set(this.users.map((user) => user.prod))];

  public statOptions = [...new Set(this.users.map((user) => user.stat))];
  public locOptions = [...new Set(this.users.map((user) => user.loc))];
  public imageOptions = [...new Set(this.users.map((user) => user.image))];
  public userOptions = [...new Set(this.users.map((user) => user.user))];

  selectedUser!: User;

  constructor(
    private messageService: MessageService,
    private filterService: FilterService,
  ) {
    this.loading = false;
    this.filterService.register(
      'matchesAny',
      (value: string, filter: string[]): boolean => {
        if (filter === undefined || filter === null || filter.length === 0) {
          return true;
        }
        if (value === undefined || value === null) {
          return false;
        }
        return filter[0].includes(value);
      },
    );
  }

  getSeverity(status: string): string | undefined {
    const classMap: { [key: string]: string } = {
      Error: 'error',
      Success: 'success',
      Warning: 'warning',
      Pending: 'pending',
    };

    return classMap[status] || 'info';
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
  public generateLabel(selection: any[], field: string): string {
    console.log(JSON.stringify(selection, null, 2));
    if (!selection || selection.length === 0) {
      return '';
    }
    const val = Object.entries<string>(selection[0]).find(
      (f: [string, string]) => f[0] === field,
    );
    const prefix = val ? val[1] : '';
    return prefix + (selection.length > 1 ? ' ,...' : '');
  }
  public onFilterChange(event: any) {
    console.log(
      'filter changed to:',
      event.map((e: any) => e.user),
    );
  }
  public callFilter(callback: any, event: any, field: string) {
    console.log('event: ', event);
    callback(event.map((e: any) => e[field]));
  }

  public generateLabel2(selection: any[], multiselect: MultiSelect): string {
    if (!selection || selection.length === 0) {
      return multiselect.placeholder();
    }
    const val = selection;
    const prefix = val ? val[0] : '';
    return prefix + (selection.length > 1 ? ' ,...' : '');
  }
}

