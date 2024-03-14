import { Directive } from '@angular/core';
import { Calendar } from 'primeng/calendar';
import { PositionDirective } from '../position/position.directive';

@Directive({
  selector: '[infCalendar]',
  standalone: true,
  hostDirectives: [
    {
      directive: PositionDirective,
      inputs: ['infPosition'],
    },
  ],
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

