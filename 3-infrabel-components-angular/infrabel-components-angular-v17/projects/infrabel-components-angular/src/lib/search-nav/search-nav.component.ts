import { Button } from 'primeng/button';
import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * Search navigation component for the application.
 * Provides a search input field and a reset button.
 * @returns The search navigation component.	
 * @example
 * <inf-search-nav></inf-search-nav>
 */
@Component({
  selector: 'inf-search-nav',
  standalone: true,
  imports: [
    Button,
    FormsModule,
    InputGroupModule,
    InputTextModule,
    TranslocoDirective,
  ],
  templateUrl: './search-nav.component.html',
  styleUrl: './search-nav.component.scss',
})
export class SearchNavComponent {
  term = model('');
  termModel = '';

  /**
   * Handles the input event on the search input field.
   */
  onInput() {
    this.term.set(this.termModel);
  }

  /**
   * Resets the search input field.
   */
  reset() {
    this.termModel = '';
    this.onInput();
  }
}
