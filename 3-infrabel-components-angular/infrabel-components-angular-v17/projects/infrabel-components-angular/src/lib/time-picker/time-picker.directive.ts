import { AfterViewInit, Directive, Renderer2 } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Calendar } from 'primeng/calendar';
import { InfUtils } from '../inf-utils';

@Directive({
  selector: '[infTimePicker]',
  standalone: true,
})
export class TimePickerDirective implements AfterViewInit {
  private readonly hourUnit: any;
  private readonly minuteUnit: any;
  private readonly secondUnit: any;
  
  private destroy$ = InfUtils.destroy();

  constructor(
    private cal: Calendar,
    private renderer: Renderer2,
    private translate: TranslateService,
  ) {
    // Create hour unit element
    this.hourUnit = this.renderer.createElement('span');
    this.renderer.addClass(this.hourUnit, 'time-picker-unit');

    // Create minute unit element
    this.minuteUnit = this.renderer.createElement('span');
    this.minuteUnit.innerText = 'm';
    this.renderer.addClass(this.minuteUnit, 'time-picker-unit');
    
    // Create second unit element
    this.secondUnit = this.renderer.createElement('span');
    this.secondUnit.innerText = 's';
    this.renderer.addClass(this.secondUnit, 'time-picker-unit');
  }

  ngAfterViewInit(): void {
    this.cal.onShow
    .pipe(this.destroy$())
    .subscribe(() => this.insertUnits());
  }

  private insertUnits(){
    // Insert hour span
    this.hourUnit.innerText = this.translate.instant('infrabel.units.hour.short');
    this.renderer.insertBefore(
      this.cal.el.nativeElement.querySelector('.p-hour-picker'),
      this.hourUnit,
      this.cal.el.nativeElement.querySelector('.p-hour-picker > button:last-child')
    );

    // Insert minute span
    this.renderer.insertBefore(
      this.cal.el.nativeElement.querySelector('.p-minute-picker'),
      this.minuteUnit,
      this.cal.el.nativeElement.querySelector('.p-minute-picker > button:last-child')
    );

    // Insert second span
    this.renderer.insertBefore(
      this.cal.el.nativeElement.querySelector('.p-second-picker'),
      this.secondUnit,
      this.cal.el.nativeElement.querySelector('.p-second-picker > button:last-child')
    );
  }
}
