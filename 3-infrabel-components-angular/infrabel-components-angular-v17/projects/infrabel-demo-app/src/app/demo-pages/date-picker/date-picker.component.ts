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
  @ViewChild('cal1') cal1: Calendar;
  @ViewChild('cal2') cal2: Calendar;
  @ViewChild('multical1') multical1: Calendar;
  @ViewChild('multical2') multical2: Calendar;
  @ViewChild('rangecal1') rangecal1: Calendar;
  @ViewChild('rangecal2') rangecal2: Calendar;
  selectedDate: Date;
  firstDayOfWeek = 1;

  constructor() {
    this.selectedDate = new Date(2024, 1, 27);
  }

  ngAfterViewInit(): void {
    this.cal1.hideOnDateTimeSelect = false;
    this.cal2.hideOnDateTimeSelect = false;
    this.multical1.hideOnDateTimeSelect = false;
    this.multical2.hideOnDateTimeSelect = false;
    this.rangecal1.hideOnDateTimeSelect = false;
    this.rangecal2.hideOnDateTimeSelect = false;
  }

  clearCal1Date(): void {
    this.cal1.clear();
    this.cal1.hideOverlay();
  }

  clearCal2Date(): void {
    this.cal2.clear();
    this.cal2.hideOverlay();
  }

  clearMultiCal1Dates(): void {
    this.multical1.clear();
    this.multical1.hideOverlay();
  }

  clearMultiCal2Dates(): void {
    this.multical2.clear();
    this.multical2.hideOverlay();
  }

  doneRangeCal1Dates() {
    this.rangecal1.inline = false;
    this.rangecal1.hideOverlay();
  }

  clearRangeCal1Dates() {
    this.rangecal1.inline = false;
    this.rangecal1.clear();
    this.rangecal1.hideOverlay();
  }

  onRangeCal1Select() {
    this.rangecal1.inline = true;
  }

  doneRangeCal2Dates() {
    this.rangecal2.inline = false;
    this.rangecal2.hideOverlay();
  }

  clearRangeCal2Dates() {
    this.rangecal2.inline = false;
    this.rangecal2.clear();
    this.rangecal2.hideOverlay();
  }

  onRangeCal2Select() {
    this.rangecal2.inline = true;
  }
}

