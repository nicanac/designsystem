import { AfterViewInit, Component, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { PaginatorDirective, TableDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { Paginator, PaginatorModule } from 'primeng/paginator';

@Component({
  selector: 'demo-table-paginator',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    PaginatorDirective,
    PaginatorModule,
    TableModule,
    TableDirective,
    CommonModule
  ],
  templateUrl: './table-paginator.component.html',
  styleUrl: './table-paginator.component.scss'
})
export class TablePaginatorComponent implements AfterViewInit {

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

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit() {
    const paginatorElement = this.elementRef.nativeElement.querySelector(
      'p-paginator'
    ) as HTMLElement;

    if (paginatorElement) {
      paginatorElement.setAttribute('infPaginator', '');
    }
  }

  /*
  ngAfterViewInit(): void {
    const paginator = this.elementRef.nativeElement.querySelector(
      '.p-paginator',
    ) as HTMLElement;
    if (paginator) {
      this.renderer.setAttribute(paginator, 'infPaginator', '');
      console.log('Paginator');
    }
  }
  */
}
