import {
  AfterViewInit,
  Directive,
  ElementRef,
  HostListener,
  Input,
  Renderer2,
} from '@angular/core';
import { Sidebar } from 'primeng/sidebar';
import { fromEvent, take } from 'rxjs';
import { InfUtils } from '../../public-api';
/**
 * Directive for detecting scroll events.
 *
 * @usageNotes
 * To use this directive, add `[infScrollDetect]` to an HTML element.
 *
 * @publicApi
 */
@Directive({
  selector: '[infScrollDetect]',
  standalone: true,
})
export class ScrollDetectDirective implements AfterViewInit {
@Directive({
  selector: '[infScrollDetect]',
  standalone: true,
})
export class ScrollDetectDirective implements AfterViewInit {
  private _host: any;
  private element: HTMLElement;
  private scrollingClassY = '--scrolling';
  private scrollingEndClassY = '--scrolling-end';
  private scrollableClassY = '--scrollable';
  private scrollingClassX = '--scrolling-x';
  private scrollingEndClassX = '--scrolling-x-end';
  private scrollableClassX = '--scrollable-x';
  private destroy$ = InfUtils.destroy();

  constructor(
    private renderer: Renderer2,
    private el: ElementRef,
  ) {}

/**
 * Sets the host value.
 *
 * @param {any} val - The value to set as the host.
 */
<<<<<<<<<<<<<  ✨ Codeium AI Suggestion  >>>>>>>>>>>>>>
+/**
+ * Sets the host value.
+ *
+ * @param {any} val - The value to set as the host.
+ */
<<<<<  bot-fc3b1816-5562-4abd-9f2f-0722fd43bd22  >>>>>
  @Input({ alias: 'infScrollDetect', required: true }) set host(val: any) {
    this._host = val;
  }

  @HostListener('window:resize')
  /**
   * Triggers the toggleScrollable method when the window is resized.
   *
   * @return {void} Does not return anything.
   */
  onResize(): void {
    this.toggleScrollable();
  }

  /**
   * Executes necessary actions after the view has been initialized.
   *
   * @return {void} Does not return anything.
   */
  ngAfterViewInit(): void {
    if (!this._host) return;

    this.handleHost(this._host);
    this.toggleScrollable();
  }

  /**
   * Toggles scrollability based on X and Y directions.
   */
  private toggleScrollable() {
    this.toggleOn(this.isScrollableX(), this.scrollableClassX);
    this.toggleOn(this.isScrollableY(), this.scrollableClassY);
  }

  /**
   * Toggles scrolling based on the scrollability and scrolling in X and Y directions.
   *
   * @return {void} Does not return anything.
   */
  private toggleScrolling() {
    this.toggleOn(
      this.isScrollableX() && this.isScrollingX(),
      this.scrollingClassX,
    );
    this.toggleOn(
      this.isScrollableY() && this.isScrollingY(),
      this.scrollingClassY,
    );
  }

  /**
   * Executes the necessary actions when scrolling ends vertically and horizontally.
   *
   * @return {void} Does not return anything.
   */
  private toggleScrollEnded() {
    this.toggleOn(
      this.isScrollableX() && this.isScrollingX() && this.isScrollXEnded(),
      this.scrollingEndClassX,
    );
    this.toggleOn(
      this.isScrollableY() && this.isScrollingY() && this.isScrollYEnded(),
      this.scrollingEndClassY,
    );
  }

  /**
   * Checks if the element is scrollable horizontally.
   *
   * @return {boolean} True if the element is scrollable horizontally, false otherwise.
   */
  private isScrollableX = (): boolean =>
    this.element?.scrollWidth !== this.element?.clientWidth;

  /**
   * Checks if the element is scrollable vertically.
   *
   * @return {boolean} True if the element is scrollable vertically, false otherwise.
   */
  private isScrollableY = (): boolean =>
    this.element?.scrollHeight !== this.element?.clientHeight;

  /**
   * Checks if the element is scrolled horizontally.
   *
   * @return {boolean} True if the element is scrolled horizontally, false otherwise.
   */
  private isScrollingX = (): boolean => this.element?.scrollLeft > 0;

  /**
   * Checks if the element is scrolled vertically.
   *
   * @return {boolean} True if the element is scrolled vertically, false otherwise.
   */
  private isScrollingY = (): boolean => this.element?.scrollTop > 0;

  /**
   * Checks if the element is scrolled to the end horizontally.
   *
   * @return {boolean} True if the element is scrolled to the end horizontally, false otherwise.
   */
  private isScrollXEnded = (): boolean =>
    this.element?.scrollLeft + this.element?.clientWidth >=
    this.element?.scrollWidth;

  /**
   * Checks if the element is scrolled to the end vertically.
   *
   * @return {boolean} True if the element is scrolled to the end vertically, false otherwise.
   */
  private isScrollYEnded = (): boolean =>
    this.element?.scrollTop + this.element?.clientHeight >=
    this.element.scrollHeight;
  /**
   * Observes the scroll events and handles the subscription chain to toggle scrolling and scroll end.
   *
   */
  private observeScroll() {
    fromEvent(this.element, 'scroll')
      .pipe(take(1), this.destroy$())
      .subscribe(() => {
        fromEvent(this.element, 'scrollend')
          .pipe(take(1), this.destroy$())
          .subscribe(() => {
            this.observeScroll();
            this.toggleScrolling();
            this.toggleScrollEnded();
          });
        this.toggleScrolling();
        this.toggleScrollEnded();
      });
  }

  private handleSelector = (selector: string) => {
    this.element = this.el.nativeElement.querySelector(selector) as HTMLElement;
    if (this.element) {
      this.observeScroll();
    }
  };
  /**
   * Handles the host element based on its type, either Sidebar or other.
   *
   * @param {any} host - The host element to handle.
   * @return {void} Does not return anything.
   */
  private handleHost(host: any) {
    if (host instanceof Sidebar) {
      host.onShow.pipe(this.destroy$()).subscribe(() => {
        this.handleSelector('.p-sidebar-content');
        this.toggleScrollable();
      });

      return;
    }

    this.handleSelector(host);
  }

  /**
   * Toggles the specified class on the element based on the add parameter.
   *
   * @param {boolean} add - A flag indicating whether to add or remove the class.
   * @param {string} classToAdd - The class to be toggled on the element.
   */
  private toggleOn(add: boolean, classToAdd: string) {
    if (
      !this.element ||
      (add && this.element.classList.contains(classToAdd)) ||
      (!add && !this.element.classList.contains(classToAdd))
    )
      return;
    add
      ? this.renderer.addClass(this.element, classToAdd)
      : this.renderer.removeClass(this.element, classToAdd);
  }
}

