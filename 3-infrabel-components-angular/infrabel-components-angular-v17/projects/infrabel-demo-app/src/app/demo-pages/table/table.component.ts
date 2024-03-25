import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-table',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    TableModule,
    FormsModule,
    ButtonModule,
    CommonModule,
  ],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent {
  now: string;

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

    constructor() {
      setInterval(() => {
        this.now = new Date().toString().split(' ')[4];
      }, 1);
    }
}

