import { Component, OnInit } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';

@Component({
  selector: 'inf-paginator',
  standalone: true,
  imports: [ DemoPageTitleComponent, PaginatorModule ],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss'
})
export class PaginatorComponent implements OnInit {
  rows = 10;
  totalRecords = 200;
  currentPage = 0;
  first = 1;
  last = 0;

  ngOnInit(): void {
    this.last = this.first + this.rows - 1;
  }

  onPageChange(event: any): void {
    this.currentPage = event.page;
    this.first = this.currentPage * this.rows + 1;
    // this.last = Math.min((this.currentPage + 1) * this.pageSize, this.totalRecords);
    this.last = this.first + this.rows - 1;
  }
}
