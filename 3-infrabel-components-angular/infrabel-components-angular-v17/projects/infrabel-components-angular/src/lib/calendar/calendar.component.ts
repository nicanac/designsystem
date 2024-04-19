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
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputMaskModule } from '@ngneat/input-mask';
import { DatesRangePipe } from '../pipes/dates-range.pipe';
import { CalendarDirective } from '../calendar/calendar.directive';
import { PositionDirective } from '../position/position.directive';


@Component({
  selector: 'inf-calendar',
  standalone: true,
  imports: [
    ButtonModule,
    CalendarModule,
    CommonModule,
    NgClass,
    OverlayPanelModule,
    FormsModule,
    ReactiveFormsModule,
    InputMaskModule,
    InputTextModule,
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
  @ViewChild('refinputmask') inputMask!: ElementRef;
  @ViewChild('refoverlaypanel') overlayPanel!: OverlayPanel;
  @ViewChild('refcalendar') calendar!: Calendar;

  @Input() selectionMode: 'single' | 'range' | undefined = 'single';
  @Input() name: string | undefined;
  @Input() minDate: Date;
  @Input() maxDate: Date;
  @Input() numberOfMonths = 1;
  @Input() disabledDates: Date[];
  @Input() disabledDays: number[];
  @Input() defaultDate: Date;
  @Input() disabled: boolean;
  @Input() inputStyleClass: string | undefined;
  @Input() required: boolean | undefined;
  @Input() formControl: FormControl;
  @Output() onBlur: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onFocus: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onClose: EventEmitter<Event> = new EventEmitter<Event>();

  focus: boolean | null;

  selectedValue: Date | undefined;

  placeholder: string;

  dateInputMask: any;

  constructor() {
  }

  get valid(): boolean {
    /* if (!!this.formControl) {
      return this.formControl.valid;
    }
    if (this.required) {
      if (this.selectionMode === 'range') {
          return (!!this.dates[0] && !!this.dates[1] && (this.dates[1] > this.dates[0]));
      }
      return !!this.dates[0];
    } */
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

  onChange: (value: Date) => void = () => {};
  onTouched: (value: Date) => void = () => {};

  writeValue(value: Date): void {
    if (!!value) {
      this.selectedValue = value;
    }
  }

  registerOnChange(fn: (value: Date) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: (value: Date) => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onValueChange(value: Date) {
    this.selectedValue = value;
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
      this.selectedValue = this.formControl.value;
    }
  }

  cancel() {
    this.selectedValue = null;
    if (!!this.formControl) {
      this.formControl.setValue(this.selectedValue);
    }
    this.onChange(this.selectedValue);
    this.onTouched(this.selectedValue);
    this.overlayPanel.hide();
  }

  done() {
    if (!!this.formControl) {
      this.formControl.setValue(this.selectedValue);
    }
    this.onChange(this.selectedValue);
    this.onTouched(this.selectedValue);
    this.overlayPanel.hide();
  }

  showPanel(event: Event) {
    if (!this.disabled) {
      this.overlayPanel.show(event);
    }
  }
}
