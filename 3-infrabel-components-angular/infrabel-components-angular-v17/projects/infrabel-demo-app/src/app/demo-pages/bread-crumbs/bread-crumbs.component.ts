import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MenuItem, SharedModule } from 'primeng/api';
import { BreadCrumbC2Component, BreadCrumbsDirective } from '../../../../../infrabel-components-angular/src/public-api';
import {
  BreadCrumbsCComponent
} from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-bread-crumbs',
  standalone: true,
  imports: [BreadcrumbModule, SharedModule, DemoPageTitleComponent, BreadCrumbsDirective, BreadCrumbsCComponent, BreadCrumbC2Component],
  templateUrl: './bread-crumbs.component.html',
  styleUrl: './bread-crumbs.component.scss'
})
export class BreadCrumbsComponent {
  itemsView: MenuItem[] | undefined;
  homeView: MenuItem | undefined;

  itemsReponsive: MenuItem[] | undefined;
  homeAll: MenuItem | undefined;

  ngOnInit() {
    this.itemsView = [{ label: 'Home' }, { label: 'Software' }, { label: 'Project Management'}, { label: 'Microsoft Project' }];
    this.itemsReponsive = [{ label: 'Home' }, { label: 'Software' }, { label: 'Project Management'}, { label: 'Microsoft Project' }];
  }
}
