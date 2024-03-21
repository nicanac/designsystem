import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-table',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    TableModule,
    CommonModule,
  ],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent {
}

