import { Component, inject, Inject, OnInit } from '@angular/core';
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
  DatesValidatorService,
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
    JsonPipe,
  ],
  providers: [DatesValidatorService],
  templateUrl: './date-time-picker.component.html',
  styleUrl: './date-time-picker.component.scss',
})
export class DateTimePickerComponent implements OnInit {
  private datesValidator = inject(DatesValidatorService);

  minDate: Date;
  maxDate: Date;

  infCal1Value?: Date;
  infCal2Values?: Date[];
  infCal3Value?: Date;
  infCal4Value?: Date;
  infCal5Value?: Date;
  infCal6Value?: Date;
  infCal7Values?: Date[];

  infCal10Value = new Date();
  infCal10: NgModel;

  infCal20Values: Date[];
  infCal20: NgModel;

  infCal30Value = new Date();
  infCal30: NgModel;

  infCal40Value?: Date;
  infCal40: NgModel;

  infCal50Value = new Date();
  infCal50: NgModel;

  infCal60Value?: Date;
  infCal60: NgModel;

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
    private formBuilder: FormBuilder
  ) {
    this.minDate = new Date(2024, this.infCal10Value.getMonth() - 1, 1);
    this.maxDate = new Date(2024, this.infCal10Value.getMonth() + 3, 1);
    this.infCal20Values = [new Date(), this.tomorrow()];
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
      date: [
        date,
        [
          Validators.required,
          this.datesValidator.between(this.minDate, this.maxDate),
        ],
      ],
    });
  }

  private createDatesFormGroup(dates: Date[]): FormGroup {
    return this.formBuilder.group({
      dates: [
        dates,
        [
          Validators.required,
          this.datesValidator.between(this.minDate, this.maxDate),
          this.datesValidator.range(),
        ],
      ],
    });
  }

  private createTimeFormGroup(time: Date): FormGroup {
    return this.formBuilder.group({
      time: [time, Validators.required],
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

