/* eslint-disable no-use-before-define */
import { AfterViewInit, Component, Input, OnInit, ViewChild, forwardRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { CalendarDirective } from '../calendar/calendar.directive';
import { FormatDatesRangePipe } from '../pipes/format-dates-range.pipe';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'inf-range-calendar',
  standalone: true,
  imports: [
    ButtonModule,
    CalendarModule,
    CommonModule,
    DialogModule,
    FormsModule,
    ReactiveFormsModule,
    InputTextModule,
    CalendarDirective,
    FormatDatesRangePipe
  ],
  providers: [
    DatePipe,
    FormatDatesRangePipe,
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => RangeCalendarComponent),
      multi: true }
  ],
  templateUrl: './range-calendar.component.html',
  styleUrl: './range-calendar.component.scss'
})
export class RangeCalendarComponent implements OnInit, AfterViewInit, ControlValueAccessor {
  @ViewChild('refrangecalendar') calendar!: Calendar;
    @Input() inputId: string | undefined;
    @Input() inputStyleClass: string | undefined;
    @Input() name: string | undefined;
    @Input() minDate: Date;
    @Input() maxDate: Date;
    @Input() numberOfMonths = 1;
    @Input() disabledDates: Date[];
    @Input() disabledDays: number[];
    @Input() yearRange: string;
    @Input() defaultDate: Date;
    @Input() disabled: boolean;
    @Input() required: boolean | undefined;
    @Input() formControl: FormControl;

  // public control: AbstractControl;

  visible = false;

  datesRange: Date[] | undefined;

  constructor(/* private injector: Injector */) {}

  get isValid(): boolean {
    if (!!this.formControl) {
      return this.formControl.valid;
    }
    return true;
  }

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
    this.disabled = isDisabled;
  }

  onValueChange(value: Date[]) {
    this.datesRange = [...value];
    this.onChange(this.datesRange);
    this.onTouched(this.datesRange);
    if (!!this.formControl) {
      this.formControl.setValue(this.datesRange);
    }
  }

  ngOnInit() {
    if (!!this.formControl) {
      this.datesRange = [...this.formControl.value];
    }
  }

  ngAfterViewInit() {
    console.log('after view init range calendar');
    /* const ngControl = this.injector.get(NgControl, null);
    if (ngControl) {
      setTimeout(() => {
        this.control = Object.assign(new FormControl(), ngControl.control) as FormControl;
      });
    } */
  }

  cancel() {
    this.datesRange = null;
    if (this.formControl) {
      this.formControl.setValue(this.datesRange);
    }
    this.visible = false;
  }

  done() {
    this.visible = false;
  }

  showDialog() {
    this.visible = !this.disabled;
  }
}
