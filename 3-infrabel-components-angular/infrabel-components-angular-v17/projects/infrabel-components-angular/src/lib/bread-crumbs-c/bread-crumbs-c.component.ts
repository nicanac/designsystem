import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, TemplateRef } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MenuItem, SharedModule } from 'primeng/api';
import { ChevronRightIcon } from 'primeng/icons/chevronright';
import { TooltipModule } from 'primeng/tooltip';
import { BreadcrumbItemClickEvent } from 'primeng/breadcrumb';

@Component({
  selector: 'inf-bread-crumbs-c',
  standalone: true,
  imports: [CommonModule,  RouterModule, TooltipModule, ChevronRightIcon, SharedModule],
  templateUrl: './bread-crumbs-c.component.html',
  styleUrl: './bread-crumbs-c.component.scss'
})
export class BreadCrumbsCComponent {

  @Input() styleClass: string | undefined;
  @Input() style: { [klass: string]: any } | null | undefined;
  @Input() model: MenuItem[] | undefined;
  separatorTemplate: TemplateRef<any> | undefined;
  itemTemplate: TemplateRef<any> | undefined;
  @Output() onItemClick: EventEmitter<BreadcrumbItemClickEvent> = new EventEmitter<BreadcrumbItemClickEvent>();


  constructor(private router: Router) {

  }


  isCurrentUrl(item: any): any {
    const { routerLink } = item;
    const lastPath = this.router ? this.router.url : '';

    return routerLink === lastPath ? 'page' : undefined;
  }


  onClick(event: MouseEvent, item: MenuItem) {
    if (item.disabled) {
      event.preventDefault();
      return;
    }

    if (!item.url && !item.routerLink) {
      event.preventDefault();
    }

    if (item.command) {
      item.command({
        originalEvent: event,
        item: item
      });
    }

    this.onItemClick.emit({
      originalEvent: event,
      item: item
    });
  }


}
