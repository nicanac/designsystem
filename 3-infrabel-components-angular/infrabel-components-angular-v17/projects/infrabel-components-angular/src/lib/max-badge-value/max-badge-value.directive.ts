import { Directive, ElementRef, Input, AfterViewInit   } from '@angular/core';

@Directive({
  selector: '[infMaxBadgeValue]',
  standalone: true,
})
export class MaxBadgeValueDirective implements AfterViewInit  {
  @Input() value: any;

  constructor(private el: ElementRef) { }

  ngAfterViewInit() {
    const spanElement = this.el.nativeElement.querySelector('.p-badge');
    if(parseInt(this.value, 10) > 99) {
      spanElement.innerHTML = '99+';
    }
    
  }
}