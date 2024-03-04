import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { CalendarModule } from 'primeng/calendar';
import { TimePickerComponent } from '../../time-picker/time-picker.component';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

@Component({
    selector: 'time-picker-wrapper',
    standalone: true,
    templateUrl: './time-picker-wrapper.component.html',
    styleUrl: './time-picker-wrapper.component.scss',
    imports: [
        DemoPageTitleComponent,
        CalendarModule,
        TimePickerComponent,
        FormsModule
    ],
    providers: [
        DatePipe
    ]
})
export class TimePickerWrapperComponent {
    invalid: boolean;
    disabled: boolean;
    touchUI: boolean;
    hourFormat:  '12' | '24' = '24';
    showSeconds: boolean;
    date = new Date(2023,8,23,21,10,55,80);

    constructor(private datePipe: DatePipe){ }

    get formattedDate() {
        return this.datePipe.transform(this.date, 'HH:mm:ss');
      }
}
