import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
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
export class CustomDatePickerComponent implements OnInit {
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
      dates: [[ this.yesterday(), this.tomorrow() ]]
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
