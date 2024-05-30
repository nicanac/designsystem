import { DOCUMENT, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  OnInit,
  Renderer2,
} from '@angular/core';
import { Routes } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MenuItem, SharedModule } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import {
  visualsMediaRoutes,
  actionRoutes,
  formRoutes,
  navigationRoutes,
  listTablesRoutes,
  contentBlocksRoutes,
  overlaysRoutes,
  indicatorsRoutes,
  directivesRoutes,
  layoutsRoutes,
} from '../app.routes';
import { InfUtils } from '../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-menu',
  standalone: true,
  imports: [
    NgClass,
    NgTemplateOutlet,
    MenuModule,
    SharedModule,
    ButtonModule,
    TranslateModule,
  ],
  templateUrl: './demo-menu.component.html',
  styleUrls: ['./demo-menu.component.scss'],
})
export class DemoMenuComponent implements OnInit, AfterViewInit {
  items: MenuItem[] | undefined;
  private destroy$ = InfUtils.destroy();

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private translate: TranslateService,
    @Inject(DOCUMENT) private doc: Document,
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
        label: '📌 ' + 'Directives',
        items: this.mapRoutes(directivesRoutes),
      },
      {
        label: '🖥️ ' + 'Layouts',
        items: this.mapRoutes(layoutsRoutes),
      },
    ];
  }

  ngAfterViewInit(): void {
    this.el.nativeElement.scrollTo({
      top: this.doc
        .getElementById(
          'menu-' + this.doc.defaultView.location.pathname.replace('/', ''),
        )
        .closest('li').offsetTop,
      behavior: 'smooth',
    });
  }

  toggleMenu() {
    if (!this.el.nativeElement.classList.value.includes('--is-hidden'))
      this.renderer.addClass(this.el.nativeElement, '--is-hidden');
    else this.renderer.removeClass(this.el.nativeElement, '--is-hidden');
  }

  private mapRoutes(routes: Routes) {
    return routes.map((x) => ({
      label: <string>x.title,
      routerLink: x.path,
      statusClass: x.data?.['statusClass'] ?? '',
    }));
  }
}

