import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { CommonModule } from '@angular/common';
import { TooltipModule } from 'primeng/tooltip';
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
    AvatarModule,
    ChipModule,
    CommonModule,
    TooltipModule,
  ],
  templateUrl: './table-drag.component.html',
  styleUrl: './table-drag.component.scss',
})
export class TableDragComponent {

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

  buttonOpacity = 1;
  buttonOpacities: number[] = []; // Tableau pour stocker les opacités individuelles

  dragging: boolean;

  getSeverity(status: string): string {
    const classMap: { [key: string]: Severity } = {
      Error: Severity.Error,
      Success: Severity.Success,
      Warning: Severity.Warning,
      Pending: Severity.Pending,
    };
    return classMap[status] || Severity.Info;
  }
  

  

  onRowReorder(event: any) {
    console.log(event);
    const draggedRowIndex = event.dragIndex;
    const droppedRowIndex = event.dropIndex;
    this.buttonOpacities[draggedRowIndex] = 1; // Définit l'opacité de l'élément déplacé à 0.5
  }

  onRowReorderEnd(event: any) {
    console.log(event);
    const draggedRowIndex = event.dragIndex;
    const droppedRowIndex = event.dropIndex;
    this.buttonOpacities[draggedRowIndex] = 1; // Rétablit l'opacité de l'élément déplacé à 1
    this.buttonOpacities[droppedRowIndex] = 1; // Rétablit l'opacité de l'élément déplacé à 1

    // Réinitialise l'opacité de tous les autres éléments
    this.buttonOpacities = this.buttonOpacities.map((opacity, index) => index !== draggedRowIndex ? 1 : opacity);
  }

  onReorderIconMouseDown(event: MouseEvent, rowIndex: number) {
    // Accédez à l'élément correspondant dans le tableau users
    const clickedUser = this.users[rowIndex];
    // Vous pouvez maintenant faire quelque chose avec clickedUser
    console.log('Clic sur l\'icône de réorganisation pour : ', clickedUser);
    this.buttonOpacities[rowIndex] = 0.1;
  }
}

