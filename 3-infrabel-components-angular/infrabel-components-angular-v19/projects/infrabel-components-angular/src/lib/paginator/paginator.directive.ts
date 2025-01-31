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

/**
 * Custom directive for the table pagination and paginator primeng component.
 * This directive adds features to pagination such as styling, the number of page links based on screen size, and scrolling of a paginated table according to page changes.
 *
 * For the table pagination :
 * - Enable "paginator" property of "dt" table : [paginator]="true".
 * - The implicit table paginator isn't shown.
 * - So a paginator with the paginator directive have to be added.
 * - Link these paginator with the "dt" table : [table]="dt".
 *
 * @example
 * <p-table
 *   #dt
 *   [columns]="cols"
 *   [value]="cars"
 *   [paginator]="true"
 *   [rows]="5"
 * >
 *    ...
 * </p-table>
 * <p-paginator
 *   [showFirstLastIcon]="true"
 *   [showCurrentPageReport]="true"
 *   infPaginator
 *   [table]="dt"
 * >
 * </p-paginator>
 *
 */
@Directive({
  selector: '[infPaginator]',
  standalone: true,
})
export class PaginatorDirective implements OnInit, AfterViewInit {
  /**
   * Number of page links to display on desktop.
   */
  desktopPageLinksSize = 5;

  /**
   * Number of page links to display on tablet.
   */
  tabletMobilePageLinksSize = 3;

  /**
   * Subject on window resizing.
   */
  resize$ = new Subject<void>();

  private destroy$ = InfUtils.destroy();
  private window: Window;
  private _table: Table;
  private translocoService = inject(TranslocoService);

  /**
   * Creates a new instance of the PaginatorDirective class.
   * @param paginator - The paginator component.
   * @param elementRef - The element ref.
   * @param renderer - The renderer2.
   * @param changeDetectorRef - The change detector ref.
   * @param document - The document.
   */
  constructor(
    private paginator: Paginator,
    private elementRef: ElementRef,
    private renderer: Renderer2,
    private changeDetectorRef: ChangeDetectorRef,
    @Inject(DOCUMENT) private document: any,
  ) {
    this.window = document.defaultView;
  }

  /**
   * Get the primeng table component linked to paginator.
   */
  get table() {
    return this._table;
  }

  /**
   * Set a primeng table component to link to the paginator.
   */
  @Input() set table(val: Table) {
    this._table = val;
    this.addTablePaginatorAttributes();
  }

  /**
   * Decorator listens for the resize event on the window object.
   */
  @HostListener('window:resize')
  onResize(): void {
    this.resize$.next();
  }

  /**
   * Called after Angular has initialized all data-bound properties of the directive.
   * Adds infrabel attributes, adapts table on page change and determines the page link size.
   */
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

    // Check if paginator must be hidden
    this.hidePaginatorIfSinglePage();
  }

  /**
   * Called after Angular has fully initialized the directive's view.
   * Add a p-paginator-element-list element.
   */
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

  
  private hidePaginatorIfSinglePage(): void {
    const paginatorElement = this.elementRef.nativeElement;
  
    if (this.paginator.totalRecords <= this.paginator.rows) {
      this.renderer.setStyle(paginatorElement, 'display', 'none');
    } else {
      this.renderer.removeStyle(paginatorElement, 'display');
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

    // Check if paginator must be hidden
    this.hidePaginatorIfSinglePage();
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

