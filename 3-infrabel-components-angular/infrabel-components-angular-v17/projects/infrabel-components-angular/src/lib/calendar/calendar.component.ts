/* eslint-disable no-use-before-define */
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
  forwardRef,
} from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { ButtonModule } from 'primeng/button';
import { InputMaskModule, createMask } from '@ngneat/input-mask';
import { DatesRangePipe } from '../pipes/dates-range.pipe';
import { CalendarDirective } from '../calendar/calendar.directive';
import { PositionDirective } from '../position/position.directive';

@Component({
  selector: 'inf-calendar',
  standalone: true,
  imports: [
    ButtonModule,
    CalendarModule,
    NgClass,
    OverlayPanelModule,
    FormsModule,
    ReactiveFormsModule,
    InputMaskModule,
    CalendarDirective,
    PositionDirective,
    DatesRangePipe
  ],
  providers: [
    DatePipe,
    DatesRangePipe,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CalendarComponent),
      multi: true,
    },
  ],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss'
})
export class CalendarComponent implements OnInit, ControlValueAccessor {
  @ViewChild('refspanelement') spanElement!: ElementRef;
  @ViewChild('refinputfield') inputfield!: ElementRef;
  @ViewChild('refoverlaypanel') overlayPanel!: OverlayPanel;
  @ViewChild('refcalendar') calendar!: Calendar;

  @Input() name: string | undefined;
  @Input() minDate: Date;
  @Input() maxDate: Date;
  @Input() numberOfMonths = 1;
  @Input() disabledDates: Date[];
  @Input() disabledDays: number[];
  @Input() defaultDate: Date;
  @Input() disabled: boolean;
  @Input() placeholder: string | undefined = 'dd/mm/yyyy';
  @Input() inputStyleClass: string | undefined;
  @Input() selectionMode: 'single' | 'range' | undefined = 'single';
  @Input() required: boolean | undefined;
  @Input() formControl: FormControl;
  @Output() onBlur: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onFocus: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onClose: EventEmitter<Event> = new EventEmitter<Event>();

  focus: boolean | null;

  value: any;

  dates: Date[] | undefined;

  placeHolder: string;

  dateInputMask: any;

  constructor() {
    if (this.selectionMode === 'single') {
      this.placeHolder = 'dd/mm/yyyy';
      this.dateInputMask = createMask<Date>({
        alias: 'single date',
        inputFormat: this.placeholder,
        parser: (value: string) => {
          const values = value.split('/');
          const year = +values[2];
          const month = +values[1] - 1;
          const date = +values[0];
          return [ new Date(year, month, date) ];
        },
      });
    } else {
      this.placeHolder = 'dd/mm/yyyy - dd/mm/yyyy';
      this.dateInputMask = createMask<Date>({
        alias: 'range dates',
        inputFormat: this.placeholder,
        parser: (value: string) => {
          const values = value.split(' - ');
          const begin = values[0].split('/');
          let year = +begin[2];
          let month = +begin[1] - 1;
          let date = +begin[0];
          const beginDate = new Date(year, month, date);
          const end = values[1].split('/');
          year = +end[2];
          month = +end[1] - 1;
          date = +end[0];
          const endDate = new Date(year, month, date);
          return [ beginDate, endDate ];
        },
      });
    }
  }

  get valid(): boolean {
    if (!!this.formControl) {
      return this.formControl.valid;
    }
    if (this.required) {
      if (this.selectionMode === 'range') {
          return (!!this.dates[0] && !!this.dates[1] && (this.dates[1] > this.dates[0]));
      }
      return !!this.dates[0];
    }
    return true;
  }

  determineSpanInputStyleClass(): string {
    if (!!this.inputStyleClass) {
      return this.inputStyleClass;
    }
    if (!this.valid) {
      return 'ng-dirty ng-invalid';
    }
    return '';
  }

  onChange: (dates: Date[] | undefined) => void = () => {};
  onTouched: (dates: Date[] | undefined) => void = () => {};

  writeValue(value: Date[] | undefined): void {
    if (!!value) {
      this.dates = [...value];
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
    this.dates = [...value];
  }

  onHide(event: Event) {
    this.onClose.emit(event);
  }

  onInputBlur(event: Event) {
    this.focus = false;
    this.onBlur.emit(event);
  }

  onInputFocus(event: Event) {
    this.focus = true;
    this.onFocus.emit(event);
  }

  ngOnInit() {
    if (!!this.formControl) {
      this.dates = [...this.formControl.value];
    }
  }

  cancel() {
    this.dates = null;
    if (!!this.formControl) {
      this.formControl.setValue(this.dates);
    }
    this.onChange(this.dates);
    this.onTouched(this.dates);
    this.overlayPanel.hide();
  }

  done() {
    if (!!this.formControl) {
      this.formControl.setValue(this.dates);
    }
    this.onChange(this.dates);
    this.onTouched(this.dates);
    this.overlayPanel.hide();
  }

  showPanel(event: Event) {
    if (!this.disabled) {
      this.overlayPanel.show(event);
    }
  }

}
