import { Directive, AfterViewInit, Input, ElementRef, Renderer2 } from "@angular/core";

@Directive({
    selector: '[infNavigation]',
    standalone: true
  })
  export class CarouselNavButtonsDirective implements AfterViewInit {
    inFooter: boolean = false
  
    @Input('infNavigation') set infNavigation(val: string) {
      if (val === "footer")
        this.inFooter = true;
    }
  
    buttonNext: any | HTMLButtonElement;
    buttonsPrev: any | HTMLButtonElement;
  
    constructor(
      private el: ElementRef,
      private rn: Renderer2
    ) { }
  
    ngAfterViewInit() {
      this.moveButtons();
    }
  
    moveButtons() {
      this.buttonNext = this.el.nativeElement.querySelectorAll('.p-carousel-next')[0];
      this.buttonsPrev = this.el.nativeElement.querySelectorAll('.p-carousel-prev')[0];
      const navWrapper = this.rn.createElement('div');
      if (this.inFooter) {
        const carousel = this.el.nativeElement.querySelector('.p-carousel');
        const buttonWrapper = this.el.nativeElement.querySelector('.p-carousel-indicators');
        this.rn.appendChild(navWrapper, this.buttonsPrev);
        this.rn.appendChild(navWrapper, buttonWrapper);
        this.rn.appendChild(navWrapper, this.buttonNext);
        this.rn.setAttribute(navWrapper, 'class', 'p-carousel-footer');
        this.rn.appendChild(carousel, navWrapper);
        return
      }
      this.rn.appendChild(navWrapper, this.buttonsPrev);
      this.rn.appendChild(navWrapper, this.buttonNext);
      this.rn.setAttribute(navWrapper, 'class', 'p-header-navigation');
      const header = this.el.nativeElement.querySelector('.p-carousel-header');
      this.rn.appendChild(header, navWrapper);
    }
  }