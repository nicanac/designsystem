import { Component } from '@angular/core';
import { PaginatorModule } from 'primeng/paginator';
import { PaginatorDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'app-paginator',
  standalone: true,
  imports: [DemoPageTitleComponent, PaginatorDirective, PaginatorModule,DemoPageSourceComponent],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss',
})
export class PaginatorComponent {
  firstOnPaginator1 = 0;
  firstOnPaginator2 = 0;
  firstOnPaginator3 = 0;

  rowsOnPaginator1 = 10;
  rowsOnPaginator2 = 10;
  rowsOnPaginator3 = 10;

  totalRecordsOnPaginator1 = 200;
  totalRecordsOnPaginator2 = 200;
  totalRecordsOnPaginator3 = 200;

  onPageChangeOnPaginator1(event: any): void {
    this.firstOnPaginator1 = event.page * this.rowsOnPaginator1;
  }

  onPageChangeOnPaginator2(event: any): void {
    this.firstOnPaginator2 = event.page * this.rowsOnPaginator2;
  }

  onPageChangeOnPaginator3(event: any): void {
    this.firstOnPaginator3 = event.page * this.rowsOnPaginator3;
  }
}

