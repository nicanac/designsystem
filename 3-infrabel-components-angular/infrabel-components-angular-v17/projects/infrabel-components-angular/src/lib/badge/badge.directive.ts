import { AfterViewInit, Directive, Input } from '@angular/core';
import { BadgeDirective } from 'primeng/badge';
import { DomHandler } from 'primeng/dom';

@Directive({
  selector: '[infBadge]',
  standalone: true,
})
export class InfBadgeDirective extends BadgeDirective implements AfterViewInit {
  @Input()
  override set value(val: string) {
    if (val !== this._value) {
      const nval = isNaN(parseInt(val)) ? 0 : parseInt(val);
      if (nval > 99) {
        val = '99+';
      }
      this._value = val;

      if (this.initialized) {
        const badge: HTMLElement = this.el.nativeElement.querySelector(
          '.p-badge',
        ) as HTMLElement;
        if (!badge) return;
        if (this._value && this._value !== '0') {
          if (String(this._value).length === 1) {
            DomHandler.addClass(badge, 'p-badge-no-gutter');
          } else {
            DomHandler.removeClass(badge, 'p-badge-no-gutter');
          }
          DomHandler.removeClass(badge, 'hidden');
        } else {
          DomHandler.addClass(badge, 'hidden');
        }

        badge.innerHTML = '';
        // @ts-ignore
        this.renderer.appendChild(badge, document.createTextNode(this._value));
      }
    }
  }

  override ngAfterViewInit() {
    super.ngAfterViewInit();
    const badge: HTMLElement = this.el.nativeElement.querySelector(
      '.p-badge',
    ) as HTMLElement;
    if (!badge) return;
    if (this._value && this._value !== '0') {
      DomHandler.removeClass(badge, 'hidden');
      if (this.el?.nativeElement?.tagName !== 'P-BADGE') {
        // @ts-ignore
        this.renderer.appendChild(badge, document.createTextNode(this._value));
      }
    } else DomHandler.addClass(badge, 'hidden');

    if (this.el?.nativeElement?.tagName === 'P-BADGE') {
      DomHandler.addClass(badge.querySelector('.p-badge'), 'hidden');
    }
  }
}
