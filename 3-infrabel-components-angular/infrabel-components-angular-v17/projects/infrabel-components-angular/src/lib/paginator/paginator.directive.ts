import { Directive, HostListener, OnInit } from '@angular/core';
import { Paginator } from 'primeng/paginator';

@Directive({
  selector: 'p-paginator',
  standalone: true
})
export class PaginatorDirective implements OnInit {
  desktopPageLinksSize = 5;
  tabletMobilePageLinksSize = 3;

  constructor(private paginator: Paginator) {}

  @HostListener('window:resize')
  onResize(): void {
    this.determinePageLinkSize();
  }

  ngOnInit() {
    this.determinePageLinkSize();
  }

  private determinePageLinkSize(): void {
    const screenWidth = window.innerWidth;
    if (screenWidth > 1024) {
      this.paginator.pageLinkSize = this.desktopPageLinksSize;
    } else {
      this.paginator.pageLinkSize = this.tabletMobilePageLinksSize;
    }
    this.paginator.updatePageLinks();
  }
}
