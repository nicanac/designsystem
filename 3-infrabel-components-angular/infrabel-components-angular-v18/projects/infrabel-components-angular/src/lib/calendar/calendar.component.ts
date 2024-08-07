/* eslint-disable no-use-before-define */
import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
  ViewChild,
  forwardRef,
  inject,
  input,
} from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import {
  FormControl,
  FormsModule,
  NgModel,
  ReactiveFormsModule,
} from '@angular/forms';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { InputMask, InputMaskModule } from 'primeng/inputmask';
import { CalendarModule } from 'primeng/calendar';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { Button } from 'primeng/button';
import { CalendarDirective } from '../calendar/calendar.directive';
import { OverlayDirective } from '../overlay/overlay.directive';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * Represents a calendar component.
 */
@Component({
  selector: 'inf-calendar',
  standalone: true,
  imports: [
    Button,
    CalendarDirective,
    CalendarModule,
    DatePipe,
    FormsModule,
    InputMaskModule,
    NgClass,
    OverlayPanelModule,
    OverlayDirective,
    ReactiveFormsModule,
    TranslocoDirective,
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
  styleUrl: './calendar.component.scss',
})
export class CalendarComponent implements OnInit, ControlValueAccessor {
  /**
   * Reference to the span element.
   */
  @ViewChild('refspanelement') spanElement!: ElementRef;

  /**
   * Reference to the input field.
   */
  @ViewChild('refinputfield') inputMaskField!: InputMask;

  /**
   * Reference to the overlay panel.
   */
  @ViewChild('refoverlaypanel') overlayPanel!: OverlayPanel;

  /**
   * The name of the calendar component.
   */
  @Input() name?: string;

  /**
   * The placeholder text for the calendar component.
   */
  @Input() placeholder?: string;

  /**
   * The minimum selectable date for the calendar component.
   */
  @Input() minDate: Date;

  /**
   * The maximum selectable date for the calendar component.
   */
  @Input() maxDate: Date;

  /**
   * The number of months to display in the calendar component.
   */
  @Input() numberOfMonths = 1;

  /**
   * The disabled dates for the calendar component.
   */
  @Input() disabledDates: Date[];

  /**
   * The disabled days of the week for the calendar component.
   */
  @Input() disabledDays: number[];

  /**
   * The default date for the calendar component.
   */
  @Input() defaultDate: Date;

  /**
   * Indicates whether the calendar component is disabled.
   */
  @Input() disabled: boolean;

  /**
   * Indicates whether the calendar component should display time only.
   */
  @Input() timeOnly = false;

  /**
   * The CSS class for the input field of the calendar component.
   */
  @Input() inputStyleClass?: string;

  /**
   * The form control for the calendar component.
   */
  @Input() formControl?: FormControl;

  /**
   * The model for the calendar component.
   */
  @Input() model?: NgModel;

  /**
   * Event emitted when the calendar component loses focus.
   */
  @Output() onBlur: EventEmitter<Event> = new EventEmitter<Event>();

  /**
   * Event emitted when the calendar component gains focus.
   */
  @Output() onFocus: EventEmitter<Event> = new EventEmitter<Event>();

  /**
   * Event emitted when the calendar component is closed.
   */
  @Output() onClose: EventEmitter<Event> = new EventEmitter<Event>();

  /**
   * Event emitted when the calendar component is completed.
   */
  @Output() onComplete: EventEmitter<any> = new EventEmitter<any>();
  /**
   .* The id of the input
   */
  inputId = input<string>(undefined);

  /**
   * Indicates whether the calendar component has focus.
   */
  focus: boolean | null = null;

  /**
   * The selected value of the calendar component.
   */
  selectedValue?: Date | Date[];

  /**
   * The selected input value of the calendar component.
   */
  selectedInputValue?: string;

  /**
   * The disabled done button switch of the calendar component.
   */
  isDoneButtonDisabled = true;

  /**
   * Callback function that is called when the value changes.
   *
   * @param {(Date | Date[] | undefined)} value - The new value, which can be a single Date, an array of Date, or undefined.
   */
  onChange: (value: Date | Date[] | undefined) => void;

  /**
   * Callback function that is called when the value is touched.
   *
   * @param {(Date | Date[] | undefined)} value - The touched value, which can be a single Date, an array of Date, or undefined.
   */
  onTouched: (value: Date | Date[] | undefined) => void;

  protected el = inject(ElementRef);

  // Private properties
  private _showTime = false;
  private _showSeconds = false;
  private _rangeSeparator = ' > ';
  private _dateTimeSeparator = ' | ';
  private _dateMask = '99-99-9999';
  private _dateFormat = 'dd-MM-yyyy';
  private _hourFormat = '24';
  private _selectionMode: 'single' | 'range' = 'single';
  private _pattern =
    '^(?:(\\d{2})\\-(\\d{2})\\-(\\d{4}))?(?:\\s+\\|\\s+)?(?:(\\d{2}):(\\d{2})(?::(\\d{2}))?)?$';
  private _mask = this._dateMask;
  private _currentFormat = this._dateFormat;
  private _strDateTo: string;
  private _strDateFrom: string;
  private _lastSelectedValue?: Date | Date[] = undefined;

  /**
   * Creates a new instance of the CalendarComponent class.
   * @param datePipe - The DatePipe service.
   */
  constructor(private datePipe: DatePipe) {
    this._strDateFrom = this.datePipe.transform(
      new Date(2004, 9, 29),
      this._dateFormat,
    );
    this._strDateTo = this.datePipe.transform(
      new Date(2022, 2, 1),
      this._dateFormat,
    );
  }

  /**
   * Gets whether the time is shown in the calendar component.
   * @returns True if the time is shown, false otherwise.
   */
  get showTime(): boolean {
    return this._showTime;
  }

  /**
   * Gets whether the seconds are shown in the calendar component.
   * @returns True if the seconds are shown, false otherwise.
   */
  get showSeconds(): boolean {
    return this._showSeconds;
  }

  /**
   * Gets the date format of the calendar component.
   * @returns The date format.
   */
  get dateFormat(): string {
    return this._dateFormat;
  }

  /**
   * Gets the hour format of the calendar component.
   * @returns The hour format.
   */
  get hourFormat(): string {
    return this._hourFormat;
  }

  /**
   * Gets the selection mode of the calendar component.
   * @returns The selection mode.
   */
  get selectionMode(): 'single' | 'range' {
    return this._selectionMode;
  }

  /**
   * Gets the mask for the calendar component.
   * @returns The mask.
   */
  get mask(): string {
    return this._mask;
  }

  /**
   * Gets whether the form control is valid.
   * @returns True if the form control is valid, false otherwise.
   */
  get valid(): boolean {
    return this.formControl?.valid ?? this.model?.valid ?? true;
  }

  /**
   * Gets the placeholder text for the date and time input.
   * @returns The placeholder text.
   */
  get dateTimePlaceholder(): string {
    if (!!this.placeholder) {
      return this.placeholder;
    }
    if (this.isRangeSelection()) {
      return `${this._strDateFrom}${this._rangeSeparator}${this._strDateTo}`;
    }
    if (this._showTime) {
      const strTime = this._showSeconds ? '12:00:00' : '12:00';
      return this.timeOnly
        ? strTime
        : `${this._strDateTo}${this._dateTimeSeparator}${strTime}`;
    }
    return this._strDateTo;
  }

  /**
   * Sets the selection mode of the calendar component.
   * @param value - The selection mode.
   */
  @Input() set selectionMode(value: 'single' | 'range' | undefined) {
    if (!!value) {
      this._selectionMode = value;
      this._currentFormat = this.dateFormat;
      this._mask = this.isRangeSelection()
        ? `${this._dateMask}${this._rangeSeparator}${this._dateMask}`
        : this._dateMask;
    }
  }

  /**
   * Sets whether the time is shown in the calendar component.
   * @param showTime - True to show the time, false otherwise.
   */
  @Input() set showTime(showTime: boolean) {
    this._showTime = showTime;
    if (showTime) {
      this.formatAndMask('HH:mm', '99:99');
    }
  }

  /**
   * Sets whether the seconds are shown in the calendar component.
   * @param showSeconds - True to show the seconds, false otherwise.
   */
  @Input() set showSeconds(showSeconds: boolean) {
    this._showSeconds = showSeconds;
    if (showSeconds) {
      this._showTime = true;
      this.formatAndMask('HH:mm:ss', '99:99:99');
    }
  }

  /**
   * Event handler for when there is a click outside of the input and the popup of calendar.
   * @param event - The mouse event
   */
  @HostListener('document:click', ['$event'])
  onOutsideClick(event: MouseEvent) {
    if (
      !this.timeOnly &&
      this.overlayPanel &&
      this.overlayPanel.container &&
      this.inputMaskField &&
      this.inputMaskField.el.nativeElement
    ) {
      const node = event.target as Node;
      if (
        !this.overlayPanel.container.contains(node) &&
        !this.inputMaskField.el.nativeElement.contains(node)
      ) {
        this.selectedValue = this._lastSelectedValue;
      }
    }
  }

  /**
   * Writes a new value to the calendar component.
   * @param value - The new value.
   */
  writeValue(value: Date | Date[] | undefined): void {
    this.selectedValue = value;
    this.selectedInputValue = this.transform(value);
  }

  /**
   * Registers a callback function to be called when the value changes.
   * @param fn - The callback function.
   */
  registerOnChange(fn: (value: Date | Date[] | undefined) => void): void {
    this.onChange = fn;
  }

  /**
   * Registers a callback function to be called when the control is touched.
   * @param fn - The callback function.
   */
  registerOnTouched(fn: (value: Date | Date[] | undefined) => void): void {
    this.onTouched = fn;
  }

  /**
   * Sets the disabled state of the calendar component.
   * @param isDisabled - True to disable the component, false otherwise.
   */
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  /**
   * Event handler for when the overlay panel is hidden.
   * @param event - The event object.
   */
  onHide(event: Event) {
    this.onClose.emit(event);
  }

  /**
   * Event handler for when the input is completed.
   * @param event - The event object.
   */
  onInputComplete(event: any) {
    this.selectedValue = this.parseFromInputField(this.selectedInputValue);
    this.selectedInputValue = this.transform(this.selectedValue);
    this._lastSelectedValue = this.selectedValue;
    this.onChange(this.selectedValue);
    this.onTouched(this.selectedValue);
    this.onComplete.emit(event);
  }

  /**
   * Event handler for when the input loses focus.
   * @param event - The event object.
   */
  onInputBlur(event: Event) {
    this.focus = false;
    this.onBlur.emit(event);
  }

  /**
   * Event handler for when the input gains focus.
   * @param event - The event object.
   */
  onInputFocus(event: Event) {
    this.focus = true;
    this.onFocus.emit(event);
  }

  /**
   * Event handler for keydown events on the input.
   * @param event - The event object.
   */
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

  /**
   * Initializes the calendar component.
   */
  ngOnInit() {
    if (!!this.formControl) {
      this.selectedValue = this.formControl.value;
    }
  }

  /**
   * Cancels the selection in the calendar component.
   */
  cancel() {
    this.selectedValue = undefined;
    this.selectedInputValue = undefined;
    this._lastSelectedValue = undefined;
    this.onChange(this.selectedValue);
    this.onTouched(this.selectedValue);
    this.overlayPanel.hide();
  }

  /**
   * Completes the selection in the calendar component.
   */
  done() {
    this.selectedInputValue = this.transform(this.selectedValue);
    this._lastSelectedValue = this.selectedValue;
    this.onChange(this.selectedValue);
    this.onTouched(this.selectedValue);
    this.overlayPanel.hide();
  }

  /**
   * Event handler for when a date is selected in the calendar.
   * @param date - The selected date.
   */
  onDateSelectInCalendar(date: Date) {
    if (this.timeOnly) {
      this.selectedValue = date;
      this.selectedInputValue = this.transform(date);
      this.onChange(this.selectedValue);
      this.onTouched(this.selectedValue);
      return;
    }
    if (this.isRangeSelection()) {
      const datesRange = this.selectedValue as Date[];
      if (!!datesRange?.[1]) {
        this.isDoneButtonDisabled = false;
      }
      return;
    }
    this.isDoneButtonDisabled = false;
  }

  /**
   * Shows the overlay panel of the calendar component.
   * @param event - The event object.
   */
  showPanel(event: Event) {
    if (!this.disabled) {
      this.overlayPanel.show(event);
      this.isDoneButtonDisabled = true;
    }
  }

  /**
   * Checks if the selection mode is 'single'.
   * @returns True if the selection mode is 'single', false otherwise.
   */
  isSingleSelection(): boolean {
    return this.selectionMode === 'single';
  }

  /**
   * Checks if the selection mode is 'range'.
   * @returns True if the selection mode is 'range', false otherwise.
   */
  isRangeSelection(): boolean {
    return this.selectionMode === 'range';
  }

  /**
   * Determines the CSS class for the span and input elements.
   * @returns The CSS class.
   */
  determineSpanInputStyleClass(): string {
    if (!!this.inputStyleClass) {
      return !this.valid
        ? `${this.inputStyleClass} ng-invalid`
        : this.inputStyleClass;
    }
    return !this.valid ? 'ng-invalid' : '';
  }

  /**
   * Formats the value and updates the mask.
   * @param formatValue - The format value.
   * @param maskValue - The mask value.
   */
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

  /**
   * Parses the value from the input field.
   * @param text - The input field value.
   * @returns The parsed value.
   */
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

  /**
   * Transforms the value to a string representation.
   * @param value - The value to transform.
   * @returns The string representation of the value.
   */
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

  /**
   * Parses a date from a string.
   * @param text - The string representation of the date.
   * @returns The parsed date.
   */
  private parseDate(text: string): Date | undefined {
    const regex = new RegExp(this._pattern);
    const match = text.match(regex);
    if (!match) return undefined;

    const [, strDay, strMonth, strYear, strHours, strMinutes, strSeconds] =
      match;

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

