import { Component, OnInit } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { RangeCalendarComponent } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-range-date-picker',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    DemoPageTitleComponent,
    RangeCalendarComponent],
  providers: [
    JsonPipe
  ],
  templateUrl: './range-date-picker.component.html',
  styleUrl: './range-date-picker.component.scss'
})
export class RangeDatePickerComponent implements OnInit {
  minDate = new Date(2024, 2, 1);
  maxDate = new Date(2025, 2, 1);

  datesRangeForm: FormGroup;

  selectedDatesRange1: Date[];
  selectedDatesRange2: Date[];

  constructor(private formBuilder: FormBuilder) {
    this.selectedDatesRange1 = [ new Date(), this.tomorrow() ];
    this.selectedDatesRange2 = [ this.yesterday(), new Date() ];
  }

  get datesFormControl(): FormControl {
    return this.datesRangeForm.get('dates') as FormControl;
  }

  ngOnInit(): void {
    this.datesRangeForm = this.formBuilder.group({
      dates: [[ this.yesterday(), this.tomorrow() ], Validators.required]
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
