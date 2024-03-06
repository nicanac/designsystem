import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginatorDirective } from './paginator.directive';
import { Paginator, PaginatorModule } from 'primeng/paginator';
import { Component, ViewChild } from '@angular/core';

@Component({
  template: `
    <div>
    <p-paginator
      #paginator
      [first]="0"
      [rows]="10"
      [showFirstLastIcon]="true"
      [totalRecords]="200"
      infPaginator>
    </p-paginator>
    </div>
  `,
  standalone: true,
  imports: [PaginatorModule, PaginatorDirective],
})
class TestComponent  {
  @ViewChild('paginator') paginator: Paginator;
}

describe('PaginatorDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [PaginatorDirective, TestComponent],
      providers: [Paginator]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create an test component instance', () => {
    expect(component).toBeTruthy();
  });

  it('page link size of paginator should be 5 on desktop', () => {
    const screenWidth = 1024;
    Object.defineProperty(
      window,
      'innerWidth',
      { writable: true, configurable: true, value: screenWidth });
    window.dispatchEvent(new Event('resize'));
    expect(component.paginator.pageLinkSize).toEqual(5);
  });

  it('page link size of paginator should be 3 on tablet', () => {
    const screenWidth = 1023;
    Object.defineProperty(
      window,
      'innerWidth',
      { writable: true, configurable: true, value: screenWidth });
    window.dispatchEvent(new Event('resize'));
    expect(component.paginator.pageLinkSize).toEqual(3);
  });

  it('page link size of paginator should be 3 on mobile', () => {
    const screenWidth = 767;
    Object.defineProperty(
      window,
      'innerWidth',
      { writable: true, configurable: true, value: screenWidth });
    window.dispatchEvent(new Event('resize'));
    expect(component.paginator.pageLinkSize).toEqual(3);
  });
});
