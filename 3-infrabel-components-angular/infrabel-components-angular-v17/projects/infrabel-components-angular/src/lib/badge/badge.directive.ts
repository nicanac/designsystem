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
 * `InfBadgeDirective` is a directive that extends `BadgeDirective` and implements `AfterViewInit` and `OnChanges` interfaces.
 * It is used to modify the display of badge elements, specifically to handle cases where the badge value exceeds 99.
 *
 * The directive is marked with a selector `[infBadge]` and is designed to be standalone, meaning it doesn't need to be declared in any NgModule.
 *
 * Usage:
 * Apply this directive to any element that should display a badge. The directive listens for changes to its input properties,
 * specifically the `value` property, and updates the badge's display accordingly.
 *
 * Example:
 * `<span infBadge [value]="yourValue"></span>`
 *
 * When the `value` input property changes, the `ngOnChanges` method is triggered. If the new value is greater than 99,
 * it sets the badge's value to '99+'. This is to prevent excessively large numbers from breaking the layout of the badge.
 *
 * The directive queries the DOM for an element with the class `.p-badge` within its host element and updates this element's text content.
 * If no such element is found, the method exits early.
 *
 * @example <caption>Example usage of `infBadge` directive</caption>
 * `<div infBadge [value]="150"></div>` - This will display a badge with the text '99+'.
 *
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
