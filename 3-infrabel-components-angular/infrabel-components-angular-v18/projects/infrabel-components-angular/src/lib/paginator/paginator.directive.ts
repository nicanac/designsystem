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
  private showingTextNode: Text | null = null;
  private ofEntriesElement: HTMLElement | null = null;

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
   * Subscribes to translation changes, adapts table on page change, determines page link size, and hides paginator if only one page exists.
   */
  ngOnInit(): void {
    this.translocoService
      .selectTranslation()
      .pipe(this.destroy$())
      .subscribe(() => {
        this.addInfrabelAttributes();
        this.updateCustomTexts();
        this.changeDetectorRef.detectChanges();
      });

    this.adaptTableOnPageChange();
    this.determinePageLinkSize();

    this.resize$
      .pipe(debounceTime(100), this.destroy$())
      .subscribe(() => this.determinePageLinkSize());

    this.hidePaginatorIfSinglePage();
  }

  /**
   * Called after Angular has fully initialized the directive's view.
   * Waits for translations to be loaded before creating the custom layout.
   */
  ngAfterViewInit() {
    this.translocoService
      .selectTranslation()
      .pipe(this.destroy$())
      .subscribe(() => {
        this.createCustomLayout();
      });
  }

  /**
   * Creates custom paginator layout with left section containing "Showing", dropdown, and "of X entries" text.
   * Only creates the layout if rowsPerPageOptions is defined (dropdown exists).
   */
  private createCustomLayout(): void {
    const paginatorElement = this.elementRef.nativeElement;

    if (paginatorElement.querySelector('.p-paginator-left-section')) {
      return;
    }

    const dropdown = paginatorElement.querySelector('.p-dropdown');

    if (!dropdown) {
      return;
    }

    const leftDiv = this.renderer.createElement('div');
    this.renderer.addClass(leftDiv, 'p-paginator-left-section');

    const showingDiv = this.renderer.createElement('div');
    this.renderer.addClass(showingDiv, 'p-paginator-showing-text');
    this.showingTextNode = this.renderer.createText(
      this.translocoService.translate('infrabel.showing') || 'Showing'
    );
    this.renderer.appendChild(showingDiv, this.showingTextNode);
    this.renderer.appendChild(leftDiv, showingDiv);

    this.renderer.appendChild(leftDiv, dropdown);

    this.ofEntriesElement = this.renderer.createElement('div');
    this.renderer.addClass(this.ofEntriesElement, 'p-paginator-of-entries-text');
    this.updateOfEntriesText(this.ofEntriesElement);
    this.renderer.appendChild(leftDiv, this.ofEntriesElement);

    this.renderer.insertBefore(paginatorElement, leftDiv, paginatorElement.firstChild);

    this.renderer.setStyle(paginatorElement, 'display', 'flex');

    this.paginator.onPageChange
      .pipe(this.destroy$())
      .subscribe(() => {
        if (this.ofEntriesElement) {
          this.updateOfEntriesText(this.ofEntriesElement);
        }
      });
  }

  /**
   * Updates custom text elements when language changes.
   * Updates both "Showing" text and "of X entries" text with new translations.
   */
  private updateCustomTexts(): void {
    if (this.showingTextNode) {
      this.renderer.setValue(
        this.showingTextNode,
        this.translocoService.translate('infrabel.showing')
      );
    }

    if (this.ofEntriesElement) {
      this.updateOfEntriesText(this.ofEntriesElement);
    }
  }

  /**
   * Updates the "of X entries" text element with current total records count.
   * @param element - The HTML element to update.
   */
  private updateOfEntriesText(element: HTMLElement): void {
    const totalRecords = this.paginator.totalRecords || 0;
    const text = this.translocoService.translate('infrabel.ofEntries', { totalRecords });
    this.renderer.setProperty(element, 'textContent', text);
  }

  /**
   * Hides the paginator if there is only one page or less to display.
   */
  private hidePaginatorIfSinglePage(): void {
    const paginatorElement = this.elementRef.nativeElement;

    if (this.paginator.totalRecords <= this.paginator.rows) {
      this.renderer.setStyle(paginatorElement, 'display', 'none');
    } else {
      this.renderer.removeStyle(paginatorElement, 'display');
    }
  }

  /**
   * Determines the number of page links to display based on screen width.
   * Uses desktop size for screens >= 1024px, otherwise uses tablet/mobile size.
   */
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

  /**
   * Adds table-specific attributes to the paginator and synchronizes pagination state.
   */
  private addTablePaginatorAttributes() {
    this.renderer.addClass(this.elementRef.nativeElement, 'p-paginator-bottom');
    this.paginator.first = this.table.first;
    this.paginator.rows = this.table.rows;
    this.paginator.totalRecords = this.table.totalRecords;
    this.paginator.rowsPerPageOptions = this.table.rowsPerPageOptions;

    this.hidePaginatorIfSinglePage();
  }

  /**
   * Adapts table pagination when page changes occur.
   * Updates table state and scrolls to top of page.
   */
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
            
                 
          // Retrieve the height of header
            const headerElement = this.document.querySelector('header') || 
                                  this.document.querySelector('.header') ||
                                  this.document.querySelector('[role="banner"]');
            
            const headerHeight = headerElement 
              ? headerElement.getBoundingClientRect().height 
              : 0;
            
            const offset = headerHeight + 48;
            const tableTop = this.table.el.nativeElement.getBoundingClientRect().top;
            const scrollPosition = window.pageYOffset + tableTop - offset;
            
            this.window.scrollTo({ 
              top: Math.max(0, scrollPosition),
              behavior: 'smooth' 
            });
          }),
        )
        .subscribe();
    }
  }

  /**
   * Adds custom Infrabel attributes to the paginator.
   * Sets the current page report template with translated text if not already defined.
   */
  private addInfrabelAttributes() {
    if (!this.paginator.currentPageReportTemplate) {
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
}
