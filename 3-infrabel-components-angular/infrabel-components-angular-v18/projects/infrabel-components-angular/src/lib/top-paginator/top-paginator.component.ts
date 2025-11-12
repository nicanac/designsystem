import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';

/**
 * TopPaginatorComponent - A compact pagination component for tabular data
 *
 * This component provides a minimal pagination interface with:
 * - Previous/Next navigation buttons
 * - Direct page input field with validation
 * - Current page display with total pages
 *
 * @example
 * ```html
 * <inf-top-paginator
 *   [currentPage]="1"
 *   [totalPages]="10"
 *   [disabled]="false"
 *   (pageChange)="onPageChange($event)">
 * </inf-top-paginator>
 * ```
 */
@Component({
  selector: 'inf-top-paginator',
  standalone: true,
  imports: [CommonModule, ButtonModule, FormsModule, InputNumberModule],
  templateUrl: './top-paginator.component.html',
  styleUrl: './top-paginator.component.scss',
})
export class TopPaginatorComponent {
  /** Current active page number (1-based) */
  @Input() currentPage = 1;

  /** Total number of available pages */
  @Input() totalPages = 1;

  /** Whether the pagination controls are disabled */
  @Input() disabled = false;

  /**
   * Emits the new page number when user navigates to a different page
   * Only emits valid page numbers within the range [1, totalPages]
   */
  @Output() pageChange = new EventEmitter<number>();

  /** Tracks if there was an invalid input attempt for user feedback */
  hasInputError = false;

  /**
   * Determines if the previous button should be disabled
   * Optimized to avoid redundant disabled checks
   */
  get isPreviousDisabled(): boolean {
    return this.disabled || this.currentPage <= 1;
  }

  /**
   * Determines if the next button should be disabled
   * Optimized to avoid redundant disabled checks
   */
  get isNextDisabled(): boolean {
    return this.disabled || this.currentPage >= this.totalPages;
  }

  /**
   * Navigates to the specified page number if valid
   * Provides user feedback for invalid page attempts
   *
   * @param pageNumber - The target page number (1-based)
   */
  goToPage(pageNumber: number): void {
    // Reset error state on new navigation attempt
    this.hasInputError = false;

    if (this.disabled) {
      return;
    }

    if (!this.isValidPageNumber(pageNumber)) {
      this.hasInputError = true;
      // Auto-clear error after 3 seconds for better UX
      setTimeout(() => (this.hasInputError = false), 3000);
      return;
    }

    this.pageChange.emit(pageNumber);
  }

  /**
   * Handles page input changes with comprehensive validation
   * Renamed for better clarity and purpose description
   *
   * @param event - The input change event
   */
  handlePageInputChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const inputValue = input.value.trim();

    // Reset error state
    this.hasInputError = false;

    // Handle empty input - reset to current page
    if (!inputValue) {
      input.value = this.currentPage.toString();
      return;
    }

    // Validate numeric input
    if (!this.isNumericInput(inputValue)) {
      this.hasInputError = true;
      input.value = this.currentPage.toString();
      // Auto-clear error after 3 seconds
      setTimeout(() => (this.hasInputError = false), 3000);
      return;
    }

    const pageNumber = parseInt(inputValue, 10);

    if (this.isValidPageNumber(pageNumber)) {
      this.goToPage(pageNumber);
    } else {
      this.hasInputError = true;
      input.value = this.currentPage.toString();
      // Auto-clear error after 3 seconds
      setTimeout(() => (this.hasInputError = false), 3000);
    }
  }

  /**
   * Handles keyboard events on the page input field
   *
   * @param event - The keyboard event
   */
  onInputKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.handlePageInputChange(event);
    }
  }

  /**
   * Validates if a page number is within valid range
   *
   * @param pageNumber - The page number to validate
   * @returns true if the page number is valid
   */
  private isValidPageNumber(pageNumber: number): boolean {
    return (
      !isNaN(pageNumber) && pageNumber >= 1 && pageNumber <= this.totalPages
    );
  }

  /**
   * Validates if input string contains only numeric characters
   *
   * @param input - The input string to validate
   * @returns true if input is numeric
   */
  private isNumericInput(input: string): boolean {
    return /^\d+$/.test(input);
  }
}

