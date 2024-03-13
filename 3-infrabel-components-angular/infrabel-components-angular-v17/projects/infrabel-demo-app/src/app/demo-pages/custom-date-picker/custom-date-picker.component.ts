import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { RangeCalendarComponent } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-custom-date-picker',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    DemoPageTitleComponent,
    RangeCalendarComponent],
  templateUrl: './custom-date-picker.component.html',
  styleUrl: './custom-date-picker.component.scss'
})
export class CustomDatePickerComponent implements OnInit, AfterViewInit {
  minDate = new Date(2024, 2, 1);
  maxDate = new Date(2025, 2, 1);

  datesRangeForm: FormGroup;

  selectedDatesRange: Date[];

  constructor(private formBuilder: FormBuilder) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.selectedDatesRange = [ new Date(), tomorrow ];
  }

  get datesRangeArray(): FormArray {
    return this.datesRangeForm.get('datesRange') as FormArray;
  }

  getDateControl(index: number): FormGroup {
    return this.datesRangeArray.at(index) as FormGroup;
  }

  ngOnInit(): void {
    this.datesRangeForm = this.formBuilder.group({
      datesRange: this.formBuilder.array([])
    });
  }

  ngAfterViewInit(): void {
    console.log('ngAfterInit');
  }

  /* private tomorrow(): Date {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d;
  } */
}
