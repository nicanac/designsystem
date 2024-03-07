import { ChangeDetectorRef, Directive, ElementRef, HostListener, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { Table } from 'primeng/table';
import { Subject, debounceTime } from 'rxjs';

@Directive({
  selector: '[infTable]',
  standalone: true
})
export class TableDirective implements OnInit, OnDestroy {
  desktopPageLinksSize = 5;
  tabletMobilePageLinksSize = 3;

  resize$ = new Subject<void>();

  constructor(
    private changeDetector: ChangeDetectorRef,
    private elementRef: ElementRef,
    private table: Table,
    private renderer: Renderer2) {
  }

  @HostListener('window:resize')
  onResize(): void {
    this.resize$.next();
  }
  /*
  ngAfterViewInit() {
    const paginatorElement = this.elementRef.nativeElement.querySelector('p-paginator');

    if (paginatorElement) {
      this.renderer.setAttribute(paginatorElement, 'infPaginator', '');
    }
  }
  */
  ngOnInit() {
    this.determinePageLinkSize();

    this.resize$.pipe(debounceTime(100)).subscribe(
      () => this.determinePageLinkSize()
    );
  }

  ngOnDestroy(): void {
    this.resize$.unsubscribe();
  }

  private determinePageLinkSize(): void {
    const screenWidth = window.innerWidth;
    if (screenWidth >= 1024) {
      this.table.pageLinks = this.desktopPageLinksSize;
      console.log(this.table.pageLinks);
    } else {
      this.table.pageLinks = this.tabletMobilePageLinksSize;
      console.log(this.table.pageLinks);
    }
    this.changeDetector.detectChanges();
  }
}
