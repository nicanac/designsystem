import { Directive, Renderer2 } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Calendar } from 'primeng/calendar';
import { InfUtils } from '../inf-utils';
import { tap } from 'rxjs';

@Directive({
  selector: '[infTimePicker]',
  standalone: true,
})
export class TimePickerDirective {
  private destroy$ = InfUtils.destroy();
  constructor(
    private cal: Calendar,
    private renderer: Renderer2,
    private translate: TranslateService,
  ) {
    this.cal.onShow
      .pipe(
        this.destroy$(),
        tap((e) => {
          console.log(e);
          this.renderer.setAttribute(
            e.element.querySelector('.p-hour-picker'),
            'data-unit',
            this.translate.instant('infrabel.units.hour.short'),
          );
        }),
      )
      .subscribe();
  }
}
