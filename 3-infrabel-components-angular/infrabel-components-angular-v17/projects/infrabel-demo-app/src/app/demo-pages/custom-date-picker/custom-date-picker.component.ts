import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  NgForm,
  NgModel,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import {
  CustomCalendarComponent,
  DatesBetweenDirective,
  DatesRangeDirective,
  DatesValidatorService
} from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-custom-date-picker',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CalendarModule,
    DemoPageTitleComponent,
    CustomCalendarComponent,
    DatesBetweenDirective,
    DatesRangeDirective,
    JsonPipe
  ],
  templateUrl: './custom-date-picker.component.html',
  styleUrl: './custom-date-picker.component.scss'
})
export class CustomDatePickerComponent implements OnInit {
  @ViewChild('infcal1form') infCal1Form: NgForm;
  @ViewChild('infcal2form') infCal2Form: NgForm;

  minDate: Date;
  maxDate: Date;

  infCal1Value = new Date();
  infCal2Values: Date[];

  infCal1: NgModel;
  infCal2: NgModel;

  infCal7Value = new Date();
  infCal8Values: Date[];

  infCal7: NgModel;
  infCal8: NgModel;

  infCal11Value = new Date();
  infCal12Values: Date[];

  infCal11: NgModel;
  infCal12: NgModel;

  dateFormGroup: FormGroup;
  datesFormGroup: FormGroup;

  dateTimeFormGroup: FormGroup;
  dateTimesFormGroup: FormGroup;

  dateTimeSecondFormGroup: FormGroup;
  dateTimeSecondsFormGroup: FormGroup;

  displayFormatDate = 'dd/MM/YYYY';
  displayFormatDateTime = 'dd/MM/yyyy HH:mm:ss';

  constructor(
    private formBuilder: FormBuilder,
    private datesValidator: DatesValidatorService) {
    this.minDate = new Date(2024, this.infCal1Value.getMonth() - 1, 1);
    this.maxDate = new Date(2024, this.infCal1Value.getMonth() + 3, 1);
    this.infCal2Values = [new Date(), this.tomorrow()];
    this.infCal8Values = [new Date(), this.tomorrow()];
    this.infCal12Values = [new Date(), this.tomorrow()];
  }

  get dateFormControl(): FormControl {
    return this.dateFormGroup.get('date') as FormControl;
  }

  get datesFormControl(): FormControl {
    return this.datesFormGroup.get('dates') as FormControl;
  }

  get dateTimeFormControl(): FormControl {
    return this.dateTimeFormGroup.get('dateTime') as FormControl;
  }

  get dateTimesFormControl(): FormControl {
    return this.dateTimesFormGroup.get('dateTimes') as FormControl;
  }

  get dateTimeSecondFormControl(): FormControl {
    return this.dateTimeSecondFormGroup.get('dateTime') as FormControl;
  }

  get dateTimeSecondsFormControl(): FormControl {
    return this.dateTimeSecondsFormGroup.get('dateTimes') as FormControl;
  }

  ngOnInit(): void {
    this.dateFormGroup = this.formBuilder.group({
      date: [ new Date(), [
        Validators.required,
        this.datesValidator.between(this.minDate, this.maxDate)
      ]]
    });
    this.datesFormGroup = this.formBuilder.group({
      dates: [ [ this.yesterday(), this.tomorrow() ], [
        Validators.required,
        this.datesValidator.between(this.minDate, this.maxDate),
        this.datesValidator.range()
      ]]
    });
    this.dateTimeFormGroup = this.formBuilder.group({
      dateTime: [ new Date(), [
        Validators.required,
        this.datesValidator.between(this.minDate, this.maxDate)
      ]]
    });
    this.dateTimesFormGroup = this.formBuilder.group({
      dateTimes: [ [ this.yesterday(), this.tomorrow() ], [
        Validators.required,
        this.datesValidator.between(this.minDate, this.maxDate),
        this.datesValidator.range()
      ]]
    });
    this.dateTimeSecondFormGroup = this.formBuilder.group({
      dateTime: [ new Date(), [
        Validators.required,
        this.datesValidator.between(this.minDate, this.maxDate)
      ]]
    });
    this.dateTimeSecondsFormGroup = this.formBuilder.group({
      dateTimes: [ [ this.yesterday(), this.tomorrow() ], [
        Validators.required,
        this.datesValidator.between(this.minDate, this.maxDate),
        this.datesValidator.range()
      ]]
    });
  }

  onSubmit(f: NgForm) {
     if (f.valid) {
      console.log('Valid', this.infCal1Value);
    } else {
      console.log('Invalid', this.infCal1Value);
    }
  }

  onReactiveFormSubmit(c: FormControl) {
    if (c.valid) {
      console.log('Valid', c.value);
    } else {
      console.log('Invalid', c.value, c.errors);
    }
  }

  private tomorrow(): Date {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d;
  }

  private yesterday(): Date {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d;
  }
}
