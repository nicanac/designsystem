import { Component, Input, OnInit, ViewChild, forwardRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { CalendarDirective } from '../calendar/calendar.directive';
import { FormatDateRangePipe } from '../pipes/format-date-range.pipe';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'inf-range-calendar',
  standalone: true,
  imports: [
    ButtonModule,
    CalendarModule,
    DialogModule,
    FormsModule,
    InputTextModule,
    CalendarDirective,
    FormatDateRangePipe
  ],
  providers: [
    DatePipe,
    FormatDateRangePipe
  ],
  templateUrl: './range-calendar.component.html',
  styleUrl: './range-calendar.component.scss'
})
export class RangeCalendarComponent implements OnInit/* , ControlValueAccessor*/ {
  @ViewChild('refrangecalendar') calendar!: Calendar;
  @Input() minDate: Date;
  @Input() maxDate: Date;
  @Input() numberOfMonths: number;

  dateRange: Date[];

  visible = false;

  /*
  value: Date[] | undefined;

  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(value: any): void {
    this.value = value;
    if (this.calendar) {
      this.calendar.writeValue(value);
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  onValueChange(value: Date[]) {
    this.value = value;
    this.onChange(this.value);
  }

  onValueChange(event: any) {
    console.log('value change on range calendar', event);
  }

  (ngModelChange)="onValueChange($event)"

  */

  ngOnInit() {
    console.log('init range calendar');
  }

  cancel() {
    this.calendar.clear();
    this.dateRange = null;
    this.visible = false;
  }

  done() {
    this.visible = false;
  }

  showDialog() {
    this.visible = true;
  }

}
/*
export const RANGE_CALENDAR_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => RangeCalendarComponent),
  multi: true
};
*/
