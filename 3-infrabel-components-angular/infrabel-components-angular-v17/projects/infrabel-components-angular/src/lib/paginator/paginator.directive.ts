import { Directive, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Paginator } from 'primeng/paginator';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs';

@Directive({
  selector: '[infPaginator]',
  standalone: true
})
export class PaginatorDirective implements OnInit, OnDestroy {
  desktopPageLinksSize = 5;
  tabletMobilePageLinksSize = 3;

  resize$ = new Subject<void>();

  constructor(private paginator: Paginator) {}

  @HostListener('window:resize')
  onResize(): void {
    this.resize$.next();
  }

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
      this.paginator.pageLinkSize = this.desktopPageLinksSize;
    } else {
      this.paginator.pageLinkSize = this.tabletMobilePageLinksSize;
    }
    this.paginator.updatePageLinks();
  }
}
