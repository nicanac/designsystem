import { Button } from 'primeng/button';
import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * @fileoverview This file defines the `SearchNavComponent`, a standalone Angular component
 * designed to provide a search navigation feature within an application. It incorporates a search input
 * and a conditional reset button. The component leverages PrimeNG for UI components, Angular forms for
 * handling input, and @jsverse/transloco for internationalization, enabling dynamic text translation.
 *
 * @requires primeng/button:ButtonModule - Used for the reset button in the search component.
 * @requires @angular/core:Component - Angular decorator that identifies a class as an Angular component and provides configuration metadata.
 * @requires @angular/forms:FormsModule, ngModel - Angular modules and directives for handling form inputs and two-way data binding.
 * @requires primeng/inputtext:InputTextModule - PrimeNG module for the input text component.
 * @requires primeng/inputgroup:InputGroupModule - PrimeNG module for grouping UI elements together.
 * @requires @jsverse/transloco:TranslocoModule - Module for supporting internationalization by translating text.
 *
 * @example
 * To integrate the `SearchNavComponent` into your Angular application, ensure you have imported the necessary modules and components.
 * Include it in your template as follows:
 * <inf-search-nav></inf-search-nav>
 * <example-url>https://tst-example.infrabel.be/designsystemng/input-search</example-url>
 * Being a standalone component, it does not require declaration in any NgModule.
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
  /**
   * The search term used in the search navigation component.
   */
  term = model('');
  /**
   * Represents the search term model.
   */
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
