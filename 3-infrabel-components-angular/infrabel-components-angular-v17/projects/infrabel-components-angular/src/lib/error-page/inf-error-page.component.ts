import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { AfterViewInit, Component, QueryList, signal, TemplateRef, ViewChildren } from '@angular/core';
import { EventType, Router } from '@angular/router';
import { DefaultErrorPageComponent, Error401PageComponent, Error404PageComponent, Error500PageComponent, Error504PageComponent, ErrorDataModel, InfUtils, TemplateNameDirective } from '../../public-api';
import { filter } from 'rxjs';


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
    TemplateNameDirective
  ],
  templateUrl: './inf-error-page.component.html',
  styleUrl: './inf-error-page.component.scss'
})
export class InfErrorPageComponent implements AfterViewInit {
  @ViewChildren(TemplateNameDirective) templates!: QueryList<TemplateNameDirective>;
  error: HttpErrorResponse;
  data: ErrorDataModel;
  private destroy$ = InfUtils.destroy();
  errorTemplate = signal<TemplateRef<any>>(null);

  constructor(private router: Router) {
    router.events.pipe(this.destroy$(), filter(event => [EventType.NavigationEnd, EventType.NavigationSkipped].includes(event.type))).subscribe(() => {
      const navigation = this.router.getCurrentNavigation();
      this.data = navigation?.extras?.state?.["errorData"];
      this.error = navigation?.extras?.state?.["error"];
      this.errorTemplate.set(this.getTemplate(this.error?.status.toString()));
    });
  }

  ngAfterViewInit(): void {
    this.errorTemplate.set(this.getTemplate(this.error?.status.toString()));
  }

  getTemplate(id: string): TemplateRef<any> | null {
    if (!this.templates)
      return null;
    const searchedTemplate = this.templates.toArray().find((template: any) => template.name === id);
    return searchedTemplate ? searchedTemplate.template : this.templates.last.template;
  }
}

