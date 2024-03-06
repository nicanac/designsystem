import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalendarDirective } from './calendar.directive';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { Component, ViewChild } from '@angular/core';

@Component({
  template: `
    <div>
      <p-calendar #calendar inputId="datepicker-test" infCalendar></p-calendar>
    </div>
  `,
  standalone: true,
  imports: [CalendarModule, CalendarDirective],
})
class TestComponent  {
  @ViewChild('calendar') calendar: Calendar;
}


describe('CalendarDirective', () => {
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [CalendarDirective, TestComponent],
      providers: [Calendar]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
  });

  it('should create an test component instance', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('show icon property of calendar should be true', () => {
    expect(fixture.componentInstance.calendar.showIcon).toBeTruthy();
  });

  it('date format property of calendar should be dd-mm-yy', () => {
    expect(fixture.componentInstance.calendar.dateFormat).toBe('dd-mm-yy');
  });

  it('first day of week property of calendar should be dd-mm-yy', () => {
    expect(fixture.componentInstance.calendar.firstDayOfWeek).toBe(1);
  });

  it('show button bar property of calendar should be dd-mm-yy', () => {
    expect(fixture.componentInstance.calendar.showButtonBar).toBeFalsy();
  });
});
