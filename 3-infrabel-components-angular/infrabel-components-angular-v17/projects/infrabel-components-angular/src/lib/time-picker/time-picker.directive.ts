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
    this.translate.onLangChange
      .pipe(this.destroy$())
      .subscribe(() => this.setHourTranslation());
  }
  ngAfterViewInit(): void {
    this.setHourTranslation();
  }
  private setHourTranslation() {
    this.renderer.setAttribute(
      this.cal.el.nativeElement,
      'style',
      `--hour-unit: "${this.translate.instant('infrabel.units.hour.short')}"`,
    );
  }
}
