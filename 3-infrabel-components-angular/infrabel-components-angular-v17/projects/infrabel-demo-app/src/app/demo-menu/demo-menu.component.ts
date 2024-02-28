import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MenuItem, PrimeTemplate, SharedModule } from 'primeng/api';
import { MenuModule } from 'primeng/menu';
import { componentRoutes, formRoutes } from '../app.routes';
import { Routes } from '@angular/router';

@Component({
  selector: 'demo-menu',
  standalone: true,
  imports: [CommonModule, MenuModule, SharedModule],
  templateUrl: './demo-menu.component.html',
  styleUrl: './demo-menu.component.scss',
})
export class DemoMenuComponent implements OnInit {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Components',
        items: this.mapRoutes(componentRoutes),
      },
      {
        label: 'Form Elements',
        items: this.mapRoutes(formRoutes),
      },
    ];
  }
  private mapRoutes(routes: Routes) {
    return routes.map((x) => ({
      label: <string>x.title,
      routerLink: x.path,
    }));
  }
}

