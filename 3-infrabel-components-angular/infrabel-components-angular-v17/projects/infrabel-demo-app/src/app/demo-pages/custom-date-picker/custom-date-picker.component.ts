import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { CalendarDirective } from '../../../../../infrabel-components-angular/src/public-api';

import { formatDate } from '@angular/common';

@Component({
  selector: 'demo-custom-date-picker',
  standalone: true,
  imports: [
    ButtonModule,
    CalendarModule,
    DialogModule,
    FormsModule,
    InputTextModule,
    DemoPageTitleComponent,
    CalendarDirective],
  templateUrl: './custom-date-picker.component.html',
  styleUrl: './custom-date-picker.component.scss'
})
export class CustomDatePickerComponent implements OnInit, AfterViewInit {
  @ViewChild('calendar') calendar: Calendar;

  dateRange: Date[];
  displayDialog = false;

  ngOnInit(): void {
    console.log('ngOnInit');
  }

  ngAfterViewInit(): void {
    console.log('ngAfterInit');
  }

  showDialog() {
    this.displayDialog = true;
  }

  cancel() {
    this.calendar.clear();
    this.dateRange = null;
    this.displayDialog = false;
  }

  done() {
    this.displayDialog = false;
  }

  convertDateRange(dateRange: Date[]) {
    if (!dateRange || dateRange.length < 2) return '';
    const startDate = formatDate(dateRange[0], 'dd-MM-yyyy', 'en-US');
    const endDate = formatDate(dateRange[1], 'dd-MM-yyyy', 'en-US');
    return `${startDate} - ${endDate}`;
  }
}
