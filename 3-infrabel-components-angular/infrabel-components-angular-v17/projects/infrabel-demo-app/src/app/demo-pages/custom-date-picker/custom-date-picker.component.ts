import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  NgForm,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { CustomCalendarComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { CalendarModule } from 'primeng/calendar';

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
  ],
  templateUrl: './custom-date-picker.component.html',
  styleUrl: './custom-date-picker.component.scss'
})
export class CustomDatePickerComponent {
  @ViewChild('infcal1form') infCal1Form: NgForm;
  @ViewChild('infcal2form') infCal2Form: NgForm;

  minDate: Date;
  maxDate: Date;

  infCal1Value = new Date();
  infCal2Values: Date[];

  constructor() {
    this.minDate = new Date(2024, this.infCal1Value.getMonth(), 1);
    this.maxDate = new Date(2024, this.infCal1Value.getMonth() + 1, 1);
    this.infCal2Values = [new Date(), this.tomorrow()];
  }

  onSubmit(f: NgForm) {
    if (f.valid) {
      console.log('Valid', this.infCal1Value);
    } else {
      console.log('Invalid', this.infCal1Value);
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
