import { FieldsetModule } from 'primeng/fieldset';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { TimePickerDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { PositionDirective } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-time-picker',
  standalone: true,
  imports: [
    CalendarModule,
    TimePickerDirective,
    FormsModule,
    FieldsetModule,
    DemoPageTitleComponent,
    PositionDirective,
  ],
  templateUrl: './time-picker-page.component.html',
  styleUrl: './time-picker-page.component.scss',
})
export class TimePickerPageComponent {
  timepickerDisabled: Date = new Date(2017, 6, 20, 17, 23, 42, 72);
}

