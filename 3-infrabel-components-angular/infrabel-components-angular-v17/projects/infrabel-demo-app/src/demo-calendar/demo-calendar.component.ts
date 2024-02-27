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
  @ViewChild('cal1') cal1: Calendar;
  @ViewChild('cal2') cal2: Calendar;
  selectedDate: Date;
  selectedRangeDates: Date[];

  constructor() {
    this.selectedDate = new Date(2024, 1, 27);
  }

  ngAfterViewInit(): void {
    this.cal1.hideOnDateTimeSelect = false;
    this.cal2.hideOnDateTimeSelect = false;
  }

  clearDate1(): void {
    this.cal1.clear();
    this.cal1.hideOverlay();
  }

  clearDate2(): void {
    this.cal2.clear();
    this.cal2.hideOverlay();
  }
}
