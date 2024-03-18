import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { BreadCrumbsDirective } from '../bread-crumbs/bread-crumbs.directive';

@Component({
  selector: 'inf-bread-crumb-c2',
  standalone: true,
  imports: [
    BreadcrumbModule,
    BreadCrumbsDirective,
  ],
  templateUrl: './bread-crumb-c2.component.html',
  styleUrl: './bread-crumb-c2.component.scss'
})
export class BreadCrumbC2Component implements OnInit{
  itemsReponsive: MenuItem[] | undefined;
  i =0;

  ngOnInit() {
    this.itemsReponsive = [{ label: 'Home ', index:1 }, { label: 'Software' }, { label: 'Project Management'}, { label: 'Microsoft Project' }];
  }

  counter() {
    return this.i = this.i+1;
  }
}
