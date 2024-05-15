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
import { FormControl, FormsModule, NgModel, ReactiveFormsModule } from '@angular/forms';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { InputTextModule } from 'primeng/inputtext';
import { InputMask, InputMaskModule } from 'primeng/inputmask';
import { CalendarModule } from 'primeng/calendar';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { ButtonModule } from 'primeng/button';
import { CalendarDirective } from '../calendar/calendar.directive';
import { PositionDirective } from '../position/position.directive';
import { InfUtils } from '../inf-utils';

@Component({
  selector: 'inf-custom-calendar',
  standalone: true,
  imports: [
    ButtonModule,
    CalendarDirective,
    CalendarModule,
    DatePipe,
    FormsModule,
    InputTextModule,
    InputMaskModule,
    NgClass,
    OverlayPanelModule,
    PositionDirective,
    ReactiveFormsModule,
    TranslateModule
  ],
  providers: [
    DatePipe,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomCalendarComponent),
      multi: true,
    },
  ],
  templateUrl: './custom-calendar.component.html',
  styleUrl: './custom-calendar.component.scss'
})
export class CustomCalendarComponent implements OnInit, ControlValueAccessor {
  @ViewChild('refspanelement') spanElement!: ElementRef;
  @ViewChild('refinputfield') inputMaskField!: InputMask;
  @ViewChild('refoverlaypanel') overlayPanel!: OverlayPanel;

  @Input() name?: string;
  @Input() placeholder?: string;
  @Input() minDate: Date;
  @Input() maxDate: Date;
  @Input() numberOfMonths = 1;
  @Input() hourFormat = '24';
  @Input() disabledDates: Date[];
  @Input() disabledDays: number[];
  @Input() defaultDate: Date;
  @Input() disabled: boolean;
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
  private _rangeSeparator = ' - ';
  private _mask = '99/99/9999';
  private _dateFormat = 'dd/MM/yyyy';
  private _selectionMode: 'single' | 'range' = 'single';
  private _pattern = '^(\\d{2})\\/(\\d{2})\\/(\\d{4})(?: (\\d{2})\\:(\\d{2})(?:\\:(\\d{2}))?)?$';

  private _hourSpanUnit = 'h';
  private _minuteSpanUnit = 'm';
  private _secondSpanUnit = 's';

  private _currentFormat: string;

  private destroy$ = InfUtils.destroy();

  constructor(private datePipe: DatePipe, private translate: TranslateService) {
    this.translate.onLangChange.pipe(this.destroy$()).subscribe(() => {
      this._hourSpanUnit = this.translate.instant('infrabel.units.hour.short');
    });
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

  get selectionMode(): 'single' | 'range' {
    return this._selectionMode;
  }

  get mask(): string {
    return this._mask;
  }

  get valid(): boolean {
    return this.formControl?.valid ?? this.model?.valid ?? true;
  }

  @Input() set selectionMode(value: 'single' | 'range' | undefined) {
    if (!!value) {
      this._selectionMode = value;
      this._currentFormat = this.dateFormat;
      this._mask = this.isRangeSelection()
        ? `99/99/9999${this._rangeSeparator}99/99/9999`
        : '99/99/9999';
    }
  }

  @Input() set showTime(showTime: boolean) {
    this._showTime = showTime;
    if (showTime) {
      this._currentFormat = `${this.dateFormat} HH:mm`;
      const dateTimeMask = '99/99/9999 99:99';
      this._mask = this.isRangeSelection()
        ? `${dateTimeMask}${this._rangeSeparator}${dateTimeMask}`
        : dateTimeMask;
    }
  }

  @Input() set showSeconds(showSeconds: boolean) {
    this._showSeconds = showSeconds;
    if (showSeconds) {
      this._currentFormat = `${this.dateFormat} HH:mm:ss`;
      const dateTimeMask = '99/99/9999 99:99:99';
      this._mask = this.isRangeSelection()
        ? `${dateTimeMask}${this._rangeSeparator}${dateTimeMask}`
        : dateTimeMask;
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
      return !this.valid ? `${this.inputStyleClass} ng-invalid` : this.inputStyleClass;
    }
    return !this.valid ? 'ng-invalid' : '';
  }

  private parseFromInputField(text: string | undefined): Date | Date[] | null {
    if (!text?.trim())
      return undefined;
    if (this.isSingleSelection())
      return this.parseDate(text);
    const tokens = text.split(this._rangeSeparator);
    if (tokens?.length === 2) {
      const [date1, date2] = tokens.map(t => this.parseDate(t.trim()));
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
        const [startDate, endDate] = datesRange.map(date => this.datePipe.transform(date, this._currentFormat));
        return `${startDate} - ${endDate}`;
      }
    }
    return undefined;
  }

  private parseDate(text: string): Date | undefined {
    const regex = new RegExp(this._pattern);
    const match = text.match(regex);
    if (!match) {
      return undefined;
    }
    const [, day, month, year, hour, min, sec] = match.map(Number);
    const hours = !hour ? 0 : hour;
    const minutes = !min ? 0 : min;
    const seconds = !sec ? 0 : sec;
    const date = new Date(year, month - 1, day, hours, minutes, seconds);

    if (
      date.getFullYear() !== year ||
      date.getMonth() + 1 !== month ||
      date.getDate() !== day  ||
      date.getHours() !== hours ||
      date.getMinutes() !== minutes ||
      date.getSeconds() !== seconds
    ) {
      return undefined;
    }
    return date;
  }
}
