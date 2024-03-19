import { AfterViewInit, Directive, Renderer2 } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Calendar } from 'primeng/calendar';
import { InfUtils } from '../inf-utils';
import { tap } from 'rxjs';

@Directive({
  selector: '[infTimePicker]',
  standalone: true,
})
export class TimePickerDirective implements AfterViewInit {
  private destroy$ = InfUtils.destroy();
  constructor(
    private cal: Calendar,
    private renderer: Renderer2,
    private translate: TranslateService,
  ) {
   
  }
  ngAfterViewInit(): void {
    this.cal.onShow
    .pipe(this.destroy$())
    .subscribe(() => this.insertUnits());
  }

  private insertUnits(){
    // Insert hour span
    const hour = this.renderer.createElement('span');
    hour.innerText = this.translate.instant('infrabel.units.hour.short');
    this.renderer.addClass(hour, 'time-picker-unit');
    this.renderer.insertBefore(
      this.cal.el.nativeElement.querySelector('.p-hour-picker'),
      hour,
      this.cal.el.nativeElement.querySelector('.p-hour-picker > button:last-child')
    );

    // Insert minute span
    const minute = this.renderer.createElement('span');
    minute.innerText = 'm';
    this.renderer.addClass(minute, 'time-picker-unit');
    this.renderer.insertBefore(
      this.cal.el.nativeElement.querySelector('.p-minute-picker'),
      minute,
      this.cal.el.nativeElement.querySelector('.p-minute-picker > button:last-child')
    );

    // Insert second span
    const second = this.renderer.createElement('span');
    second.innerText = 's';
    this.renderer.addClass(second, 'time-picker-unit');
    this.renderer.insertBefore(
      this.cal.el.nativeElement.querySelector('.p-second-picker'),
      second,
      this.cal.el.nativeElement.querySelector('.p-second-picker > button:last-child')
    );
  }
}
