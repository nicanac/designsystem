/* eslint-disable no-use-before-define */
import {
  AfterViewInit,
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
import { TranslateModule } from '@ngx-translate/core';
import { InputTextModule } from 'primeng/inputtext';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { ButtonModule } from 'primeng/button';
import { CalendarDirective } from '../calendar/calendar.directive';
import { PositionDirective } from '../position/position.directive';
import { DatesRangePipe } from '../pipes/dates-range.pipe';

@Component({
  selector: 'inf-custom-calendar',
  standalone: true,
  imports: [
    ButtonModule,
    CalendarModule,
    NgClass,
    OverlayPanelModule,
    FormsModule,
    ReactiveFormsModule,
    InputTextModule,
    TranslateModule,
    CalendarDirective,
    PositionDirective,
    DatePipe,
    DatesRangePipe
  ],
  providers: [
    DatePipe,
    DatesRangePipe,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomCalendarComponent),
      multi: true,
    },
  ],
  templateUrl: './custom-calendar.component.html',
  styleUrl: './custom-calendar.component.scss'
})
export class CustomCalendarComponent implements OnInit, AfterViewInit, ControlValueAccessor {
  @ViewChild('refspanelement') spanElement!: ElementRef;
  @ViewChild('refinputmask') inputfield!: ElementRef;
  @ViewChild('refoverlaypanel') overlayPanel!: OverlayPanel;
  @ViewChild('refcalendar') calendar!: Calendar;

  @Input() selectionMode: 'single' | 'range' | undefined = 'single';;
  @Input() name: string | undefined;
  @Input() placeholder: string | undefined = 'dd/mm/yyyy';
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

  constructor() {}

  get valid(): boolean {
    if (!!this.formControl) {
      return this.formControl.valid;
    }
    if (this.required) {
      return ( !!this.selectedValue );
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

  onChange: (dates: Date | undefined) => void = () => {};
  onTouched: (dates: Date | undefined) => void = () => {};

  writeValue(value: Date | undefined): void {
    if (!!value) {
      this.selectedValue = value;
    }
  }

  registerOnChange(fn: (value: Date | undefined) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: (value: Date | undefined) => void): void {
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

  ngAfterViewInit() {
    console.log(this.calendar);
    // this.calendar.selectionMode = 'single';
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
