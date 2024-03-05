import { Directive, HostListener, OnInit } from '@angular/core';
import { Paginator } from 'primeng/paginator';

@Directive({
  selector: 'p-paginator',
  standalone: true
})
export class PaginatorDirective implements OnInit {
  mobilePageLinksSize = 3;
  desktopPageLinksSize = 5;

  constructor(private paginator: Paginator) {}

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    console.log(`${event}`);
    this.determinePageLinkSize();
  }

  ngOnInit() {
    this.determinePageLinkSize();
  }

  private determinePageLinkSize(): void {
    const screenWidth = window.innerWidth;
    if (screenWidth < 640) {
      this.paginator.pageLinkSize = this.mobilePageLinksSize;
      this.paginator.updatePageLinks();
    } else {
      this.paginator.pageLinkSize = this.desktopPageLinksSize;
      this.paginator.updatePageLinks();
    }
    console.log(`SCREEN SIZE : ${screenWidth} - PAGE LINK : ${this.paginator.pageLinkSize}`);
  }
}
