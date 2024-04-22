import { Component } from '@angular/core';
import { Breadcrumb } from '../../../../../infrabel-components-angular/src/lib/breadcrumb/breadcrumb';
import { BreadcrumbComponent } from '../../../../../infrabel-components-angular/src/lib/breadcrumb/breadcrumb.component';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'breadcrumb-page',
  standalone: true,
  imports: [BreadcrumbComponent, DemoPageTitleComponent],
  templateUrl: './breadcrumb-page.component.html',
  styleUrl: './breadcrumb-page.component.scss',
})
export class BreadcrumbPageComponent {
  breadcrumbs: Breadcrumb[] = [
    { label: 'Home', routerLink: '/' },
    { label: 'Software', routerLink: '/Software' },
    { label: 'Project Management', routerLink: '/Software/ProjectManagement' },
    {
      label: 'Microsoft Project',
      routerLink: '/Software/ProjectManagement/MicrosoftProject',
    },
  ];
}
