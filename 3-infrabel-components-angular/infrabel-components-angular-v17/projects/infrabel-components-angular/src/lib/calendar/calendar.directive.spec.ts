import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalendarDirective } from './calendar.directive';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { ChangeDetectorRef, Component, viewChild } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
const runOnPushChangeDetection = (fixture: ComponentFixture<any>): void => {
  const cd =
    fixture.debugElement.injector.get<ChangeDetectorRef>(ChangeDetectorRef);
  cd.detectChanges();
};
@Component({
  template: `
    <div>
      <p-calendar
        #calendar
        inputId="datepicker-test"
        [showTime]="true"
        infCalendar
      />
    </div>
  `,
  standalone: true,
  imports: [CalendarModule, CalendarDirective],
})
class TestCalendarComponent {
  calendar = viewChild<Calendar>('calendar');
}

describe('CalendarDirective', () => {
  let fixture: ComponentFixture<TestCalendarComponent>;
  let calendar: Calendar;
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
    calendar = fixture.componentInstance.calendar();
  });

  it('should create an test component instance', () => {
    expect(calendar).toBeTruthy();
  });

  it('show icon property of calendar should be true', () => {
    expect(calendar.showIcon).toBeTruthy();
  });

  it('date format property of calendar should be dd-mm-yy', () => {
    expect(calendar.dateFormat).toBe('dd-mm-yy');
  });

  it('first day of week property of calendar should be dd-mm-yy', () => {
    expect(calendar.firstDayOfWeek).toBe(1);
  });

  it('show button bar property of calendar should be dd-mm-yy', () => {
    expect(calendar.showButtonBar).toBeFalsy();
  });
  it('should add units to timepicker', () => {
    const input = calendar.el.nativeElement.querySelector('.p-inputtext');
    const focusEvent = new Event('focus');

    jest.useFakeTimers();
    input.click();
    input.dispatchEvent(new Event('click'));
    input.dispatchEvent(focusEvent);
    fixture.detectChanges();
    const overlay = fixture.nativeElement.querySelector('.p-datepicker');
    // Bug in PrimeNG? We have to artificially trigger the animation start
    calendar.overlay = overlay;
    calendar.appendOverlay();
    calendar.onShow.emit();
    fixture.detectChanges();

    expect(overlay).toBeTruthy();
    expect(calendar.overlayVisible).toBeTruthy();
    expect(
      calendar.el.nativeElement.querySelector('.p-timepicker-unit'),
    ).toBeTruthy();
  });
});

