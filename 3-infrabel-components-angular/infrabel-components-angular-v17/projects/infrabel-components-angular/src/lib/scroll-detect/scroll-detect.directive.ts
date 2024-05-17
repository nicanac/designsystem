import {
  AfterViewInit,
  Directive,
  ElementRef,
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
  private scrollingClassX = '--scrolling-x';
  private destroy$ = InfUtils.destroy();

  constructor(
    private renderer: Renderer2,
    private el: ElementRef,
  ) {}

  @Input({ alias: 'infScrollDetect', required: true }) set host(val: any) {
    this._host = val;
  }

  ngAfterViewInit(): void {
    if (!this._host) return;

    if (!this.handleSidebar(this._host)) {
      this.handleSelector(this._host);
    }
  }

  observeScroll() {
    const $scroll = fromEvent(this.element, 'scroll').pipe(
      debounceTime(50),
      this.destroy$(),
    );
    $scroll.subscribe(() => {
      this.toggleScrollClass(
        this.element.scrollLeft > 0,
        this.element.scrollTop > 0,
      );
    });
  }

  handleSelector(selector: string) {
    this.element = this.el.nativeElement.querySelector(selector) as HTMLElement;
    if (this.element) {
      this.observeScroll();
    }
  }

  handleSidebar(host: any) {
    if (!(host instanceof Sidebar)) return false;

    host.onShow.pipe(this.destroy$()).subscribe(() => {
      this.handleSelector('.p-sidebar-content');
    });

    return true;
  }

  toggleScrollClass(isScrollingX: boolean, isScrollingY: boolean) {
    if (isScrollingX) {
      this.renderer.addClass(this.element, this.scrollingClassX);
    } else {
      this.renderer.removeClass(this.element, this.scrollingClassX);
    }

    if (isScrollingY) {
      this.renderer.addClass(this.element, this.scrollingClassY);
    } else {
      this.renderer.removeClass(this.element, this.scrollingClassY);
    }
  }
}

