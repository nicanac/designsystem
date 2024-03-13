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

  // dateRange: Date[];

  constructor(private formBuilder: FormBuilder) {}

  get datesArray(): FormArray {
    return this.datesRangeForm.get('dates') as FormArray;
  }

  getControl(index: number): FormGroup {
    return this.datesArray.at(index) as FormGroup;
  }

  ngOnInit(): void {
    console.log('ngOnInit');

    this.datesRangeForm = this.formBuilder.group({
      datesRange: this.formBuilder.array([
        this.createDateControl(new Date()),
        this.createDateControl(this.tommorow())
      ])
    });
  }

  ngAfterViewInit(): void {
    console.log('ngAfterInit');
  }

  private tommorow(): Date {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d;
  }

  private createDateControl(date: Date): FormGroup {
    return this.formBuilder.group({
      date: [date, [Validators.required]]
    });
  }
}
