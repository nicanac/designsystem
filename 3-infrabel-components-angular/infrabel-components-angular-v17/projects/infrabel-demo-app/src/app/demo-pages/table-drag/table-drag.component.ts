import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { DragDropModule } from 'primeng/dragdrop';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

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
  selector: 'demo-table-drag',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    TableModule,
    FormsModule,
    ButtonModule,
    TagModule,
    MultiSelectModule,
    DropdownModule,
    AvatarModule,
    ChipModule,
    DragDropModule,
    TooltipModule,
  ],
  providers: [MessageService],
  templateUrl: './table-drag.component.html',
  styleUrl: './table-drag.component.scss',
})
export class TableDragComponent {
  loading: boolean;

  users = [
    {
      prod: 'Brussels',
      stat: 'New',
      loc: 'Brussels',
      user: 'User 1',
      image: './assets/images/avatar-picture.png',
    },
    {
      prod: 'Brussels',
      stat: 'Error',
      loc: 'Brussels',
      user: 'User 2',
      image: './assets/images/avatar-picture.png',
    },
    {
      prod: 'Brussels',
      stat: 'Warning',
      loc: 'Brussels',
      user: 'User 3',
      image: './assets/images/avatar-picture.png',
    },
    {
      prod: 'Johannesbourg',
      stat: 'Success',
      loc: 'Brussels',
      user: 'User 4',
      image: './assets/images/avatar-picture.png',
    },
    {
      prod: 'Johannesbourg',
      stat: 'Pending',
      loc: 'Brussels',
      user: 'User 5',
      image: './assets/images/avatar-picture.png',
    },
    {
      prod: 'Kinshasa',
      stat: 'Success',
      loc: 'Brussels',
      user: 'User 6',
      image: './assets/images/avatar-picture.png',
    },
    {
      prod: 'Kinshasa',
      stat: 'New',
      loc: 'Brussels',
      user: 'User 7',
      image: './assets/images/avatar-picture.png',
    },
    {
      prod: 'Montreal',
      stat: 'Error',
      loc: 'Brussels',
      user: 'User 8',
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

  selectedUser!: User;

  selectedRowsIndices: number[] = [];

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

  updateSelectedRows(event: any, index: number) {
    if (event.checked) {
        this.selectedRowsIndices.push(index);
    } else {
        const selectedIndex = this.selectedRowsIndices.indexOf(index);
        if (selectedIndex !== -1) {
            this.selectedRowsIndices.splice(selectedIndex, 1);
        }
    }
  }

  onRowReorder(event: any) {
    // Regroupez les lignes sélectionnées
    const selectedRows = this.selectedRowsIndices.map(index => this.users[index]);

    // Supprimez les lignes sélectionnées de la liste actuelle
    this.users = this.users.filter((user, index) => !this.selectedRowsIndices.includes(index));

    // Calculez la nouvelle position pour insérer les lignes sélectionnées
    const newIndex = event.dropIndex >= event.rows.length ? event.rows.length : event.dropIndex;

    // Insérez les lignes sélectionnées à la nouvelle position
    this.users.splice(newIndex, 0, ...selectedRows);

    // Effacez la sélection des lignes après le déplacement
    this.selectedRowsIndices = [];
  }   
}

