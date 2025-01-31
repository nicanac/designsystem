import { DOCUMENT, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  Inject,
  Renderer2,
  viewChild,
} from '@angular/core';
import { Routes } from '@angular/router';
import { MenuItem, SharedModule } from 'primeng/api';
import { Button } from 'primeng/button';
import { Menu, MenuModule } from 'primeng/menu';
import {
  visualsMediaRoutes,
  actionRoutes,
  formRoutes,
  navigationRoutes,
  listTablesRoutes,
  contentBlocksRoutes,
  overlaysRoutes,
  indicatorsRoutes,
  layoutsRoutes,
} from '../app.routes';
import {
  FilterNavPipe,
  InfUtils,
  SearchNavComponent,
} from '../../../../infrabel-components-angular/src/public-api';
import { fromEvent } from 'rxjs';
import { TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'demo-menu',
  standalone: true,
  imports: [
    FilterNavPipe,
    NgClass,
    NgTemplateOutlet,
    MenuModule,
    SearchNavComponent,
    SharedModule,
    Button,
  ],
  templateUrl: './demo-menu.component.html',
  styleUrls: ['./demo-menu.component.scss'],
})
export class DemoMenuComponent implements AfterViewInit {
  items: MenuItem[] | undefined;
  isInputSearch = false;
  searchTerm = '';
  scroller: Element;
  menu = viewChild<Menu>('menu');
  private destroy$ = InfUtils.destroy();
  private menuOffsetTop: number | undefined;
  private storeOffsetTop = true;
  private translocoService = inject(TranslocoService);

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private doc: Document,
  ) {
    // Primeng bug: no possibility to translate submenu headers;
    this.translocoService
      .selectTranslation()
      .pipe(this.destroy$())
      .subscribe(() => {
        this.updateNavItems();
      });
    fromEvent(this.doc.defaultView, 'popstate')
      .pipe(this.destroy$())
      .subscribe(() => {
        this.scroll();
      });
  }

  updateNavItems() {
    this.items = [
      {
        label: '📂 ' + 'Documentation',
        items: [{
          label: <string>'Documentation',
          url: './documentation',
          statusClass: 2,
        }],
      },
      {
        label: '📷 ' + this.translocoService.translate('app.visuals'),
        items: this.mapRoutes(visualsMediaRoutes),
      },
      {
        label: '🔔 ' + this.translocoService.translate('app.actions'),
        items: this.mapRoutes(actionRoutes),
      },
      {
        label: '✍ ' + this.translocoService.translate('app.formElements'),
        items: this.mapRoutes(formRoutes),
      },
      {
        label: '🧭 ' + this.translocoService.translate('app.navigation'),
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
        label: '🖥️ ' + 'Layouts',
        items: this.mapRoutes(layoutsRoutes),
      },
    ];
  }

  ngAfterViewInit(): void {
    this.scroller = this.el.nativeElement.querySelector('.menu-scroller');
    this.scroller.addEventListener('scroll', () => {
      if (this.storeOffsetTop) {
        this.menuOffsetTop = this.scroller.scrollTop;
      }
    });
    this.scroll();
    this.renderer.removeAttribute(
      this.menu().listViewChild.nativeElement,
      'tabindex',
    );
  }

  toggleMenu() {
    if (!this.el.nativeElement.classList.value.includes('--collapsed')) {
      this.renderer.addClass(this.el.nativeElement, '--collapsed');
      this.storeOffsetTop = false;
    } else {
      this.renderer.removeClass(this.el.nativeElement, '--collapsed');
      this.scroller.scrollTo({
        top: this.menuOffsetTop,
      });
      this.storeOffsetTop = true;
    }
  }
  private scroll() {
    this.menuOffsetTop =
      this.doc
        .getElementById(
          'menu-' + this.doc.defaultView.location.pathname.split('/').at(-1),
        )
        ?.closest('li')?.offsetTop - 86;
    if (this.menuOffsetTop)
      this.scroller.scrollTo({
        top: this.menuOffsetTop,
      });
  }
  private mapRoutes(routes: Routes) {
    return routes.map((x) => ({
      label: <string>x.title,
      routerLink: x.path,
      statusClass: x.data?.['statusClass'] ?? '',
    }));
  }
}

