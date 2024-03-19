import { Component, OnInit, ViewChild, forwardRef } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, FormsModule, NG_VALUE_ACCESSOR, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { RangeCalendarComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { Calendar, CalendarModule } from 'primeng/calendar';

@Component({
  selector: 'demo-range-date-picker',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CalendarModule,
    DemoPageTitleComponent,
    RangeCalendarComponent],
  providers: [
    JsonPipe,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Calendar),
      multi: true,
    }
  ],
  templateUrl: './range-date-picker.component.html',
  styleUrl: './range-date-picker.component.scss'
})
export class RangeDatePickerComponent implements OnInit {
  @ViewChild('testRangeForm') TestRangeForm: NgForm;

  minDate = new Date(2024, 2, 1);
  maxDate = new Date(2025, 2, 1);

  datesRangeFormGroup1: FormGroup;
  datesRangeFormGroup2: FormGroup;

  selectedDatesRange1: Date[];
  selectedDatesRange2: Date[];
  selectedDatesRange3: Date[];
  selectedDatesRange4: Date[];

  submitResultForm = '';
  submitResultReactiveForm = '';

  constructor(private formBuilder: FormBuilder) {
    this.selectedDatesRange1 = [ new Date(), this.tomorrow() ];
    this.selectedDatesRange2 = [ this.yesterday(), new Date() ];
  }

  get datesFormControl1(): FormControl {
    return this.datesRangeFormGroup1.get('dates') as FormControl;
  }

  get datesFormControl2(): FormControl {
    return this.datesRangeFormGroup2.get('dates') as FormControl;
  }

  ngOnInit(): void {
    this.datesRangeFormGroup1 = this.formBuilder.group({
      dates: [[ this.yesterday(), this.tomorrow() ]]
    });
    this.datesRangeFormGroup2 = this.formBuilder.group({
      dates: [[ this.yesterday(), this.tomorrow() ], Validators.required]
    });
  }

  onSubmit(f: NgForm) {
    if (f.valid) {
      this.submitResultForm = `submit form valid: ${this.selectedDatesRange3}`;
    } else {
      this.submitResultForm = 'submit form invalid';
    }
  }

  onSubmitReactive() {
    if (this.datesRangeFormGroup2.valid) {
      this.submitResultReactiveForm = `submit reactive form valid: ${this.datesFormControl2.value}`;
    } else {
      this.submitResultReactiveForm = 'submit reactive form invalid';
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
