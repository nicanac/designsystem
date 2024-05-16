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
  selector: 'custom-time-picker',
  standalone: true,
  imports:  [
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
  templateUrl: './custom-time-picker.component.html',
  styleUrl: './custom-time-picker.component.scss'
})

export class CustomTimePickerComponent {
  @ViewChild('infcal1form') infCal1Form: NgForm;
  @ViewChild('infcal2form') infCal2Form: NgForm;

  infCal1Value = new Date();
  infCal2Values: Date[];

  infCal1: NgModel;
  infCal2: NgModel;

  displayFormatTime = 'HH:mm:ss';

  constructor(private formBuilder: FormBuilder) {
  }

  onSubmit(f: NgForm) {
    if (f.valid) {
       console.log('Valid', this.infCal1Value);
    } else {
      console.log('Invalid', this.infCal1Value);
    }
  }
}
