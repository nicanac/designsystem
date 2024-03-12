import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { RangeCalendarComponent } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-custom-date-picker',
  standalone: true,
  imports: [
    FormsModule,
    DemoPageTitleComponent,
    RangeCalendarComponent],
  templateUrl: './custom-date-picker.component.html',
  styleUrl: './custom-date-picker.component.scss'
})
export class CustomDatePickerComponent implements OnInit, AfterViewInit {
  dateRange: Date[];
  minDate = new Date(2024, 2, 1);
  maxDate = new Date(2025, 2, 1);

  ngOnInit(): void {
    console.log('ngOnInit');
  }

  ngAfterViewInit(): void {
    console.log('ngAfterInit');
  }
}
