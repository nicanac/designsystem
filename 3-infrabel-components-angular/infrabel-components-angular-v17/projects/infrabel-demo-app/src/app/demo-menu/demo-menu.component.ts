import { DOCUMENT, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  OnInit,
  Renderer2,
  viewChild,
} from '@angular/core';
import { Routes } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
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
    TranslateModule,
  ],
  templateUrl: './demo-menu.component.html',
  styleUrls: ['./demo-menu.component.scss'],
})
export class DemoMenuComponent implements OnInit, AfterViewInit {
  items: MenuItem[] | undefined;
  isInputSearch = false;
  searchTerm = '';
  scroller: Element;
  menu = viewChild<Menu>('menu');
  private destroy$ = InfUtils.destroy();
  private menuOffsetTop: number | undefined;
  private storeOffsetTop = true;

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
    fromEvent(this.doc.defaultView, 'popstate')
      .pipe(this.destroy$())
      .subscribe((e: PopStateEvent) => {
        this.scroll();
      });
  }

  ngOnInit() {
    this.scroller = this.el.nativeElement.querySelector('.menu-scroller');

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
        label: '🖥️ ' + 'Layouts',
        items: this.mapRoutes(layoutsRoutes),
      },
    ];
  }

  ngAfterViewInit(): void {
    this.scroller.addEventListener('scroll', (event: any) => {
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

