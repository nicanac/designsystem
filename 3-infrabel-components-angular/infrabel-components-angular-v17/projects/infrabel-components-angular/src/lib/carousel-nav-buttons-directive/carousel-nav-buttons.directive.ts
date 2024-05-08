import {
  Directive,
  AfterViewInit,
  Input,
  ElementRef,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[infCarousel]',
  standalone: true,
})
export class CarouselNavButtonsDirective implements AfterViewInit {
  inFooter = false;

  constructor(
    private el: ElementRef,
    private rn: Renderer2,
  ) {}

  @Input('infCarousel') set infNavigation(val: string) {
    if (val === 'footer') this.inFooter = true;
  }

  ngAfterViewInit() {
    this.moveButtons();
  }

  moveButtons() {
    const buttonNext = this.el.nativeElement.querySelector('.p-carousel-next');
    const buttonsPrev = this.el.nativeElement.querySelector('.p-carousel-prev');
    const navWrapper = this.rn.createElement('div');
    navWrapper.className = this.inFooter
      ? 'p-carousel-footer'
      : 'p-header-navigation';
    if (this.inFooter) {
      const carousel = this.el.nativeElement.querySelector('.p-carousel');
      const indicators = this.el.nativeElement.querySelector(
        '.p-carousel-indicators',
      );
      navWrapper.append(buttonsPrev, indicators, buttonNext);
      carousel.append(navWrapper);
      return;
    }
    navWrapper.append(buttonsPrev, buttonNext);
    this.el.nativeElement
      .querySelector('.p-carousel-header')
      .append(navWrapper);
  }
}

