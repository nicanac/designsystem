import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginatorDirective } from './paginator.directive';
import { Paginator, PaginatorModule } from 'primeng/paginator';
import { Component, ViewChild } from '@angular/core';
import { Table, TableModule } from 'primeng/table';

import { getTranslocoModule } from '../test-utils';
import { By } from '@angular/platform-browser';
import { of, Subject } from 'rxjs';

@Component({
  template: `
    <div>
      <p-table
        #dt
        [paginator]="true"
        [totalRecords]="200"
        [rowsPerPageOptions]="[10, 20, 30]"
        [rows]="10"
      >
      </p-table>
      <p-paginator
        #paginator
        [first]="0"
        [showFirstLastIcon]="true"
        [showCurrentPageReport]="true"
        [table]="dt"
        infPaginator
      >
      </p-paginator>
    </div>
  `,
  standalone: true,
  imports: [PaginatorModule, PaginatorDirective, TableModule],
})
class TestPaginatorComponent {
  @ViewChild('paginator') paginator: Paginator;
  @ViewChild('dt') table: Table;
}

describe('PaginatorDirective', () => {
  let fixture: ComponentFixture<TestPaginatorComponent>;
  let component: TestPaginatorComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        PaginatorDirective,
        TestPaginatorComponent,
        getTranslocoModule(),
      ],
      providers: [Paginator, Table],
    }).compileComponents();

    fixture = TestBed.createComponent(TestPaginatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create an test component instance', () => {
    expect(component).toBeTruthy();
  });

  it('should call ngOnInit of directive after language change', () => {
    const langChange = new Subject();
    const directive = fixture.debugElement
      .query(By.directive(PaginatorDirective))
      .injector.get(PaginatorDirective);
    const selectTranslation = jest.spyOn(
      // @ts-ignore
      directive.translocoService,
      'selectTranslation',
    );

    selectTranslation.mockReturnValue(of(langChange));

    const addInfrabelAttributes = jest.spyOn(
      directive,
      // @ts-ignore
      'addInfrabelAttributes',
    );

    // Call ngOnInit to simulate the component initialization
    directive.ngOnInit();

    // Emit a language change event
    langChange.next({});

    fixture.detectChanges();

    // Check if ngOnInit was called
    expect(addInfrabelAttributes).toHaveBeenCalled();
  });

  it('should call onPageChange of table on onPageChange of paginator', () => {
    const ngOnPageChangeSpy = jest.spyOn(component.table, 'onPageChange');
    const pageState = { 'page': 1, 'first': 1, 'rows': 10, 'pageCount': 10 };
    component.paginator.onPageChange.emit(pageState);
    expect(ngOnPageChangeSpy).toHaveBeenCalled();
  });

  it('current page report template should not be null or undefined or empty', () => {
    const pageReportTemplate = component.paginator.currentPageReportTemplate;
    const isValidPageReportTemplate = [
      pageReportTemplate !== null,
      pageReportTemplate !== undefined,
      pageReportTemplate.trim() !== '',
    ].every(Boolean);
    expect(isValidPageReportTemplate).toBe(true);
  });

  it('first of paginator should be first of table', () => {
    expect(component.paginator.first).toEqual(component.table.first);
  });

  it('rows of paginator should be rows of table', () => {
    expect(component.paginator.rows).toEqual(component.table.rows);
  });

  it('total records of paginator should be total records of table', () => {
    expect(component.paginator.totalRecords).toEqual(
      component.table.totalRecords,
    );
  });

  it('rows per page options of paginator should be rows per page options of table', () => {
    expect(component.paginator.rowsPerPageOptions).toBe(
      component.table.rowsPerPageOptions,
    );
  });

  it('page link size of paginator should be 5 on desktop', () => {
    const screenWidth = 1024;
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: screenWidth,
    });
    jest.useFakeTimers();
    window.dispatchEvent(new Event('resize'));
    jest.advanceTimersByTime(100);
    expect(component.paginator.pageLinkSize).toEqual(5);
    jest.useRealTimers();
  });

  it('page link size of paginator should be 3 on tablet', () => {
    const screenWidth = 1000;
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: screenWidth,
    });
    jest.useFakeTimers();
    window.dispatchEvent(new Event('resize'));
    jest.advanceTimersByTime(100);
    expect(component.paginator.pageLinkSize).toEqual(3);
    jest.useRealTimers();
  });

  it('page link size of paginator should be 3 on mobile', () => {
    const screenWidth = 767;
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: screenWidth,
    });
    jest.useFakeTimers();
    window.dispatchEvent(new Event('resize'));
    jest.advanceTimersByTime(100);
    expect(component.paginator.pageLinkSize).toEqual(3);
    jest.useRealTimers();
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should have a div with a class p-paginator-element-list', () => {
    expect(fqs('.p-paginator-element-list')).toBeTruthy();
  });

  it('should have an child element with a class p-paginator-first on p-paginator-element-list div', () => {
    const divElement = fqs('.p-paginator-element-list');
    const childElement = divElement.querySelector('.p-paginator-first');
    expect(childElement).toBeTruthy();
  });

  it('should have an child element with a class p-paginator-prev on p-paginator-element-list div', () => {
    const divElement = fqs('.p-paginator-element-list');
    const childElement = divElement.querySelector('.p-paginator-prev');
    expect(childElement).toBeTruthy();
  });

  it('should have an child element with a class p-paginator-pages on p-paginator-element-list div', () => {
    const divElement = fqs('.p-paginator-element-list');
    const childElement = divElement.querySelector('.p-paginator-pages');
    expect(childElement).toBeTruthy();
  });

  it('should have an child element with a class p-paginator-next on p-paginator-element-list div', () => {
    const divElement = fqs('.p-paginator-element-list');
    const childElement = divElement.querySelector('.p-paginator-next');
    expect(childElement).toBeTruthy();
  });

  it('should have an child element with a class p-paginator-last on p-paginator-element-list div', () => {
    const divElement = fixture.debugElement.nativeElement.querySelector(
      '.p-paginator-element-list',
    );
    const childElement = divElement.querySelector('.p-paginator-last');
    expect(childElement).toBeTruthy();
  });
});

