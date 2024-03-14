import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, Renderer2 } from '@angular/core';
import { Routes } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MenuItem, SharedModule } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { AppnameLogoComponent } from '../../../../infrabel-components-angular/src/public-api';
import {
  visualsMediaRoutes,
  actionRoutes,
  formRoutes,
  navigationRoutes,
  listTablesRoutes,
  contentBlocksRoutes,
  overlaysRoutes,
  indicatorsRoutes,
  exampleRoutes,
} from '../app.routes';
import { InfUtils } from '../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-menu',
  standalone: true,
  imports: [
    CommonModule,
    MenuModule,
    SharedModule,
    ButtonModule,
    AppnameLogoComponent,
    TranslateModule,
  ],
  templateUrl: './demo-menu.component.html',
  styleUrls: ['./demo-menu.component.scss'],
})
export class DemoMenuComponent implements OnInit {
  items: MenuItem[] | undefined;
  private destroy$ = InfUtils.destroy();

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private translate: TranslateService,
  ) {
    // Primeng bug: no possibility to translate submenu headers
    this.translate.onLangChange.pipe(this.destroy$()).subscribe(() => {
      this.ngOnInit();
    });
  }

  ngOnInit() {
    this.items = [
      {
        label: '📷 ' + this.translate.instant('app.visuals'),
        items: this.mapRoutes(visualsMediaRoutes),
      },
      {
        label: '🔔 ' + this.translate.instant('app.actions'),
        items: this.mapRoutes(actionRoutes),
      },
      {
        label: '✍ ' + this.translate.instant('app.formElements'),
        items: this.mapRoutes(formRoutes),
      },
      {
        label: '🧭 ' + this.translate.instant('app.navigation'),
        items: this.mapRoutes(navigationRoutes),
      },
      {
        label: '📂 ' + 'List & Tables',
        items: this.mapRoutes(listTablesRoutes),
      },
      {
        label: '📰 ' + 'Content Blocks',
        items: this.mapRoutes(contentBlocksRoutes),
      },
      {
        label: '🚡 ' + 'Overlays',
        items: this.mapRoutes(overlaysRoutes),
      },
      {
        label: '📌 ' + 'Indicators',
        items: this.mapRoutes(indicatorsRoutes),
      },
      {
        label: '🎬 ' + 'Examples',
        items: this.mapRoutes(exampleRoutes),
      },
    ];
  }

  toggleMenu() {
    if (!this.el.nativeElement.classList.value.includes('--full-height'))
      this.renderer.addClass(this.el.nativeElement, '--full-height');
    else this.renderer.removeClass(this.el.nativeElement, '--full-height');
  }

  private mapRoutes(routes: Routes) {
    return routes.map((x) => ({
      label: <string>x.title,
      routerLink: x.path,
      statusClass: x.data?.['statusClass'] ?? '',
    }));
  }
}

