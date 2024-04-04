import { TableDirective } from './table.directive';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, ViewChild } from '@angular/core';
import { Table, TableModule } from 'primeng/table';

@Component({
  template: `
    <div>
      <p-table
        #dt
        [columns]="cols"
        [value]="cars"
        [paginator]="true"
        [rows]="5"
        [showFirstLastIcon]="true"
        infTable
      >
        <ng-template
          pTemplate="header"
          let-columns
        >
          <tr>
            @for(col of columns; track col) {
            <th>{{ col.header }}</th>
            }
          </tr>
        </ng-template>
        <ng-template
          pTemplate="body"
          let-car
          let-columns="columns"
        >
          <tr>
            @for(col of columns; track col) {
            <td>{{ car[col.field] }}</td>
            }
          </tr>
        </ng-template>
      </p-table>
    </div>
  `,
  standalone: true,
  imports: [TableModule, TableDirective],
})
class TestComponent {
  @ViewChild('table') table: Table;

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
    { vin: '78910', year: 2021, brand: 'Audi', color: 'Reg' },
  ];

  cols = [
    { field: 'vin', header: 'VIN' },
    { field: 'year', header: 'Year' },
    { field: 'brand', header: 'Brand' },
    { field: 'color', header: 'Color' },
  ];
}

describe('TableDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [TableDirective, TestComponent],
      providers: [Table],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create an test component instance', () => {
    expect(component).toBeTruthy();
  });

  it('page link size of table paginator should be 5 on desktop', () => {
    const screenWidth = 1024;
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: screenWidth,
    });
    window.dispatchEvent(new Event('resize'));
    expect(component.table.pageLinks).toEqual(5);
  });

  it('page link size of table paginator should be 3 on tablet', () => {
    const screenWidth = 1023;
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: screenWidth,
    });
    window.dispatchEvent(new Event('resize'));
    expect(component.table.pageLinks).toEqual(3);
  });

  it('page link size of table paginator should be 3 on mobile', () => {
    const screenWidth = 767;
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: screenWidth,
    });
    window.dispatchEvent(new Event('resize'));
    expect(component.table.pageLinks).toEqual(3);
  });
});


