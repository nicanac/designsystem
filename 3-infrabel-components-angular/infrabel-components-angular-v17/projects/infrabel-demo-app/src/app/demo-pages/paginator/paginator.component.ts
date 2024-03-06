import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Paginator, PaginatorModule,  } from 'primeng/paginator';
import { TableModule } from 'primeng/table';
import { PaginatorDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'inf-paginator',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    PaginatorDirective,
    PaginatorModule,
    TableModule,
    CommonModule ],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss'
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

  cars = [
    { vin: '123', year: 2012, brand: 'Toyota', color: 'White' },
    { vin: '456', year: 2013, brand: 'Ford', color: 'Blue' },
    { vin: '789', year: 2014, brand: 'Audi', color: 'Black' },
    { vin: '123456', year: 2015, brand: 'Toyota', color: 'Red' },
    { vin: '789012', year: 2016, brand: 'Honda', color: 'Blue' },
    { vin: '345678', year: 2017, brand: 'Ford', color: 'Green' },
    { vin: '901234', year: 2018, brand: 'Chevrolet', color: 'Yellow' },
    { vin: '1234', year: 2019, brand: 'Toyota', color: 'Gray' },
    { vin: '4567', year: 2020, brand: 'Ford', color: 'Purple' },
    { vin: '78910', year: 2021, brand: 'Audi', color: 'Reg' },
    { vin: '123', year: 2012, brand: 'Toyota', color: 'White' },
    { vin: '456', year: 2013, brand: 'Ford', color: 'Blue' },
    { vin: '789', year: 2014, brand: 'Audi', color: 'Black' },
    { vin: '123456', year: 2015, brand: 'Toyota', color: 'Red' },
    { vin: '789012', year: 2016, brand: 'Honda', color: 'Blue' },
    { vin: '345678', year: 2017, brand: 'Ford', color: 'Green' },
    { vin: '901234', year: 2018, brand: 'Chevrolet', color: 'Yellow' },
    { vin: '1234', year: 2019, brand: 'Toyota', color: 'Gray' },
    { vin: '4567', year: 2020, brand: 'Ford', color: 'Purple' },
    { vin: '78910', year: 2021, brand: 'Audi', color: 'Reg' },
    { vin: '123', year: 2012, brand: 'Toyota', color: 'White' },
    { vin: '456', year: 2013, brand: 'Ford', color: 'Blue' },
    { vin: '789', year: 2014, brand: 'Audi', color: 'Black' },
    { vin: '123456', year: 2015, brand: 'Toyota', color: 'Red' },
    { vin: '789012', year: 2016, brand: 'Honda', color: 'Blue' },
    { vin: '345678', year: 2017, brand: 'Ford', color: 'Green' },
    { vin: '901234', year: 2018, brand: 'Chevrolet', color: 'Yellow' },
    { vin: '1234', year: 2019, brand: 'Toyota', color: 'Gray' },
    { vin: '4567', year: 2020, brand: 'Ford', color: 'Purple' },
    { vin: '78910', year: 2021, brand: 'Audi', color: 'Reg' }
  ];

  cols = [
    { field: 'vin', header: 'VIN' },
    { field: 'year', header: 'Year' },
    { field: 'brand', header: 'Brand' },
    { field: 'color', header: 'Color' }
  ];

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
