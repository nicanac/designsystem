import { Directive, OnChanges, SimpleChanges } from '@angular/core';
import { BadgeDirective } from 'primeng/badge';
import { DomHandler } from 'primeng/dom';

@Directive({
  selector: '[infBadge]',
  standalone: true,
})
export class InfBadgeDirective extends BadgeDirective implements OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes['value']);

    if (changes['value']) {
      const val = isNaN(parseInt(changes['value'].currentValue))
        ? 0
        : parseInt(changes['value'].currentValue);
      if (val > 99) {
        this.value = '99+';
      }

      setTimeout(() => {
        const badge: HTMLElement = document.getElementById(
          // @ts-ignore
          this.id,
        ) as HTMLElement;
        if (val <= 0 || this.el.nativeElement.tagName === 'P-BADGE') {
          DomHandler.addClass(badge, 'hidden');
          return;
        } else {
          DomHandler.removeClass(badge, 'hidden');
        }
      });
    }
  }
}
