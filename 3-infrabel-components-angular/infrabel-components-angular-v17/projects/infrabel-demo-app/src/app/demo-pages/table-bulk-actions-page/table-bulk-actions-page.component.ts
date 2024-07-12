import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MessageService, FilterService } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DividerModule } from 'primeng/divider';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelect, MultiSelectModule } from 'primeng/multiselect';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import {
  FilterDirective,
  InfTableActionComponent,
  InfTableActionItem,
  OverlayDirective,
  TableFilterComponent,
  TableHeaderComponent
} from '../../../../../infrabel-components-angular/src/public-api';
import { of } from 'rxjs';

@Component({
  selector: 'table-filter-page',
  standalone: true,
  templateUrl: './table-bulk-actions-page.component.html',
  styleUrls: ['./table-bulk-actions-page.component.scss'],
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
    TranslateModule,
    InfTableActionComponent,
    TableHeaderComponent
  ],
  providers: [MessageService, FilterService],
})
export class TableBulkActionsPageComponent {
  selectedUsers: any[];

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
  ];

  public prodOptions = [...new Set(this.users.map((user) => user.prod))];
  public statOptions = [...new Set(this.users.map((user) => user.stat))];
  public locOptions = [...new Set(this.users.map((user) => user.loc))];
  public imageOptions = [...new Set(this.users.map((user) => user.image))];
  public userOptions = [...new Set(this.users.map((user) => user.user))];

  bulkActions: InfTableActionItem[] = [
    {
      name: 'Edit',
      action: (items) => {
        console.log(items);
        return of(undefined);
      },
      icon: 'fa fa-edit',
    },
    {
      name: 'Move',
      action: () => of(undefined),
      icon: 'fa fa-arrow-from-left',
    },
    {
      name: 'Re-order',
      action: () => of(undefined),
      icon: 'fa fa-arrows-up-down-left-right',
      disabled: true,
    },
    {
      name: 'Delete',
      action: (items) => {
        console.log('Deleting following items: ', items);
        this.users = this.users.filter((user) => !items.includes(user));
        return of(() => {
          console.log('undoing item deletion');
          this.users = [...this.users, ...items];
        });
      },
      icon: 'fa fa-trash',
    },
  ];

  constructor(private filterService: FilterService) {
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

  generateLabel2(selection: any[], multiselect: MultiSelect): string {
    if (!selection || selection.length === 0) {
      return multiselect.placeholder();
    }
    const val = selection;
    const prefix = val ? val[0] : '';
    return prefix + (selection.length > 1 ? ' ,...' : '');
  }
}

