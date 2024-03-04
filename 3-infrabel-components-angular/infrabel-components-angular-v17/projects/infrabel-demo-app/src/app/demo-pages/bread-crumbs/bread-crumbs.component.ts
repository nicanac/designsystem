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
    this.itemsView = [{ label: 'Computer',styleClass:'item' }, { label: 'Notebook',styleClass:'item' }, { label: 'Accessories',styleClass:'item' }, { label: 'Backpacks' }, { label: 'Item',styleClass:'item' }];
    this.homeView = { icon: 'pi pi-home', routerLink: '/' };


    this.itemsAll = [{ label: 'Computer', styleClass:'item' }, { label: 'Notebook', styleClass:'item',  }, { label: 'Accessories', styleClass:'item' }, { label: 'Backpacks', styleClass:'item' }, { label: 'Item', styleClass:'item' }, { label: 'SubItem', styleClass:'item' },  { label: 'SubItem', styleClass:'item'}, { label: 'SubItem', styleClass:'item' }];
  }
}
