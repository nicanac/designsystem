import { AfterViewInit, Component, Input, Output, ViewChild, forwardRef } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { ControlValueAccessorWrapper } from '../control-value-accessor-wrapper';

@Component({
  selector: 'inf-time-picker',
  standalone: true,
  imports: [
    CalendarModule,
    FormsModule
  ],
  templateUrl: './time-picker.component.html',
  styleUrl: './time-picker.component.scss',
  providers: [
    Calendar,
    {
      provide: NG_VALUE_ACCESSOR,
      // eslint-disable-next-line no-use-before-define
      useExisting: forwardRef(() => TimePickerComponent),
      multi: true
    }
  ]
})
export class TimePickerComponent {
  @Input() disabled!: boolean;
  @Input() invalid!: boolean;
  @Input() touchUI!: boolean;
  @Input() readonlyInput!: boolean;
  @Input() hourFormat: '12' | '24' = '24';
  @Input() showSeconds: boolean;
  @Output() date: Date;

  // @ViewChild('childCtrl') childComponent!: Calendar;
  f: string;

  // ngAfterViewInit() {
  //   // Forces initial update if the child component is initialized after the parent's view.
  //   this.childComponent.writeValue(this.childComponent.value);
  // }

  // protected getChildCtrl(): ControlValueAccessor {
  //   return this.childComponent;
  // }
}
