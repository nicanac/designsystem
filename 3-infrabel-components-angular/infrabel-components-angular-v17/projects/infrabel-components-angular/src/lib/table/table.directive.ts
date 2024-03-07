import { AfterViewInit, Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[infTable]',
  standalone: true
})
export class TableDirective implements AfterViewInit {
  constructor(private elementRef: ElementRef) { }

  ngAfterViewInit() {
    const paginatorElement = this.elementRef.nativeElement.querySelector('p-paginator');

    if (paginatorElement) {
      paginatorElement.setAttribute('infPaginator', '');
    }
  }
}
