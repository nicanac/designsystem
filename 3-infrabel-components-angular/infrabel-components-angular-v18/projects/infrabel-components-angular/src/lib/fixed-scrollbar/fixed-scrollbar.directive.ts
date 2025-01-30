import {
  AfterViewInit,
  Directive,
  ElementRef,
  Renderer2,
  OnDestroy,
  HostListener,
  input,
  inject
} from '@angular/core';
import { InfUtils } from '../inf-utils';
import { fromEvent } from 'rxjs';

/**
 * A directive that adds a fixed scrollbar beneath tables when they are visible on screen.
 * This creates a persistent horizontal scrollbar that stays visible at the bottom of the viewport
 * when the table is in view, improving UX for wide, scrollable tables.
 *
 * @remarks
 * The directive creates two main elements:
 * 1. A fixed scrollbar div that mirrors the table's scroll position
 * 2. A placeholder div that matches the table's full width
 *
 * The scrollbar remains synchronized with the table's scroll position through
 * bidirectional scroll event listeners.
 *
 * @usageNotes
 * Add `[infFixedScrollbar]` to a `<p-table>` component:
 * ```html
 * <p-table [infFixedScrollbar]>
 *   <!-- table content -->
 * </p-table>
 * ```
 */
@Directive({
  selector: '[infFixedScrollbar]',
  standalone: true,
})
export class FixedScrollbarDirective implements AfterViewInit, OnDestroy {
  scrollbarBackground = input('var(--theme-bg-page)', {
    alias: 'infFixedScrollbar'
  });

  // Track DOM elements used by the directive
  private scrollBarDiv!: HTMLElement;
  private scrollBarPlaceholder!: HTMLElement;
  private tableWrapper!: HTMLElement;
  private table!: HTMLElement;
  
  // Observers for tracking changes
  private observer!: MutationObserver;
  private resizeObserver!: ResizeObserver;
  
  // Flag to prevent infinite scroll sync loops
  private isSyncingScroll = false;

  // Timeout Debounce
  private scrollDebounceTime = 16; // Approximately 60fps
  private scrollTimeout: number | null = null;
  private resizeDebounceTime = 150; // Can be lower than scroll
  private resizeTimeout: number | null = null;  

  // Allows automatic unsubscriptions when the component is destroyed.
   private destroy$ = InfUtils.destroy();

  // Inject dependencies
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);


  /**
   * Handles window scroll events to show/hide the fixed scrollbar
   * based on table visibility in viewport
   */
  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (this.scrollTimeout) {
      window.clearTimeout(this.scrollTimeout);
    }
    
    this.scrollTimeout = window.setTimeout(() => {
      this.checkElementVisibility(this.el.nativeElement);
    }, this.scrollDebounceTime);
  }
  
   /**
   * Handles window resize events
   * @remarks This might be redundant with ResizeObserver and could be removed
   * since ResizeObserver will catch container size changes anyway
   */
   @HostListener('window:resize')
   onWindowResize(): void {
     if (this.resizeTimeout) {
       window.clearTimeout(this.resizeTimeout);
     }
     
     this.resizeTimeout = window.setTimeout(() => {
       this.checkElementVisibility(this.el.nativeElement);
     }, this.resizeDebounceTime);
   }

  /**
   * Initializes the directive by:
   * 1. Creating the fixed scrollbar elements
   * 2. Setting up scroll synchronization
   * 3. Initializing observers for size and content changes
   */
  ngAfterViewInit(): void {
    const element: HTMLElement = this.el.nativeElement;
    this.tableWrapper = element.querySelector('.p-datatable-wrapper') as HTMLElement;

    if (!this.tableWrapper) {
      console.warn('The target element does not have a `.p-datatable-wrapper` child.');
      return;
    }

    this.table = this.tableWrapper.querySelector('table') as HTMLElement;

    // Create scrollbar container with proper styling
    this.scrollBarDiv = this.renderer.createElement('div');
    this.renderer.addClass(this.scrollBarDiv, 'table-fixed-scrollbar');
    
    if(this.scrollbarBackground()) {
      this.scrollBarDiv.style.setProperty('--fixed-scrollbar-surface', this.scrollbarBackground());
    }
    
    // Create placeholder that matches table width
    this.scrollBarPlaceholder = this.renderer.createElement('div');
    this.renderer.addClass(this.scrollBarPlaceholder, 'table-fixed-scrollbar-placeholder');

    this.updateWidths();
    this.checkElementVisibility(element);

    // Add elements to DOM
    this.renderer.appendChild(this.scrollBarDiv, this.scrollBarPlaceholder);
    this.renderer.appendChild(element, this.scrollBarDiv);

    this.addScrollSync(this.tableWrapper, this.scrollBarDiv);
    this.observeTableChanges(this.table, this.scrollBarPlaceholder);
    this.observeTableResize();
  }

  /**
   * Cleanup all observers and timeouts when directive is destroyed
   */
  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    if (this.scrollTimeout) {
      window.clearTimeout(this.scrollTimeout);
    }
    if (this.resizeTimeout) {
      window.clearTimeout(this.resizeTimeout);
    }
  }
  
  /**
   * Sets up bidirectional scroll synchronization between the table and fixed scrollbar
   * Uses a flag to prevent infinite loops when syncing scroll positions
   */
  private addScrollSync(tableWrapper: HTMLElement, scrollBarDiv: HTMLElement): void {
      fromEvent(tableWrapper, 'scroll')
        .pipe(this.destroy$())
        .subscribe(() => {
          if (!this.isSyncingScroll) {
            this.isSyncingScroll = true;
            scrollBarDiv.scrollLeft = tableWrapper.scrollLeft;
            this.isSyncingScroll = false;
          }
        });

    fromEvent(scrollBarDiv, 'scroll')
      .pipe(this.destroy$())
      .subscribe(() => {
      if (!this.isSyncingScroll) {
        this.isSyncingScroll = true;
        tableWrapper.scrollLeft = scrollBarDiv.scrollLeft;
        this.isSyncingScroll = false;
      }
    });
  }

  /**
   * Checks if target element is visible within the viewport
   * Includes offset corrections for header and footer areas
   */
  private isElementInViewport(element: HTMLElement): boolean {
    const rect = element.getBoundingClientRect();
    const headerOffset = 80; // Adjust based on your layout
    const footerOffset = 10;  // Adjust based on your layout
    
    return (
      (rect.top + headerOffset) <= (window.innerHeight || document.documentElement.clientHeight) &&
      (rect.top + rect.height + footerOffset) >= (window.innerHeight || document.documentElement.clientHeight)
    );
  }

  /**
   * Updates widths of scrollbar elements to match table dimensions
   */
  private updateWidths(): void {
    if (this.scrollBarDiv && this.scrollBarPlaceholder && this.tableWrapper && this.table) {
      const tableWrapperWidth = this.tableWrapper.clientWidth;
      const tableScrollWidth = this.table.scrollWidth;
      this.renderer.setStyle(this.scrollBarDiv, 'display', tableScrollWidth > tableWrapperWidth ? 'block' : 'none');
      
      this.renderer.setStyle(this.scrollBarDiv, 'width', `${tableWrapperWidth}px`);
      this.renderer.setStyle(this.scrollBarPlaceholder, 'width', `${tableScrollWidth}px`);
    }
  }

  
  /**
   * Observes changes in table content and updates scrollbar width accordingly
   * Uses debouncing to prevent excessive updates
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
        this.checkElementVisibility(this.el.nativeElement);
      }, 500);
    });

    this.observer.observe(table, {
      childList: true,
      subtree: true,
      attributes: false,
    });
  }

  /**
   * Sets up ResizeObserver to track table size changes
   * @remarks This is more reliable than window resize events for tracking actual table size changes
   */
  private observeTableResize(): void {
    if (!this.tableWrapper) return;
  
    this.resizeObserver = new ResizeObserver(() => {
        this.updateWidths();
        this.checkElementVisibility(this.el.nativeElement);
    });
  
    this.resizeObserver.observe(this.tableWrapper);
  }

  /**
   * Updates visibility class based on table position in viewport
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