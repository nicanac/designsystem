import {
  AfterViewInit,
  Directive,
  ElementRef,
  HostListener,
  Input,
  Renderer2,
} from '@angular/core';
import { Sidebar } from 'primeng/sidebar';
import { debounceTime, fromEvent } from 'rxjs';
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

    if (!this.handleSidebar(this._host)) {
      this.handleSelector(this._host);
    }
    this.toggleScrollable();
  }

  private toggleScrollable() {
    this.toggleIf(this.isScrollableX(), this.scrollableClassX);
    this.toggleIf(this.isScrollableY(), this.scrollableClassY);
  }

  private isScrollableX = () =>
    this.element.scrollWidth !== this.element.clientWidth;
  private isScrollableY = () =>
    this.element.scrollHeight !== this.element.clientHeight;

  private isScrollingX = () => this.element.scrollLeft > 0;
  private isScrollingY = () => this.element.scrollTop > 0;

  private isScrollXEnded = () =>
    this.element.scrollLeft + this.element.clientWidth >=
    this.element.scrollWidth;
  private isScrollYEnded = () =>
    this.element.scrollTop + this.element.clientHeight >=
    this.element.scrollHeight;

  private observeScroll() {
    const $scroll = fromEvent(this.element, 'scroll').pipe(this.destroy$());
    $scroll.subscribe(() => {
      const isScrollingX = this.isScrollableX() && this.isScrollingX();
      const isScrollingY = this.isScrollableY() && this.isScrollingY();

      this.toggleIf(isScrollingX, this.scrollingClassX);
      this.toggleIf(isScrollingY, this.scrollingClassY);
      this.toggleIf(
        isScrollingX && this.isScrollXEnded(),
        this.scrollingEndClassX,
      );
      this.toggleIf(
        isScrollingY && this.isScrollYEnded(),
        this.scrollingEndClassY,
      );

      debounceTime(50);
    });
  }

  private handleSelector(selector: string) {
    this.element = this.el.nativeElement.querySelector(selector) as HTMLElement;
    if (this.element) {
      this.observeScroll();
    }
  }

  private handleSidebar(host: any) {
    if (!(host instanceof Sidebar)) return false;

    host.onShow.pipe(this.destroy$()).subscribe(() => {
      this.handleSelector('.p-sidebar-content');
    });

    return true;
  }

  private toggleIf(add: boolean, classToAdd: string) {
    if (add) {
      this.renderer.addClass(this.element, classToAdd);
    } else {
      this.renderer.removeClass(this.element, classToAdd);
    }
  }
}
