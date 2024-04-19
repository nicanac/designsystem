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
import { InputTextModule } from 'primeng/inputtext';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { ButtonModule } from 'primeng/button';
import { CalendarDirective } from '../calendar/calendar.directive';
import { DatesRangePipe } from '../pipes/dates-range.pipe';
import { PositionDirective } from '../position/position.directive';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'inf-range-calendar',
  standalone: true,
  imports: [
    ButtonModule,
    CalendarModule,
    NgClass,
    OverlayPanelModule,
    FormsModule,
    ReactiveFormsModule,
    InputTextModule,
    CalendarDirective,
    PositionDirective,
    DatesRangePipe,
    TranslateModule,
  ],
  providers: [
    DatePipe,
    DatesRangePipe,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RangeCalendarComponent),
      multi: true,
    },
  ],
  templateUrl: './range-calendar.component.html',
  styleUrl: './range-calendar.component.scss',
})
export class RangeCalendarComponent implements OnInit, ControlValueAccessor {
  @ViewChild('refspanelement') spanElement!: ElementRef;
  @ViewChild('refinputfield') inputfield!: ElementRef;
  @ViewChild('refoverlaypanel') overlayPanel!: OverlayPanel;
  @ViewChild('refrangecalendar') calendar!: Calendar;

  @Input() name: string | undefined;
  @Input() minDate: Date;
  @Input() maxDate: Date;
  @Input() numberOfMonths = 1;
  @Input() disabledDates: Date[];
  @Input() disabledDays: number[];
  @Input() defaultDate: Date;
  @Input() disabled: boolean;
  @Input() placeholder: string | undefined;
  @Input() inputStyleClass: string | undefined;
  @Input() required: boolean | undefined;
  @Input() formControl: FormControl;
  @Output() onBlur: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onFocus: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onClose: EventEmitter<Event> = new EventEmitter<Event>();

  focus: boolean | null;

  selectedDatesRange: Date[] | undefined;

  constructor() {}

  get valid(): boolean {
    if (!!this.formControl) {
      return this.formControl.valid;
    }
    if (this.required) {
      return (
        this.selectedDatesRange?.length === 2 && !!this.selectedDatesRange[1]
      );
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
      this.selectedDatesRange = [...value];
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
    this.selectedDatesRange = [...value];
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
      this.selectedDatesRange = [...this.formControl.value];
    }
  }

  cancel() {
    this.selectedDatesRange = null;
    if (!!this.formControl) {
      this.formControl.setValue(this.selectedDatesRange);
    }
    this.onChange(this.selectedDatesRange);
    this.onTouched(this.selectedDatesRange);
    this.overlayPanel.hide();
  }

  done() {
    if (!!this.formControl) {
      this.formControl.setValue(this.selectedDatesRange);
    }
    this.onChange(this.selectedDatesRange);
    this.onTouched(this.selectedDatesRange);
    this.overlayPanel.hide();
  }

  showPanel(event: Event) {
    if (!this.disabled) {
      this.overlayPanel.show(event);
    }
  }
}

