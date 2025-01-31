import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  AfterViewInit,
  Component,
  QueryList,
  signal,
  TemplateRef,
  ViewChildren,
} from '@angular/core';
import { EventType, Router } from '@angular/router';
import {
  DefaultErrorPageComponent,
  Error401PageComponent,
  Error404PageComponent,
  Error500PageComponent,
  Error504PageComponent,
  ErrorDataModel,
  InfTemplateDirective,
  InfUtils,
} from '../../public-api';
import { filter } from 'rxjs';

/**
 * A component for displaying error pages based on HTTP error status codes.
 */
@Component({
  selector: 'inf-error-page',
  standalone: true,
  imports: [
    CommonModule,
    Error401PageComponent,
    Error404PageComponent,
    Error500PageComponent,
    Error504PageComponent,
    DefaultErrorPageComponent,
    InfTemplateDirective,
  ],
  templateUrl: './inf-error-page.component.html',
  styleUrl: './inf-error-page.component.scss',
})
export class InfErrorPageComponent implements AfterViewInit {
  /**
   * Represents a collection of template directives.
   */
  @ViewChildren(InfTemplateDirective)
  templates!: QueryList<InfTemplateDirective>;

  /**
   * The HTTP error response object.
   */
  error: HttpErrorResponse;

  /**
   * Custom error data model.
   */
  data: ErrorDataModel;

  /**
   * A signal that holds the template reference for the error page.
   */
  errorTemplate = signal<TemplateRef<any>>(null);

  /**
   * Allows automatic unsubscriptions when the component is destroyed.
   */
  private destroy$ = InfUtils.destroy();

  /**
   * Subscribes to router events
   */
  constructor(private router: Router) {
    router.events
      .pipe(
        this.destroy$(),
        filter((event) =>
          [EventType.NavigationEnd, EventType.NavigationSkipped].includes(
            event.type,
          ),
        ),
      )
      .subscribe(() => {
        const navigation = this.router.getCurrentNavigation();
        this.data = navigation?.extras?.state?.['errorData'];
        this.error = navigation?.extras?.state?.['error'];
        this.errorTemplate.set(this.getTemplate(this.error?.status.toString()));
      });
  }

  /**
   * It sets the appropriate error template based on the HTTP error status code.
   */
  ngAfterViewInit(): void {
    this.errorTemplate.set(this.getTemplate(this.error?.status.toString()));
  }

  /**
   * Retrieves the appropriate template based on the HTTP error status code.
   *
   * @param id - The HTTP error status code as a string.
   * @returns The template reference for the error page or null if no template is found.
   */
  getTemplate(id: string): TemplateRef<any> | null {
    if (!this.templates) return null;
    const searchedTemplate = this.templates
      .toArray()
      .find((template: any) => template.getType() === id);
    return searchedTemplate
      ? searchedTemplate.template
      : this.templates.last.template;
  }
}

