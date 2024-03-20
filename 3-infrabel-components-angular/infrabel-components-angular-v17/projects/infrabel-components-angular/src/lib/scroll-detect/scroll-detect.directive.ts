import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[infScrollDetect]',
  standalone: true,
})
export class ScrollDetectDirective implements AfterViewInit {
  @Input({ alias: 'infScrollDetect', required: true }) targetClass: string;

  sidebarContent: HTMLElement;
  scrollingClass = '--scrolling';

  constructor(private renderer: Renderer2, private el: ElementRef) {}

  ngAfterViewInit(): void {
    this.sidebarContent = this.el.nativeElement.querySelector(
      this.targetClass,
    ) as HTMLElement | null;

    if (this.sidebarContent) {
      this.sidebarContent.addEventListener('scroll', () => {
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
