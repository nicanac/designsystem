import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Calendar, CalendarModule } from 'primeng/calendar';

@Component({
  selector: 'app-demo-calendar',
  standalone: true,
  imports: [ CalendarModule, FormsModule ],
  templateUrl: './demo-calendar.component.html',
  styleUrl: './demo-calendar.component.scss'
})
export class DemoCalendarComponent implements AfterViewInit {
  @ViewChild('cal') cal: Calendar;
  selectedDate: Date;
  selectedRangeDates: Date[];

  constructor() {
    this.selectedDate = new Date(2024, 1, 27);
  }

  ngAfterViewInit(): void {
    this.cal.hideOnDateTimeSelect = false;
  }

  clearDate(): void {
    this.cal.clear();
    this.cal.hideOverlay();
  }
}
