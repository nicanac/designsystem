import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, Routes } from '@angular/router'; // Import Router and ActivatedRoute
import { MenuItem, SharedModule } from 'primeng/api';
import { MenuModule } from 'primeng/menu';
import { AppnameLogoComponent } from '../../../../infrabel-components-angular/src/lib/appname-logo/appname-logo.component';
import {
  visualsMediaRoutes,
  actionRoutes,
  formRoutes,
  navigationRoutes,
  listTablesRoutes,
  contentBlocksRoutes,
  overlaysRoutes,
  indicatorsRoutes,
} from '../app.routes';

@Component({
  selector: 'demo-menu',
  standalone: true,
  imports: [CommonModule, MenuModule, SharedModule, AppnameLogoComponent],
  templateUrl: './demo-menu.component.html',
  styleUrls: ['./demo-menu.component.scss'],
})
export class DemoMenuComponent implements OnInit {
  items: MenuItem[] | undefined;

  constructor(private router: Router, private route: ActivatedRoute) {} // Inject Router and ActivatedRoute

  ngOnInit() {
    this.items = [
      {
        label: 'Visuals & media',
        items: this.mapRoutes(visualsMediaRoutes),
      },
      {
        label: 'Actions',
        items: this.mapRoutes(actionRoutes),
      },
      {
        label: 'Form Elements',
        items: this.mapRoutes(formRoutes),
      },
      {
        label: 'Navigation',
        items: this.mapRoutes(navigationRoutes),
      },
      {
        label: 'List & Tables',
        items: this.mapRoutes(listTablesRoutes),
      },
      {
        label: 'Content Blocks',
        items: this.mapRoutes(contentBlocksRoutes),
      },
      {
        label: 'Overlays',
        items: this.mapRoutes(overlaysRoutes),
      },
      {
        label: 'Indicators',
        items: this.mapRoutes(indicatorsRoutes),
      },
    ];
  }

  private mapRoutes(routes: Routes) {
    return routes.map((x) => ({
      label: <string>x.title,
      routerLink: x.path,
      statusClass: x.data?.['statusClass'] ?? '',
    }));
  }
}

