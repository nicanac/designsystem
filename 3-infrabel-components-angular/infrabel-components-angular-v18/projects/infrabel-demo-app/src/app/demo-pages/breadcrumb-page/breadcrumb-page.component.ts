import { Component } from '@angular/core';
import { Breadcrumb, BreadcrumbComponent } from  '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'breadcrumb-page',
  standalone: true,
  imports: [BreadcrumbComponent, DemoPageTitleComponent, DemoPageSourceComponent],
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

  testBreadcrumbs: Breadcrumb[] = [
    { label: 'Home', routerLink: '/' },
    { label: 'Software', routerLink: '/Software' },
    { label: 'Project Management', routerLink: '/Software/ProjectManagement' },
    {
      label: 'Microsoft Project',
      routerLink: '/Software/ProjectManagement/MicrosoftProject',
    },
    {
      label: 'Just one more',
      routerLink: '/Software/ProjectManagement/MicrosoftProject/JustOneMore'
    },
    {
      label: 'Just two more',
      routerLink: '/Software/ProjectManagement/MicrosoftProject/JustOneMore/JustTwoMore'
    },
    {
      label: 'Just three more',
      routerLink: '/Software/ProjectManagement/MicrosoftProject/JustOneMore/JustTwoMore/JustThreeMore'
    },
  ];
}
