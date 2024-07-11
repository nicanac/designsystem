import {
  AfterViewInit,
  ChangeDetectorRef,
  Directive,
  ElementRef,
  HostListener,
  inject,
  Inject,
  Input,
  OnInit,
  Renderer2,
} from '@angular/core';
import { Paginator, PaginatorState } from 'primeng/paginator';
import { Table } from 'primeng/table';
import { Subject, debounceTime, tap } from 'rxjs';
import { InfUtils } from '../inf-utils';
import { DOCUMENT } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';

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
  private translocoService = inject(TranslocoService);

  constructor(
    private paginator: Paginator,
    private elementRef: ElementRef,
    private renderer: Renderer2,
    private changeDetectorRef: ChangeDetectorRef,
    @Inject(DOCUMENT) private document: any,
  ) {
    this.window = document.defaultView;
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
    this.translocoService
      .selectTranslation()
      .pipe(this.destroy$())
      .subscribe(() => {
        this.addInfrabelAttributes();
        this.changeDetectorRef.detectChanges();
      });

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
    this.paginator.first = this.table.first;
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
    this.paginator.currentPageReportTemplate = this.translocoService.translate(
      'infrabel.pageReport',
      {
        first: '{first}',
        last: '{last}',
        totalRecords: '{totalRecords}',
      },
    );
  }
}

