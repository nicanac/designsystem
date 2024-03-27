import { Directive } from '@angular/core';
import { Calendar } from 'primeng/calendar';

@Directive({
  selector: '[infCalendar]',
  standalone: true,
})
export class CalendarDirective {
  constructor(private calendar: Calendar) {
    this.calendar.dateFormat = 'dd-mm-yy';
    this.calendar.showIcon = true;
    this.calendar.firstDayOfWeek = 1;
    this.calendar.iconDisplay = 'input';
    this.calendar.showButtonBar = false;
  }
}

