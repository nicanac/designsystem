import { Router, ActivatedRoute } from '@angular/router'; // Import Router and ActivatedRoute
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MenuItem, PrimeTemplate, SharedModule } from 'primeng/api';
import { MenuModule } from 'primeng/menu';
import { actionRoutes, formRoutes, indicatorRoutes } from '../app.routes';
import { Routes } from '@angular/router';

@Component({
  selector: 'demo-menu',
  standalone: true,
  imports: [CommonModule, MenuModule, SharedModule],
  templateUrl: './demo-menu.component.html',
  styleUrls: ['./demo-menu.component.scss'],
})
export class DemoMenuComponent implements OnInit {
  items: MenuItem[] | undefined;

  constructor(private router: Router, private route: ActivatedRoute) {} // Inject Router and ActivatedRoute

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
      {
        label: 'Indicators',
        items: this.mapRoutes(indicatorRoutes)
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

