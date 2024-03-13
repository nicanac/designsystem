/* eslint-disable no-use-before-define */
import { AfterViewInit, Component, Injector, Input, OnInit, ViewChild, forwardRef } from '@angular/core';
import { AbstractControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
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
    ReactiveFormsModule,
    InputTextModule,
    CalendarDirective,
    FormatDateRangePipe
  ],
  providers: [
    DatePipe,
    FormatDateRangePipe,
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => RangeCalendarComponent),
      multi: true, }
  ],
  templateUrl: './range-calendar.component.html',
  styleUrl: './range-calendar.component.scss'
})
export class RangeCalendarComponent implements OnInit, AfterViewInit, ControlValueAccessor {
  @ViewChild('refrangecalendar') calendar!: Calendar;
  @Input() minDate: Date;
  @Input() maxDate: Date;
  @Input() numberOfMonths: number;
  @Input() disabledDates: Date[];
  @Input() disabledDays: number[];
  @Input() yearRange: string;
  @Input() defaultDate: Date;
  @Input() disabled: boolean;
  @Input() formControlName: string;

  public control: AbstractControl;

  visible = false;

  datesRange: Date[] | undefined;

  // [formControlName]="formControlName"

  constructor(private injector: Injector) {}

  onChange: (dates: Date[] | undefined) => void = () => {};
  onTouched: (dates: Date[] | undefined) => void = () => {};

  writeValue(value: Date[] | undefined): void {
    console.log('write value range calendar', value);
    if (!!value) {
      this.datesRange = [...value];
    }
  }

  registerOnChange(fn: (value: Date[] | undefined) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: (value: Date[] | undefined) => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    console.log('set disabled state range calendar');
    this.disabled = isDisabled;
  }

  onValueChange(value: Date[]) {
    console.log('value changed range calendar', value);
    this.datesRange = [...value];
    this.onChange(this.datesRange);
    this.onTouched(this.datesRange);
  }

  ngOnInit() {
    // console.log('init range calendar');
  }

  ngAfterViewInit() {
    // console.log('after view init range calendar');
    /* const ngControl = this.injector.get(NgControl, null);
    if (ngControl) {
      setTimeout(() => {
        this.control = Object.assign(new FormControl(), ngControl.control) as FormControl;
      });
    } */
  }

  cancel() {
    this.datesRange = null;
    this.visible = false;
  }

  done() {
    this.visible = false;
  }

  showDialog() {
    this.visible = !this.disabled;
  }

}
