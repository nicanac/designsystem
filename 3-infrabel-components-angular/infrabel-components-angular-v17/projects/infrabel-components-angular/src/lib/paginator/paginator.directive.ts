import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Directive,
  ElementRef,
  HostListener,
  Inject,
  Input,
  OnInit,
  Renderer2,
} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Paginator, PaginatorState } from 'primeng/paginator';
import { Table } from 'primeng/table';
import { Subject, debounceTime, tap } from 'rxjs';
import { InfUtils } from '../inf-utils';

@Directive({
  selector: '[infPaginator]',
  standalone: true,
})
export class PaginatorDirective implements OnInit, AfterViewInit {
  desktopPageLinksSize = 5;
  tabletMobilePageLinksSize = 3;

  resize$ = new Subject<void>();
  private destroy$ = InfUtils.destroy();
  private window: Window;
  private _table: Table;

  constructor(
    private paginator: Paginator,
    private elementRef: ElementRef,
    private renderer: Renderer2,
    private translate: TranslateService,
    private changeDetectorRef: ChangeDetectorRef,
    @Inject(DOCUMENT) private document: any,
  ) {
    this.window = document.defaultView;
    this.translate.onLangChange.pipe(this.destroy$()).subscribe(() => {
      this.ngOnInit();
    });
  }

  get table() {
    return this._table;
  }

  @Input() set table(val: Table) {
    this._table = val;
    this.addTablePaginatorAttributes();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.resize$.next();
  }

  ngOnInit(): void {
    this.addInfrabelAttributes();
    this.adaptTableOnPageChange();
    this.determinePageLinkSize();

    this.resize$
      .pipe(debounceTime(100), this.destroy$())
      .subscribe(() => this.determinePageLinkSize());
  }

  ngAfterViewInit() {
    const referenceElement = this.elementRef.nativeElement.querySelector(
      '.p-paginator-current',
    ) as HTMLElement;

    if (referenceElement) {
      const divElement = this.renderer.createElement('div');
      this.renderer.addClass(divElement, 'p-paginator-element-list');

      let nextElement = referenceElement.nextElementSibling;
      while (nextElement) {
        divElement.appendChild(nextElement);
        nextElement = referenceElement.nextElementSibling;
      }

      this.renderer.appendChild(referenceElement.parentElement, divElement);
    }
  }

  private determinePageLinkSize(): void {
    const screenWidth = window.innerWidth;
    if (screenWidth >= 1024) {
      this.paginator.pageLinkSize = this.desktopPageLinksSize;
    } else {
      this.paginator.pageLinkSize = this.tabletMobilePageLinksSize;
    }
    this.paginator.updatePageLinks();
    this.changeDetectorRef.detectChanges();
  }

  private addTablePaginatorAttributes() {
    this.renderer.addClass(this.elementRef.nativeElement, 'p-paginator-bottom');
    this.paginator.rows = this.table.rows;
    this.paginator.totalRecords = this.table.totalRecords;
    this.paginator.rowsPerPageOptions = this.table.rowsPerPageOptions;
  }

  private adaptTableOnPageChange() {
    if (this.table) {
      this.paginator.onPageChange
        .pipe(
          this.destroy$(),
          tap((e: PaginatorState) => {
            this.table.onPageChange({
              first: e.first,
              rows: e.rows,
            });
            this.window.scrollTo({ top: 0, behavior: 'smooth' });
          }),
        )
        .subscribe();
    }
  }

  private addInfrabelAttributes() {
    this.paginator.showFirstLastIcon = true;
    this.paginator.showCurrentPageReport = true;
    this.paginator.showFirstLastIcon = true;
    this.paginator.currentPageReportTemplate = this.translate.instant(
      'infrabel.pageReport',
      {
        first: '{first}',
        last: '{last}',
        totalRecords: '{totalRecords}',
      },
    );
  }
}

