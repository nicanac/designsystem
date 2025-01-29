import {
  AfterViewInit,
  Directive,
  ElementRef,
  Renderer2,
  OnDestroy,
  HostListener,
} from '@angular/core';

/**
 * Directive for adding a fixed scrollbar and dynamically synchronizing its scroll position with a target element.
 *
 * @usageNotes
 * Add `[infFixedScrollbar]` to a `<p-table>` or compatible element to append a div with class `table-fixed-scrollbar`.
 *
 * @publicApi
 */
@Directive({
  selector: '[infFixedScrollbar]',
  standalone: true,
})
export class FixedScrollbarDirective implements AfterViewInit, OnDestroy {
  private scrollBarDiv!: HTMLElement;
  private scrollBarPlaceholder!: HTMLElement;
  private tableWrapper!: HTMLElement;
  private table!: HTMLElement;
  private observer!: MutationObserver;
  private isSyncingScroll = false;
  
  constructor(private el: ElementRef, private renderer: Renderer2) {}

    /**
   * Host listener to trigger visibility check on scroll events.
   */
    @HostListener('window:scroll')
    onWindowScroll(): void {
      this.checkElementVisibility(this.el.nativeElement);
    }
  
  /**
   * Host listener to handle window resize and recalculate widths.
   */
  @HostListener('window:resize')
  onWindowResize(): void {
    console.log('resize window');
    this.updateWidths();
  }
  
  /**
   * Adds a fixed scrollbar div after the target element and synchronizes scroll positions.
   */
  ngAfterViewInit(): void {
    const element: HTMLElement = this.el.nativeElement;
    this.tableWrapper = element.querySelector('.p-datatable-wrapper') as HTMLElement;

    if (!this.tableWrapper) {
      console.warn('The target element does not have a `.p-datatable-wrapper` child.');
      return;
    }

    this.table = this.tableWrapper.querySelector('table') as HTMLElement;

    // Création du conteneur de scrollbar
    this.scrollBarDiv = this.renderer.createElement('div');
    this.renderer.addClass(this.scrollBarDiv, 'table-fixed-scrollbar');

    // Création du placeholder de scrollbar
    this.scrollBarPlaceholder = this.renderer.createElement('div');
    this.renderer.addClass(this.scrollBarPlaceholder, 'table-fixed-scrollbar-placeholder');

    // Update width of the scrollbar and its placeholder
    this.updateWidths();

    // Ajout des éléments au DOM
    this.renderer.appendChild(this.scrollBarDiv, this.scrollBarPlaceholder);
    this.renderer.appendChild(element, this.scrollBarDiv);

    // Synchronisation des scrolls
    this.addScrollSync(this.tableWrapper, this.scrollBarDiv);

    // Observer les changements dans le tableau
    this.observeTableChanges(this.table, this.scrollBarPlaceholder);
  }

    /**
   * Cleans up the MutationObserver when the directive is destroyed.
   */
    ngOnDestroy(): void {
      if (this.observer) {
        this.observer.disconnect();
      }
    }

  /**
   * Synchronizes the scroll position of the target and scrollbar elements.
   * @param tableWrapper - The scrollable table content container
   * @param scrollBarDiv - The custom scrollbar container
   */
  private addScrollSync(tableWrapper: HTMLElement, scrollBarDiv: HTMLElement): void {
    // Sync tableWrapper -> scrollBarDiv
    tableWrapper.addEventListener('scroll', () => {
      if (!this.isSyncingScroll) {
        this.isSyncingScroll = true;
        scrollBarDiv.scrollLeft = tableWrapper.scrollLeft;
        this.isSyncingScroll = false;
      }
    });

    // Sync scrollBarDiv -> tableWrapper
    scrollBarDiv.addEventListener('scroll', () => {
      if (!this.isSyncingScroll) {
        this.isSyncingScroll = true;
        tableWrapper.scrollLeft = scrollBarDiv.scrollLeft;
        this.isSyncingScroll = false;
      }
    });
  }

  /**
   * Observes changes in the table and updates the scrollbar width dynamically.
   * @param table - The table element inside the table wrapper
   * @param scrollBarPlaceholder - The scrollbar placeholder div
   */
  private observeTableChanges(table: HTMLElement, scrollBarPlaceholder: HTMLElement): void {
    let timeoutId: number | null = null;
    this.observer = new MutationObserver(() => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = window.setTimeout(() => {
        const newScrollWidth = table.scrollWidth;
        this.renderer.setStyle(scrollBarPlaceholder, 'width', `${newScrollWidth}px`);
        console.log('Table content changed. Updated scrollbar width:', newScrollWidth);
      }, 500);
    });

    // Observe changes to the child elements and subtree of the table
    this.observer.observe(table, {
      childList: true, // Watch for changes to the children
      subtree: true,   // Watch for changes in all descendants
      attributes: false,
    });
  }


  /**
   * Checks if the table element is visible within the viewport.
   */
  private isElementInViewport(element: HTMLElement): boolean {
    const rect = element.getBoundingClientRect();
    const offsetStartCorrection = 128;
    const offsetEndCorrection = 10;
    return (
      (rect.top + offsetStartCorrection) <= (window.innerHeight || document.documentElement.clientHeight) &&
      (rect.top + rect.height + offsetEndCorrection) >= (window.innerHeight || document.documentElement.clientHeight)
    );
  }

  /**
   * Updates the widths of the scrollbar and its placeholder.
   */
    private updateWidths(): void {
      if (this.scrollBarDiv && this.scrollBarPlaceholder && this.tableWrapper && this.table) {
        const tableWrapperWidth = this.tableWrapper.clientWidth;
        const tableScrollWidth = this.table.scrollWidth;
  
        this.renderer.setStyle(this.scrollBarDiv, 'width', `${tableWrapperWidth}px`);
        this.renderer.setStyle(this.scrollBarPlaceholder, 'width', `${tableScrollWidth}px`);
  
        console.log('Updated widths - ScrollBarDiv:', tableWrapperWidth, 'Placeholder:', tableScrollWidth);
      }
    }

  /**
   * Checks the visibility of the table on scroll.
   */
  private checkElementVisibility(element: HTMLElement): void {
    const isVisible = this.isElementInViewport(element);
    if (isVisible) {
      this.renderer.addClass(element, 'visible-fixed-scrollbar');
    } else {
      this.renderer.removeClass(element, 'visible-fixed-scrollbar');
    }
  }
}
