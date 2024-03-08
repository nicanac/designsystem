import { Router, ActivatedRoute } from '@angular/router'; // Import Router and ActivatedRoute
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MenuItem, SharedModule } from 'primeng/api';
import { MenuModule } from 'primeng/menu';
import { visualsMediaRoutes, actionRoutes, formRoutes, Status, indicatorRoutes } from '../app.routes';
import { Routes } from '@angular/router';
import { AppnameLogoComponent } from '../../../../infrabel-components-angular/src/lib/appname-logo/appname-logo.component';

@Component({
  selector: 'demo-menu',
  standalone: true,
  imports: [CommonModule, MenuModule, SharedModule, AppnameLogoComponent],
  templateUrl: './demo-menu.component.html',
  styleUrls: ['./demo-menu.component.scss'],
})
export class DemoMenuComponent implements OnInit {
  items: MenuItem[] | undefined;

  status = Status;

  constructor(private router: Router, private route: ActivatedRoute) {} // Inject Router and ActivatedRoute

  ngOnInit() {
    this.items = [
      {
        label: 'Visuals & media',
        items: this.mapRoutes(visualsMediaRoutes),
      },
      {
        label: 'Actions',
        items: this.mapRoutes(actionRoutes)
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

    console.log("items ", this.items);
  }

  private mapRoutes(routes: Routes) {
    return routes.map((x) => ({
      label: <string>x.title,
      routerLink: x.path,
      status: x.data?.['status'] ?? -1
    }));
  }
}

