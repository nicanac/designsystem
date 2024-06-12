import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalendarDirective } from './calendar.directive';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { Component, ViewChild } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

@Component({
  template: `
    <div>
      <p-calendar
        #calendar
        inputId="datepicker-test"
        [showTime]="true"
        infCalendar
      ></p-calendar>
    </div>
  `,
  standalone: true,
  imports: [CalendarModule, CalendarDirective],
})
class TestCalendarComponent {
  @ViewChild('calendar') calendar: Calendar;
}

describe('CalendarDirective', () => {
  let fixture: ComponentFixture<TestCalendarComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        CalendarDirective,
        TestCalendarComponent,
        TranslateModule.forRoot(),
      ],
      providers: [Calendar, TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(TestCalendarComponent);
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

  it('should add units to timepicker', async () => {
    jest.useFakeTimers();
    fixture.componentInstance.calendar.el.nativeElement
      .querySelector('.p-inputtext')
      .click();
    fixture.detectChanges();
    jest.advanceTimersByTime(100);
    jest.useRealTimers();
    expect(
      fixture.componentInstance.calendar.el.nativeElement.querySelector(
        '.p-timepicker-unit',
      ),
    ).toBeTruthy();
  });
});

