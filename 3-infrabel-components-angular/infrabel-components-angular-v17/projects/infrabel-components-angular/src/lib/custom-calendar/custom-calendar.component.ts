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
import { TranslateModule } from '@ngx-translate/core';
import { InputTextModule } from 'primeng/inputtext';
import { InputMask, InputMaskModule } from 'primeng/inputmask';
import { CalendarModule } from 'primeng/calendar';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { ButtonModule } from 'primeng/button';
import { CalendarDirective } from '../calendar/calendar.directive';
import { PositionDirective } from '../position/position.directive';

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
    InputMaskModule,
    TranslateModule,
    CalendarDirective,
    PositionDirective,
    DatePipe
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

  @Input() name: string | undefined;
  @Input() placeholder: string | undefined;
  @Input() minDate: Date;
  @Input() maxDate: Date;
  @Input() numberOfMonths = 1;
  @Input() disabledDates: Date[];
  @Input() disabledDays: number[];
  @Input() defaultDate: Date;
  @Input() disabled: boolean;
  @Input() inputStyleClass: string | undefined;
  @Input() formControl: FormControl | undefined;
  @Input() model: NgModel | undefined;
  @Output() onBlur: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onFocus: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onClose: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() onComplete: EventEmitter<any> = new EventEmitter<any>();

  focus: boolean | null;

  selectedValue: Date | Date[] | undefined;

  selectedInputValue: string | undefined;

  private _rangeSeparator = ' - ';
  private _mask = '99/99/9999';
  private _dateFormat = 'dd/MM/yyyy';
  private _selectionMode: 'single' | 'range' = 'single';
  private _pattern = '^(\\d{2})\\/(\\d{2})\\/(\\d{4})$';

  constructor(private datePipe: DatePipe) {}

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
    if (!!this.formControl) {
      return this.formControl.valid;
    }
    if (!!this.model) {
      return this.model.valid;
    }
    return true;
  }

  @Input() set selectionMode(value: 'single' | 'range' | undefined) {
    if (!!value) {
      this._selectionMode = value;
      this._mask = this.isRangeSelection() ?
        `99/99/9999${this._rangeSeparator}99/99/9999` : '99/99/9999';
    }
  }

  onChange: (dates: Date | Date[] | undefined) => void = () => {};
  onTouched: (dates: Date | Date[] | undefined) => void = () => {};

  writeValue(value: Date | Date[] | undefined): void {
    if (!!value) {
      this.selectedValue = value;
      this.selectedInputValue = this.transform(value);
    }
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

  onValueChange(value: Date | Date[] | undefined) {
    this.selectedValue = value;
    this.selectedInputValue = this.transform(value);
  }

  onInputValueChange(value: string | undefined) {
    this.selectedInputValue = value;
    this.selectedValue = this.parseFromInputField(value);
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
    this.onValueChange(undefined);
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

  transform(value: Date | Date[] | undefined): string | undefined {
    if (this.isSingleSelection()) {
      const date = value as Date;
      return !!date ? this.datePipe.transform(date, this.dateFormat) : '';
    }
    if (this.isRangeSelection()) {
      const datesRange = value as Date[];
      if (!datesRange?.[0] || !datesRange?.[1]) {
        return undefined;
      }
      const startDate = this.datePipe.transform(datesRange[0], this.dateFormat);
      const endDate = this.datePipe.transform(datesRange[1], this.dateFormat);
      return `${startDate} - ${endDate}`;
    }
    return undefined;
  }

  private parseFromInputField(text: string): Date | Date[] | null {
    if (!text || text.trim().length === 0) {
      return undefined;
    }
    if (this.isSingleSelection()) {
      return this.parseDate(text);
    }
    if (this.isRangeSelection) {
      const tokens = text.split(this._rangeSeparator);
      if (tokens?.length !== 2) {
        return undefined;
      }
      if (!tokens[0] || !tokens[1]) {
        return undefined;
      }
      const date1 = this.parseDate(tokens[0].trim());
      const date2 = this.parseDate(tokens[1].trim());
      if (!date1 || !date2) {
        return undefined;
      }
      return [ date1, date2 ];
    }
    return undefined;
  }

  private parseDate(text: string): Date | undefined {
    const regex = new RegExp(this._pattern);
    const match = text.match(regex);
    if (!match) {
      return undefined;
    }
    const [, day, month, year] = match.map(Number);
    const date = new Date(year, month - 1, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() + 1 !== month ||
      date.getDate() !== day
    ) {
      return undefined;
    }
    return date;
  }
}
