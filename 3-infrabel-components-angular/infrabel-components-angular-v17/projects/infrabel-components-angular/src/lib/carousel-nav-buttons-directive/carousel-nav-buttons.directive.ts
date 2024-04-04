import { Directive, AfterViewInit, Input, ElementRef, Renderer2 } from "@angular/core";

@Directive({
  selector: '[infCarousel]',
  standalone: true
})
export class CarouselNavButtonsDirective implements AfterViewInit {
  inFooter: boolean = false;

  @Input('infCarousel') set infNavigation(val: string) {
    if (val === 'footer')
      this.inFooter = true;
  }

  constructor(
    private el: ElementRef,
    private rn: Renderer2
  ) { }

  ngAfterViewInit() {
    this.moveButtons();
  }

  moveButtons() {
    const buttonNext = this.el.nativeElement.querySelector('.p-carousel-next');
    const buttonsPrev = this.el.nativeElement.querySelector('.p-carousel-prev');
    const navWrapper = this.rn.createElement('div');
    if (this.inFooter) {
      const carousel = this.el.nativeElement.querySelector('.p-carousel');
      const buttonWrapper = this.el.nativeElement.querySelector('.p-carousel-indicators');
      this.rn.appendChild(navWrapper, buttonsPrev);
      this.rn.appendChild(navWrapper, buttonWrapper);
      this.rn.appendChild(navWrapper, buttonNext);
      this.rn.addClass(navWrapper, 'p-carousel-footer');
      this.rn.appendChild(carousel, navWrapper);
      return;
    }
    this.rn.appendChild(navWrapper, buttonsPrev);
    this.rn.appendChild(navWrapper, buttonNext);
    this.rn.addClass(navWrapper, 'p-header-navigation');
    const header = this.el.nativeElement.querySelector('.p-carousel-header');
    this.rn.appendChild(header, navWrapper);
  }
}