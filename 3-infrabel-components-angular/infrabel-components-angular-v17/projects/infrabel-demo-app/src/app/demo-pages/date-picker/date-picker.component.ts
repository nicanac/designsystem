import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-date-picker',
  standalone: true,
  imports: [CalendarModule, DemoPageTitleComponent, FormsModule],
  templateUrl: './date-picker.component.html',
  styleUrl: './date-picker.component.scss',
})
export class DatePickerComponent implements AfterViewInit {
  @ViewChild('cal') cal: Calendar;
  @ViewChild('multical') multical: Calendar;
  selectedDate: Date;
  firstDayOfWeek = 1;

  constructor() {
    this.selectedDate = new Date(2024, 1, 27);
  }

  ngAfterViewInit(): void {
    this.cal.hideOnDateTimeSelect = false;
    this.multical.hideOnDateTimeSelect = false;
  }

  clearDate(): void {
    this.cal.clear();
    this.cal.hideOverlay();
  }

  clearMultiDates(): void {
    this.multical.clear();
    this.multical.hideOverlay();
  }
}

