import { AfterViewInit, Directive, Host, Optional, Renderer2 } from '@angular/core';
import { Calendar } from 'primeng/calendar';
import { InfUtils } from '../inf-utils';
import { TranslateService } from '@ngx-translate/core';
import { OverlayPanel } from 'primeng/overlaypanel';

/**
 * Custom directive for the calendar component.
 * This directive adds additional functionality to the calendar component, such as displaying time units.
 */
@Directive({
  selector: '[infCalendar]',
  standalone: true,
})
export class CalendarDirective implements AfterViewInit {
  private hourSpanUnit: HTMLSpanElement;
  private minuteSpanUnit: HTMLSpanElement;
  private secondSpanUnit: HTMLSpanElement;
  private destroy$ = InfUtils.destroy();

  constructor(
    private calendar: Calendar,
    private renderer: Renderer2,
    private translate: TranslateService,
    @Host() @Optional() private overlayPanel: OverlayPanel
  ) {
    this.calendar.showIcon = true;
    this.calendar.iconDisplay = 'input';
    this.calendar.showButtonBar = false;
    this.calendar.dateFormat = 'dd-mm-yy';
    this.calendar.firstDayOfWeek = 1;
  }

  ngAfterViewInit(): void {
    if (this.calendar.showTime) {
      this.hourSpanUnit = this.createSpanUnit();
      this.minuteSpanUnit = this.createSpanUnit();
      this.secondSpanUnit = this.createSpanUnit();
      this.minuteSpanUnit.innerText = 'm';
      this.secondSpanUnit.innerText = 's';

      if (this.overlayPanel && this.calendar.inline) {
        this.overlayPanel.onShow
          .pipe(this.destroy$())
          .subscribe(() => this.insertUnits());
      } else {
        this.calendar.onShow
          .pipe(this.destroy$())
          .subscribe(() => this.insertUnits());
      }

      this.calendar.onMonthChange
        .pipe(this.destroy$())
        .subscribe(() => this.insertUnits());
    }
  }

  private createSpanUnit() {
    const span = this.renderer.createElement('span');
    this.renderer.addClass(span, 'p-timepicker-unit');
    return span;
  }

  private insertUnits() {
    this.hourSpanUnit.innerText = this.translate.instant(
      'infrabel.units.hour.short',
    );
    this.addSpanUnit('.p-hour-picker', this.hourSpanUnit);
    this.addSpanUnit('.p-minute-picker', this.minuteSpanUnit);
    this.addSpanUnit('.p-second-picker', this.secondSpanUnit);
  }

  private addSpanUnit(selector: string, spanUnit: HTMLSpanElement) {
    this.renderer.insertBefore(
      this.calendar.el.nativeElement.querySelector(selector),
      spanUnit,
      this.calendar.el.nativeElement.querySelector(
        `${selector} > button:last-child`,
      ),
    );
  }
}
