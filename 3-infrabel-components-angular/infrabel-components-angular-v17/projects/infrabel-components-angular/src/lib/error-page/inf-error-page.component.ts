import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, QueryList, TemplateRef, ViewChildren } from '@angular/core';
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
export class InfErrorPageComponent {
  @ViewChildren(TemplateNameDirective) templates!: QueryList<TemplateNameDirective>;
  error: HttpErrorResponse;
  data: ErrorDataModel;
  errorTemplate!: TemplateRef<any>;
  private destroy$ = InfUtils.destroy();

  constructor(private router: Router, private cdr: ChangeDetectorRef) {
    router.events.pipe(this.destroy$(), filter(event => [EventType.NavigationEnd, EventType.NavigationSkipped].includes(event.type))).subscribe(event => {
      const navigation = this.router.getCurrentNavigation();
      this.data = navigation?.extras?.state?.["errorData"];
      this.error = navigation?.extras?.state?.["error"];
      this.errorTemplate = this.getTemplate(this.error?.status.toString());
    });
  }

  ngAfterViewInit(): void {
    this.errorTemplate = this.getTemplate(this.error?.status.toString());
    this.cdr.detectChanges();
  }

  getTemplate(id: string): TemplateRef<any> | null {
    return this.templates ? (this.templates.toArray().find((template: any) =>
      template.name === id)?.template! ?? this.templates.last?.template) : null;
  }
}

