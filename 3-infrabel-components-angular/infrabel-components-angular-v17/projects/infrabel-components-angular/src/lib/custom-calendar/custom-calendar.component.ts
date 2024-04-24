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
import { TranslateModule } from '@ngx-translate/core';
import { InputTextModule } from 'primeng/inputtext';
import { CalendarModule } from 'primeng/calendar';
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
export class CustomCalendarComponent implements OnInit, ControlValueAccessor {
  @ViewChild('refspanelement') spanElement!: ElementRef;
  @ViewChild('refinputfield') inputfield!: ElementRef;
  @ViewChild('refoverlaypanel') overlayPanel!: OverlayPanel;

  @Input() name: string | undefined;
  @Input() selectionMode: 'single' | 'range' | undefined = 'single';
  @Input() placeholder: string | undefined;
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
  @Output() onInput: EventEmitter<any> = new EventEmitter<any>();
  @Output() onClose: EventEmitter<Event> = new EventEmitter<Event>();

  focus: boolean | null;

  isKeydown: boolean | null;

  selectedValue: Date | Date[] | undefined;

  rangeSeparator = ' - ';

  private _dateFormat = 'dd/MM/yyyy';
  private _pattern = '^(\\d{2})\\/(\\d{2})\\/(\\d{4})$';

  constructor(private datePipe: DatePipe) {}

  get dateFormat(): string {
    return this._dateFormat;
  }

  get valid(): boolean {
    if (!!this.formControl) {
      return this.formControl.valid;
    }
    if (this.required) {
      return ( !!this.selectedValue );
    }
    return true;
  }

  @Input() set dateSeparator(value: string | undefined) {
    if (!!value) {
      this._dateFormat = `dd${value}MM${value}yyyy`;
      this._pattern = `^(\\d{2})\\${value}(\\d{2})\\${value}(\\d{4})$`;
    }
  };

  determineSpanInputStyleClass(): string {
    if (!!this.inputStyleClass) {
      return this.inputStyleClass;
    }
    if (!this.valid) {
      return 'ng-dirty ng-invalid';
    }
    return '';
  }

  onChange: (dates: Date | Date[] | undefined) => void = () => {};
  onTouched: (dates: Date | Date[] | undefined) => void = () => {};

  writeValue(value: Date | Date[] | undefined): void {
    if (!!value) {
      this.selectedValue = value;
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
  }

  onHide(event: Event) {
    this.onClose.emit(event);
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
    this.isKeydown = true;
    if (this.overlayPanel.overlayVisible) {
      if (event.keyCode === 27) {
        // ESC
        this.inputfield.nativeElement.focus();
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

  onInputField(event: KeyboardEvent | any) {
    if (!this.isKeydown) {
        return;
    }
    this.isKeydown = false;
    const text = (<HTMLInputElement>event.target).value;
    const value = this.parseFromInputField(text);
    if (this.isSingleSelection() && !!value) {
      this.onValueChange(value);
    } else if (this.isRangeSelection() && !!value) {
      const dates = value as Date[];
      if (!!dates?.[0] && !!dates?.[1]) {
        this.onValueChange(value);
      }
    }
    this.onInput.emit(event);
    console.log(this.selectedValue);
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

  isSingleSelection(): boolean {
    return this.selectionMode === 'single';
  }

  isRangeSelection(): boolean {
    return this.selectionMode === 'range';
  }

  transform(value: Date | Date[] | null): string {
    if (this.isSingleSelection()) {
      const date = value as Date;
      return !!date ? this.datePipe.transform(date, this.dateFormat) : '';
    }
    if (this.isRangeSelection()) {
      const datesRange = value as Date[];
      if (!datesRange?.[0] || !datesRange?.[1]) {
        return '';
      }
      const startDate = this.datePipe.transform(datesRange[0], this.dateFormat);
      const endDate = this.datePipe.transform(datesRange[1], this.dateFormat);
      return `${startDate} - ${endDate}`;
    }
    return '';
  }

  private parseFromInputField(text: string): Date | Date[] | null {
    if (!text || text.trim().length === 0) {
      return null;
    }
    if (this.isSingleSelection()) {
      return this.parseDate(text);
    }
    if (this.isRangeSelection) {
      const tokens = text.split(this.rangeSeparator);
      if (tokens?.length !== 2) {
        return null;
      }
      if (!tokens[0] || !tokens[1]) {
        return null;
      }
      return [
        this.parseDate(tokens[0].trim()),
        this.parseDate(tokens[1].trim())
      ];
    }
    return null;
  }

  private parseDate(text: string): Date | null {
    const regex = new RegExp(this._pattern);
    const match = text.match(regex);
    if (!match) {
      return null;
    }
    const [, day, month, year] = match.map(Number);
    const date = new Date(year, month - 1, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() + 1 !== month ||
      date.getDate() !== day
    ) {
      return null;
    }
    return date;
  }
}
