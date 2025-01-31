import {
  Directive,
  AfterViewInit,
  Input,
  ElementRef,
  Renderer2,
} from '@angular/core';

/**
 * Directive to manage the carousel navigation buttons in an Angular application.
 *
 * @standalone true
 */
@Directive({
  selector: '[infCarousel]',
  standalone: true,
})
export class CarouselDirective implements AfterViewInit {
  /**
   * Flag to indicate if the carousel navigation buttons are in the footer section.
   */
  inFooter = false;

  constructor(
    /**
     * Reference to the host element.
     */
    private el: ElementRef,
    /**
     * Renderer for DOM manipulation.
     */
    private rn: Renderer2,
  ) { }

  /**
   * Input setter to handle the navigation position.
   *
   * @param val - The value of the input. If 'footer', sets `inFooter` to true.
   */
  @Input('infCarousel') set infNavigation(val: string) {
    if (val === 'footer') this.inFooter = true;
  }

  /**
   * Lifecycle hook that is called after the view has been initialized.
   * Calls the `moveButtons` method.
   */
  ngAfterViewInit() {
    this.moveButtons();
  }

  /**
   * Method to move the carousel navigation buttons to the appropriate position.
   * If `inFooter` is true, appends the buttons to the footer section of the carousel.
   * Otherwise, appends them to the header section.
   */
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