import { Component, ViewChild } from '@angular/core';
import { PaginatorModule } from 'primeng/paginator';
import { Table, TableModule } from 'primeng/table';
import { PaginatorDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';
import {
  TopPaginatorComponent
} from '../../../../../infrabel-components-angular/src/public-api';
import { DropdownModule } from 'primeng/dropdown';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'demo-table-paginator',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    PaginatorDirective,
    PaginatorModule,
    TableModule,
    DemoPageSourceComponent,
    TopPaginatorComponent,
    DropdownModule,
    FormsModule
  ],
  templateUrl: './table-paginator.component.html',
  styleUrl: './table-paginator.component.scss',
})
export class TablePaginatorComponent {
  @ViewChild('dt1') table1!: Table;
  @ViewChild('dt2') table2!: Table;
  @ViewChild('dt3') table3!: Table;

  first1 = 0;
  rows1 = 5;

  first2 = 0;
  rows2 = 5;

  first3 = 0;
  rows3 = 5;

  rowsPerPageOptions = [5, 10, 20, 30];

  cars = [
    { vin: '7823', year: 2012, brand: 'Toyota', color: 'White' },
    { vin: '4561', year: 2013, brand: 'Ford', color: 'Blue' },
    { vin: '9102', year: 2014, brand: 'Audi', color: 'Black' },
    { vin: '2345', year: 2015, brand: 'BMW', color: 'Red' },
    { vin: '6789', year: 2016, brand: 'Honda', color: 'Silver' },
    { vin: '1534', year: 2017, brand: 'Mercedes', color: 'Green' },
    { vin: '8901', year: 2018, brand: 'Chevrolet', color: 'Yellow' },
    { vin: '3456', year: 2019, brand: 'Volkswagen', color: 'Gray' },
    { vin: '7890', year: 2020, brand: 'Nissan', color: 'Purple' },
    { vin: '2341', year: 2021, brand: 'Mazda', color: 'Orange' },
    { vin: '5678', year: 2022, brand: 'Subaru', color: 'Brown' },
    { vin: '9012', year: 2015, brand: 'Hyundai', color: 'Navy' },
    { vin: '4567', year: 2016, brand: 'Kia', color: 'Beige' },
    { vin: '8123', year: 2017, brand: 'Volvo', color: 'Maroon' },
    { vin: '1290', year: 2018, brand: 'Porsche', color: 'Turquoise' },
    { vin: '6745', year: 2019, brand: 'Ferrari', color: 'Gold' },
    { vin: '3098', year: 2020, brand: 'Lamborghini', color: 'Pink' },
    { vin: '5432', year: 2021, brand: 'Tesla', color: 'Midnight Blue' },
    { vin: '9876', year: 2022, brand: 'Jeep', color: 'Forest Green' },
    { vin: '1078', year: 2023, brand: 'Land Rover', color: 'Champagne' },
    { vin: '4321', year: 2014, brand: 'Mitsubishi', color: 'Coral' },
    { vin: '7654', year: 2015, brand: 'Lexus', color: 'Pearl White' },
    { vin: '2109', year: 2016, brand: 'Infiniti', color: 'Ruby Red' },
    { vin: '5890', year: 2017, brand: 'Acura', color: 'Sky Blue' },
    { vin: '8456', year: 2018, brand: 'Cadillac', color: 'Lime' },
    { vin: '3721', year: 2019, brand: 'Lincoln', color: 'Copper' },
    { vin: '9234', year: 2020, brand: 'Genesis', color: 'Teal' },
    { vin: '1567', year: 2021, brand: 'Alfa Romeo', color: 'Burgundy' },
    { vin: '6023', year: 2022, brand: 'Maserati', color: 'Charcoal' },
    { vin: '4089', year: 2023, brand: 'Bentley', color: 'Ivory' }
  ];

  cols = [
    { field: 'vin', header: 'VIN' },
    { field: 'year', header: 'Year' },
    { field: 'brand', header: 'Brand' },
    { field: 'color', header: 'Color' },
  ];

  getCurrentPage(table: Table): number {
    return table ? Math.floor(table.first / table.rows) + 1 : 1;
  }

  getTotalPages(table: Table, rows: number): number {
    return table
      ? Math.ceil(table.totalRecords / table.rows)
      : Math.ceil(this.cars.length / rows);
  }

  onPageChange(table: Table, pageNumber: number, firstVar: 'first1' | 'first2' | 'first3', rowsVar: 'rows1' | 'rows2' | 'rows3') {
    const totalPages = this.getTotalPages(table, this[rowsVar]);
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      this[firstVar] = (pageNumber - 1) * this[rowsVar];
    }
  }

  onPaginatorChange(event: any, firstVar: 'first1' | 'first2' | 'first3', rowsVar: 'rows1' | 'rows2' | 'rows3') {
    this[firstVar] = event.first;
    this[rowsVar] = event.rows;
  }

}

