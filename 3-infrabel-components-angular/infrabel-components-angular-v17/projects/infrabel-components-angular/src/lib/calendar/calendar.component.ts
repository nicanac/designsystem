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
import {
  FormControl,
  FormsModule,
  NgModel,
  ReactiveFormsModule,
} from '@angular/forms';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { InputMask, InputMaskModule } from 'primeng/inputmask';
import { CalendarModule } from 'primeng/calendar';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { ButtonModule } from 'primeng/button';
import { CalendarDirective } from '../calendar/calendar.directive';
import { OverlayDirective } from '../overlay/overlay.directive';

@Component({
  selector: 'inf-calendar',
  standalone: true,
  imports: [
    ButtonModule,
    CalendarDirective,
    CalendarModule,
    DatePipe,
    FormsModule,
    InputMaskModule,
    NgClass,
    OverlayPanelModule,
    OverlayDirective,
    ReactiveFormsModule,
    TranslateModule,
  ],
  providers: [
    DatePipe,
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
  @ViewChild('refinputfield') inputMaskField!: InputMask;
  @ViewChild('refoverlaypanel') overlayPanel!: OverlayPanel;

  @Input() name?: string;
  @Input() placeholder?: string;
  @Input() minDate: Date;
  @Input() maxDate: Date;
  @Input() numberOfMonths = 1;
  @Input() disabledDates: Date[];
  @Input() disabledDays: number[];
  @Input() defaultDate: Date;
  @Input() disabled: boolean;
  @Input() timeOnly = false;
  @Input() inputStyleClass?: string;
  @Input() formControl?: FormControl;
  @Input() model?: NgModel;

  @Output() onBlur: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onFocus: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onClose: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onComplete: EventEmitter<any> = new EventEmitter<any>();

  focus: boolean | null = null;

  selectedValue?: Date | Date[];
  selectedInputValue?: string;

  private _showTime = false;
  private _showSeconds = false;
  private _rangeSeparator = ' > ';
  private _dateTimeSeparator = ' | ';
  private _dateMask = '99-99-9999';
  private _dateFormat = 'dd-MM-yyyy';
  private _hourFormat = '24';
  private _selectionMode: 'single' | 'range' = 'single';

  private _pattern = '^(?:(\\d{2})\\-(\\d{2})\\-(\\d{4}))?(?:\\s+\\|\\s+)?(?:(\\d{2}):(\\d{2})(?::(\\d{2}))?)?$';

  private _mask = this._dateMask;
  private _currentFormat = this._dateFormat;

  private _strDateTo: string;
  private _strDateFrom: string;

  constructor(private datePipe: DatePipe) {
    this._strDateFrom = this.datePipe.transform(new Date(2004, 9, 29), this._dateFormat);
    this._strDateTo = this.datePipe.transform(new Date(2022, 2, 1), this._dateFormat);
  }

  get showTime(): boolean {
    return this._showTime;
  }

  get showSeconds(): boolean {
    return this._showSeconds;
  }

  get dateFormat(): string {
    return this._dateFormat;
  }

  get hourFormat(): string {
    return this._hourFormat;
  }

  get selectionMode(): 'single' | 'range' {
    return this._selectionMode;
  }

  get mask(): string {
    return this._mask;
  }

  get valid(): boolean {
    return this.formControl?.valid ?? this.model?.valid ?? true;
  }

  get dateTimePlaceholder(): string {
    if (!!this.placeholder) {
      return this.placeholder;
    }
    if (this.isRangeSelection()) {
      return `${this._strDateFrom}${this._rangeSeparator}${this._strDateTo}`;
    }
    if (this._showTime) {
      const strTime = this._showSeconds ? '12:00:00' : '12:00';
      return this.timeOnly ?
        strTime :
        `${this._strDateTo}${this._dateTimeSeparator}${strTime}`;
    }
    return this._strDateTo;
  }

  @Input() set selectionMode(value: 'single' | 'range' | undefined) {
    if (!!value) {
      this._selectionMode = value;
      this._currentFormat = this.dateFormat;
      this._mask = this.isRangeSelection()
        ? `${this._dateMask}${this._rangeSeparator}${this._dateMask}`
        : this._dateMask;
    }
  }

  @Input() set showTime(showTime: boolean) {
    this._showTime = showTime;
    if (showTime) {
      this.formatAndMask('HH:mm', '99:99');
    }
  }

  @Input() set showSeconds(showSeconds: boolean) {
    this._showSeconds = showSeconds;
    if (showSeconds) {
        this._showTime = true;
        this.formatAndMask('HH:mm:ss', '99:99:99');
    }
  }

  onChange: (dates: Date | Date[] | undefined) => void = () => {};
  onTouched: (dates: Date | Date[] | undefined) => void = () => {};

  writeValue(value: Date | Date[] | undefined): void {
    this.selectedValue = value;
    this.selectedInputValue = this.transform(value);
  }

  registerOnChange(fn: (value: Date | Date[] | undefined) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: (value: Date | Date[] | undefined) => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onHide(event: Event) {
    this.onClose.emit(event);
  }

  onInputComplete(event: any) {
    this.selectedValue = this.parseFromInputField(this.selectedInputValue);
    this.selectedInputValue = this.transform(this.selectedValue);
    this.onComplete.emit(event);
  }

  onInputBlur(event: Event) {
    this.focus = false;
    this.onBlur.emit(event);
    this.onChange(this.selectedValue);
    this.onTouched(this.selectedValue);
  }

  onInputFocus(event: Event) {
    this.focus = true;
    this.onFocus.emit(event);
  }

  onInputKeydown(event: any) {
    if (this.overlayPanel.overlayVisible) {
      if (event.keyCode === 27) {
        // ESC
        this.inputMaskField.focus();
        this.overlayPanel.overlayVisible = false;
        event.preventDefault();
        return;
      }
      if (event.keyCode === 13) {
        // ENTER
        this.overlayPanel.overlayVisible = false;
        event.preventDefault();
        return;
      }
      if (event.keyCode === 9) {
        // TAB
        this.overlayPanel.overlayVisible = false;
        return;
      }
    }
  }

  ngOnInit() {
    if (!!this.formControl) {
      this.selectedValue = this.formControl.value;
    }
  }

  cancel() {
    this.selectedValue = undefined;
    this.selectedInputValue = undefined;
    if (!!this.formControl) {
      this.formControl.setValue(this.selectedValue);
    }
    this.onChange(this.selectedValue);
    this.onTouched(this.selectedValue);
    this.overlayPanel.hide();
  }

  done() {
    this.selectedInputValue = this.transform(this.selectedValue);
    if (!!this.formControl) {
      this.formControl.setValue(this.selectedValue);
    }
    this.onChange(this.selectedValue);
    this.onTouched(this.selectedValue);
    this.overlayPanel.hide();
  }

  onDateSelectInCalendar(date: Date) {
    if (this.timeOnly) {
      this.selectedValue = date;
      this.selectedInputValue = this.transform(date);
    }
  }

  showPanel(event: Event) {
    if (!this.disabled) {
      this.overlayPanel.show(event);
    }
  }

  isSingleSelection(): boolean {
    return this.selectionMode === 'single';
  }

  isRangeSelection(): boolean {
    return this.selectionMode === 'range';
  }

  determineSpanInputStyleClass(): string {
    if (!!this.inputStyleClass) {
      return !this.valid
        ? `${this.inputStyleClass} ng-invalid`
        : this.inputStyleClass;
    }
    return !this.valid ? 'ng-invalid' : '';
  }

  private formatAndMask(formatValue: string, maskValue: string) {
    if (this.timeOnly) {
      this._currentFormat = formatValue;
      this._mask = this.isRangeSelection()
        ? `${maskValue}${this._rangeSeparator}${maskValue}`
        : maskValue;
      return;
    }
    this._currentFormat = `${this.dateFormat}${this._dateTimeSeparator}${formatValue}`;
    const dateTimeMask = `${this._dateMask}${this._dateTimeSeparator}${maskValue}`;
    this._mask = this.isRangeSelection()
      ? `${dateTimeMask}${this._rangeSeparator}${dateTimeMask}`
      : dateTimeMask;
  }

  private parseFromInputField(text: string | undefined): Date | Date[] | null {
    if (!text?.trim()) return undefined;
    if (this.isSingleSelection()) return this.parseDate(text);
    const tokens = text.split(this._rangeSeparator);
    if (tokens?.length === 2) {
      const [date1, date2] = tokens.map((t) => this.parseDate(t.trim()));
      return date1 && date2 ? [date1, date2] : undefined;
    }
    return undefined;
  }

  private transform(value: Date | Date[] | undefined): string | undefined {
    if (this.isSingleSelection()) {
      const date = value as Date;
      return date ? this.datePipe.transform(date, this._currentFormat) : '';
    }
    if (this.isRangeSelection()) {
      const datesRange = value as Date[];
      if (datesRange?.length === 2) {
        const [startDate, endDate] = datesRange.map((date) =>
          this.datePipe.transform(date, this._currentFormat),
        );
        return `${startDate} - ${endDate}`;
      }
    }
    return undefined;
  }

  private parseDate(text: string): Date | undefined {
    const regex = new RegExp(this._pattern);
    const match = text.match(regex);
    if (!match)
      return undefined;

    const [, strDay, strMonth, strYear, strHours, strMinutes, strSeconds ] = match;

    const now = new Date();
    const day = this.timeOnly ? now.getDay() : parseInt(strDay);
    const month = this.timeOnly ? now.getMonth() : parseInt(strMonth) - 1;
    const year = this.timeOnly ? now.getFullYear() : parseInt(strYear);
    const hours = parseInt(strHours || '0');
    const minutes = parseInt(strMinutes || '0');
    const seconds = parseInt(strSeconds || '0');
    const date = new Date(year, month, day, hours, minutes, seconds);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month ||
      date.getDate() !== day ||
      date.getHours() !== hours ||
      date.getMinutes() !== minutes ||
      date.getSeconds() !== seconds
    ) {
        return undefined;
    }
    return date;
  }
}

