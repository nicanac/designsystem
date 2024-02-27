import { FieldsetModule } from 'primeng/fieldset';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { PageTitleComponent } from '../../page-title/page-title.component';

@Component({
  selector: 'demo-time-picker',
  standalone: true,
  imports: [CalendarModule, FormsModule, FieldsetModule, PageTitleComponent],
  templateUrl: './time-picker.component.html',
  styleUrl: './time-picker.component.scss',
})
export class TimePickerComponent {
  timepickerDisabled: Date = new Date(2017, 6, 20, 17, 23, 42, 72);
}

