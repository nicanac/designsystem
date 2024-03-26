import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  Renderer2,
} from '@angular/core';
import { debounceTime, fromEvent } from 'rxjs';
import { InfUtils } from '../../public-api';

@Directive({
  selector: '[infScrollDetect]',
  standalone: true,
})
export class ScrollDetectDirective implements AfterViewInit {
  @Input({ alias: 'infScrollDetect', required: true }) targetClass: string;

  private sidebarContent: HTMLElement;
  private scrollingClass = '--scrolling';
  private destroy$ = InfUtils.destroy();

  constructor(private renderer: Renderer2, private el: ElementRef) {}

  ngAfterViewInit(): void {
    this.sidebarContent = this.el.nativeElement.querySelector(
      this.targetClass,
    ) as HTMLElement | null;

    if (this.sidebarContent) {
      const $scroll = fromEvent(this.sidebarContent, 'scroll').pipe(
        debounceTime(50),
        this.destroy$(),
      );
      $scroll.subscribe(() => {
        this.toggleScrollClass(this.sidebarContent.scrollTop === 0);
      });
    }
  }

  toggleScrollClass(isScrollOnTop: boolean) {
    if (
      isScrollOnTop &&
      this.sidebarContent.classList.contains(this.scrollingClass)
    ) {
      this.renderer.removeClass(this.sidebarContent, this.scrollingClass);
    } else {
      this.renderer.addClass(this.sidebarContent, this.scrollingClass);
    }
  }
}
