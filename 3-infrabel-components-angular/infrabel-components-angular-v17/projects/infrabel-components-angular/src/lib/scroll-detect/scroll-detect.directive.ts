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

  @Input({ alias: 'infScrollDetect', required: true }) set host(val: any) {
    this._host = val;
  }

  @HostListener('window:resize')
  onResize(): void {
    this.toggleScrollable();
  }

  ngAfterViewInit(): void {
    if (!this._host) return;

    this.handleHost(this._host);
    this.toggleScrollable();
  }

  private toggleScrollable() {
    this.toggleOn(this.isScrollableX(), this.scrollableClassX);
    this.toggleOn(this.isScrollableY(), this.scrollableClassY);
  }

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

  private isScrollableX = () =>
    this.element?.scrollWidth !== this.element?.clientWidth;
  private isScrollableY = () =>
    this.element?.scrollHeight !== this.element?.clientHeight;

  private isScrollingX = () => this.element?.scrollLeft > 0;
  private isScrollingY = () => this.element?.scrollTop > 0;

  private isScrollXEnded = () =>
    this.element?.scrollLeft + this.element?.clientWidth >=
    this.element?.scrollWidth;
  private isScrollYEnded = () =>
    this.element?.scrollTop + this.element?.clientHeight >=
    this.element.scrollHeight;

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

