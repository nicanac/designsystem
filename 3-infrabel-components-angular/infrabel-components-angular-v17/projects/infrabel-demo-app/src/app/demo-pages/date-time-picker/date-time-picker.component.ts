import { Component, OnInit } from '@angular/core';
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
  CalendarComponent,
  DatesBetweenDirective,
  DatesRangeDirective,
  DatesValidatorService
} from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-date-picker',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CalendarComponent,
    CalendarModule,
    DemoPageTitleComponent,
    DatesBetweenDirective,
    DatesRangeDirective,
    JsonPipe
  ],
  templateUrl: './date-time-picker.component.html',
  styleUrl: './date-time-picker.component.scss'
})
export class DateTimePickerComponent implements OnInit {
  minDate: Date;
  maxDate: Date;

  infCal1Value = new Date();
  infCal2Values: Date[];

  infCal7Value = new Date();
  infCal9Value = new Date();

  infCal11Value = new Date();
  infCal13Value = new Date();

  infCal1: NgModel;
  infCal2: NgModel;

  infCal7: NgModel;
  infCal9: NgModel;

  infCal11: NgModel;
  infCal13: NgModel;

  infCal14Value?: Date;
  infCal14: NgModel;

  infCal15Values?: Date[];
  infCal15: NgModel;

  infCal16Value?: Date;
  infCal16: NgModel;

  infCal17Value?: Date;
  infCal17: NgModel;

  infCal18Values?: Date[];
  infCal18: NgModel;

  dateFormGroup: FormGroup;
  datesFormGroup: FormGroup;

  dateTimeFormGroup: FormGroup;
  dateTimeSecondFormGroup: FormGroup;

  timeFormGroup: FormGroup;
  timeSecondFormGroup: FormGroup;

  displayFormatDate = 'dd/MM/YYYY';
  displayFormatDateTime = 'dd/MM/yyyy HH:mm:ss';
  displayFormatTime = 'HH:mm:ss';

  constructor(
    private formBuilder: FormBuilder,
    private datesValidator: DatesValidatorService) {
    this.minDate = new Date(2024, this.infCal1Value.getMonth() - 1, 1);
    this.maxDate = new Date(2024, this.infCal1Value.getMonth() + 3, 1);
    this.infCal2Values = [new Date(), this.tomorrow()];
  }

  get dateFormControl(): FormControl {
    return this.dateFormGroup.get('date') as FormControl;
  }

  get datesFormControl(): FormControl {
    return this.datesFormGroup.get('dates') as FormControl;
  }

  get dateTimeFormControl(): FormControl {
    return this.dateTimeFormGroup.get('date') as FormControl;
  }

  get dateTimeSecondFormControl(): FormControl {
    return this.dateTimeSecondFormGroup.get('date') as FormControl;
  }

  get timeFormControl(): FormControl {
    return this.timeFormGroup.get('time') as FormControl;
  }

  get timeSecondFormControl(): FormControl {
    return this.timeSecondFormGroup.get('time') as FormControl;
  }

  ngOnInit(): void {
    const currentDate = new Date();
    const defaultDates = [this.yesterday(), this.tomorrow()];
    this.dateFormGroup = this.createDateFormGroup(currentDate);
    this.datesFormGroup = this.createDatesFormGroup(defaultDates);
    this.dateTimeFormGroup = this.createDateFormGroup(currentDate);
    this.dateTimeSecondFormGroup = this.createDateFormGroup(currentDate);
    this.timeFormGroup = this.createTimeFormGroup(currentDate);
    this.timeSecondFormGroup = this.createTimeFormGroup(currentDate);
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

  private createDateFormGroup(date: Date): FormGroup {
    return this.formBuilder.group({
      date: [ date, [
        Validators.required,
        this.datesValidator.between(this.minDate, this.maxDate)
      ]]
    });
  }

  private createDatesFormGroup(dates: Date[]): FormGroup {
    return this.formBuilder.group({
      dates: [dates, [
        Validators.required,
        this.datesValidator.between(this.minDate, this.maxDate),
        this.datesValidator.range()
      ]],
    });
  }

  private createTimeFormGroup(time: Date): FormGroup {
    return this.formBuilder.group({
      time: [ time, Validators.required ]
    });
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
