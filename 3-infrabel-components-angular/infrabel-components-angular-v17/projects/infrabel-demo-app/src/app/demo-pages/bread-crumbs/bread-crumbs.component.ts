import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'demo-bread-crumbs',
  standalone: true,
  imports: [BreadcrumbModule , DemoPageTitleComponent],
  templateUrl: './bread-crumbs.component.html',
  styleUrl: './bread-crumbs.component.scss'
})
export class BreadCrumbsComponent {
  itemsView: MenuItem[] | undefined;
  homeView: MenuItem | undefined;


  itemsAll: MenuItem[] | undefined;
  homeAll: MenuItem | undefined;


  ngOnInit() {
    this.itemsView = [{ label: 'Computer' }, { label: 'Notebook' }, { label: 'Accessories' }, { label: 'Backpacks' }, { label: 'Item' }];
    this.homeView = { icon: 'pi pi-home', routerLink: '/' };


    this.itemsAll = [{ label: 'Computer', styleClass:'item' }, { label: 'Notebook', styleClass:'item',  }, { label: 'Accessories' }, { label: 'Backpacks' }, { label: 'Item' }, { label: 'SubItem' }, , { label: 'SubItem' }, , { label: 'SubItem' }];
  }
}
