import { Component } from '@angular/core';
import { BreadcrumbComponent } from '../../../../../infrabel-components-angular/src/lib/breadcrumb/breadcrumb.component';

@Component({
  selector: 'breadcrumb-page',
  standalone: true,
  imports: [
    BreadcrumbComponent
  ],
  templateUrl: './breadcrumb-page.component.html',
  styleUrl: './breadcrumb-page.component.scss'
})
export class BreadcrumbPageComponent {

  items = ['Home', 'Software', 'Project Management', 'Microsoft Project'];

}
