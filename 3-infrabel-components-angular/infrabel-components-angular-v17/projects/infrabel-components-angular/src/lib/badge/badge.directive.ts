import {
  AfterViewInit,
  Directive,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { BadgeDirective } from 'primeng/badge';
import { DomHandler } from 'primeng/dom';

/**
 * Directive for displaying a badge.
 * This directive extends the `BadgeDirective` and implements the `AfterViewInit` and `OnChanges` interfaces.
 * <example-url>https://tst-example.infrabel.be/designsystemng/badge</example-url>
 */
@Directive({
  selector: '[infBadge]',
  standalone: true,
})
export class InfBadgeDirective
  extends BadgeDirective
  implements AfterViewInit, OnChanges
{
  /**
   * Overrides the `ngOnChanges` method from the `OnChanges` interface.
   * @param changes - The changes made to the input properties.
   */
  @Input()
  public override ngOnChanges(changes: SimpleChanges): void {
    super.ngOnChanges(changes);
    if (changes['value']) {
      const val = changes['value'].currentValue;
      const nval = isNaN(parseInt(val)) ? 0 : parseInt(val);
      if (nval > 99) {
        this.value = '99+';
        const badge = this.el?.nativeElement?.querySelector('.p-badge');

        if (!badge) {
          return;
        }
        badge.innerText = this.value;
      }

      this.showOrHideBadge();
    }
  }

  /**
   * Overrides the `ngAfterViewInit` method from the `AfterViewInit` interface.
   */
  override ngAfterViewInit(): void {
    super.ngAfterViewInit();
    this.showOrHideBadge();
  }

  /**
   * Shows or hides the badge based on the value and element type.
   * This method is called asynchronously using `setTimeout`.
   */
  private showOrHideBadge() {
    setTimeout(() => {
      const badge: HTMLElement = this.el.nativeElement.querySelector(
        // @ts-ignore
        `#${this.id}`,
      ) as HTMLElement;
      if (!badge) return;
      if (
        this.el.nativeElement.tagName === 'P-BADGE' ||
        !this.value ||
        this.value === '0'
      ) {
        DomHandler.addClass(badge, 'hidden');
      } else {
        DomHandler.removeClass(badge, 'hidden');
      }
    });
  }
}
