import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'inf-top-paginator',
  standalone: true,
  imports: [
    ButtonModule,
    FormsModule,  
    InputNumberModule
  ],
  templateUrl: './top-paginator.component.html',
  styleUrl: './top-paginator.component.scss'
})
export class TopPaginatorComponent {
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() disabled = false;

  @Output() pageChange = new EventEmitter<number>();

  get isPreviousDisabled(): boolean {
    return this.disabled || this.currentPage === 1;
  }

  get isNextDisabled(): boolean {
    return this.disabled || this.currentPage === this.totalPages;
  }

  goToPage(pageNumber: number) {
    if (!this.disabled && pageNumber >= 1 && pageNumber <= this.totalPages) {
      this.pageChange.emit(pageNumber);
    }
  }

  onInputPageChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const pageNumber = parseInt(input.value, 10);

    if (pageNumber && pageNumber > 0 && pageNumber <= this.totalPages) {
      this.goToPage(pageNumber);
    } else {
      // Reset to current page if invalid
      input.value = this.currentPage.toString();
    }
  }

}
