import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, Renderer2 } from '@angular/core';
import { ActivatedRoute, Router, Routes } from '@angular/router'; // Import Router and ActivatedRoute
import { MenuItem, SharedModule } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { Menu, MenuModule } from 'primeng/menu';
import { actionRoutes, formRoutes } from '../app.routes';

@Component({
  selector: 'demo-menu',
  standalone: true,
  imports: [CommonModule, MenuModule, ButtonModule, SharedModule],
  templateUrl: './demo-menu.component.html',
  styleUrls: ['./demo-menu.component.scss'],
})
export class DemoMenuComponent implements OnInit {
  items: MenuItem[] | undefined;

  constructor(private renderer: Renderer2, private el: ElementRef) {} // Inject Router and ActivatedRoute

  ngOnInit() {
    this.items = [
      {
        label: 'Actions',
        items: this.mapRoutes(actionRoutes),
      },
      {
        label: 'Form Elements',
        items: this.mapRoutes(formRoutes),
      },
    ];
  }

  openMenu() {
    if (!this.el.nativeElement.classList.value.includes('--full-height'))
      this.renderer.addClass(this.el.nativeElement, '--full-height');
    else this.renderer.removeClass(this.el.nativeElement, '--full-height');
  }

  private mapRoutes(routes: Routes) {
    return routes.map((x) => ({
      label: <string>x.title,
      routerLink: x.path,
    }));
  }
}

