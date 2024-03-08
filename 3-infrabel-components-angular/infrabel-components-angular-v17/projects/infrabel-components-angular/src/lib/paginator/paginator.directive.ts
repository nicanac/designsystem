import { Directive, ElementRef, HostListener, OnDestroy, OnInit, AfterViewInit, Renderer2 } from '@angular/core';
import { Paginator } from 'primeng/paginator';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs';

@Directive({
  selector: '[infPaginator]',
  standalone: true
})
export class PaginatorDirective implements OnInit, AfterViewInit, OnDestroy {
  desktopPageLinksSize = 5;
  tabletMobilePageLinksSize = 3;

  resize$ = new Subject<void>();

  constructor(
    private paginator: Paginator,
    private elementRef: ElementRef,
    private renderer: Renderer2) {}

  @HostListener('window:resize')
  onResize(): void {
    this.resize$.next();
  }

  ngOnInit(): void  {
    this.determinePageLinkSize();

    this.resize$.pipe(debounceTime(100)).subscribe(
      () => this.determinePageLinkSize()
    );
  }

  ngAfterViewInit() {
    const referenceElement = this.elementRef.nativeElement
      .querySelector('.p-paginator-current') as HTMLElement;

    if (referenceElement) {

      const divElement = this.renderer.createElement('div');
      this.renderer.addClass(divElement, 'p-paginator-new-div');

      let nextElement = referenceElement.nextElementSibling;
      while (nextElement) {
        divElement.appendChild(nextElement);
        nextElement = referenceElement.nextElementSibling;
      }

      this.renderer.appendChild(
        referenceElement.parentElement,
        divElement);
    }
  }

  ngOnDestroy(): void {
    this.resize$.unsubscribe();
  }

  private determinePageLinkSize(): void {
    const screenWidth = window.innerWidth;
    if (screenWidth >= 1024) {
      this.paginator.pageLinkSize = this.desktopPageLinksSize;
    } else {
      this.paginator.pageLinkSize = this.tabletMobilePageLinksSize;
    }
    this.paginator.updatePageLinks();
  }

  private wrapPaginatorContent(): void {
    const paginatorElement = this.el.nativeElement;
    const currentElement = paginatorElement.querySelector('.p-paginator-current'); // Detect if has label

    if (currentElement) {
      const paginatorElements: any[] = Array.from(paginatorElement.querySelector('.p-paginator').children);
      const newDiv = document.createElement('div');
      newDiv.classList.add('p-paginator-element-list');

      paginatorElements.forEach(element => {
        if (element.classList.contains('p-paginator-pages') || element.classList.contains('p-paginator-element')) {
          newDiv.appendChild(element);
        }
      });

      paginatorElement.querySelector('.p-paginator').appendChild(newDiv);
    }
  }
}
