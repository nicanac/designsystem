import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  Injector,
  Input,
  ViewChild,
  booleanAttribute,
  effect,
  inject,
} from '@angular/core';
import { DomHandler } from 'primeng/dom';
import { InputSwitchModule } from 'primeng/inputswitch';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { TieredMenu, TieredMenuModule } from 'primeng/tieredmenu';
import { InfUtils } from '../inf-utils';
import { LabelTextDirective } from '../label-text/label-text.directive';
import { PositionDirective, overlayCls } from '../position/position.directive';

import { toObservable } from '@angular/core/rxjs-interop';
import { pipe } from 'rxjs';

@Component({
  selector: 'inf-action-menu',
  standalone: true,
  imports: [
    CommonModule,
    InputSwitchModule,
    LabelTextDirective,
    OverlayPanelModule,
    PositionDirective,
    TieredMenuModule,
  ],
  templateUrl: './action-menu.component.html',
  styleUrl: './action-menu.component.scss',
})
export class ActionMenuComponent extends TieredMenu implements AfterViewInit {
  @Input({ transform: booleanAttribute }) showCloseIcon = false;
  @ViewChild('tieredMenu')
  tieredMenu: TieredMenu;
  @ViewChild('overlay')
  overlay: OverlayPanel;

  private destroy$ = InfUtils.destroy();
  private injector = inject(Injector);

  // constructor(
  //   @Inject(DOCUMENT) private override document: Document,
  //   @Inject(PLATFORM_ID) private override platformId: any,
  //   public override renderer: Renderer2,
  //   public override el: ElementRef,
  //   public override cd: ChangeDetectorRef,
  //   public override config: PrimeNGConfig,
  //   public override overlayService: OverlayService,
  // ) {
  //   super(document, platformId, el, renderer, cd, config, overlayService);
  // }

  ngAfterViewInit() {
    effect(
      () => {
        const path = this.tieredMenu.activeItemPath()[0];
        if (
          !!path &&
          this.tieredMenu.rootmenu.isItemVisible(path) &&
          this.tieredMenu.rootmenu.isItemGroup(path)
        ) {
          setTimeout(() => {
            const sublist =
              this.tieredMenu.containerViewChild.nativeElement.querySelector(
                '.p-menuitem-active .p-submenu-list',
              );
            this.renderer.removeClass(sublist, overlayCls.LEFT);
            this.renderer.removeClass(sublist, overlayCls.RIGHT);
            this.renderer.removeClass(sublist, overlayCls.TOP);
            this.renderer.removeClass(sublist, overlayCls.BOTTOM);

            const sublistRect = sublist.getBoundingClientRect();
            const viewport = DomHandler.getViewport();
            let cls =
              viewport.width < sublistRect.left + sublistRect.width
                ? overlayCls.LEFT
                : overlayCls.RIGHT;
            this.renderer.addClass(sublist, cls);
            cls =
              viewport.height < sublistRect.top + sublistRect.height
                ? overlayCls.TOP
                : overlayCls.BOTTOM;
            this.renderer.addClass(sublist, cls);
          });
        }
      },
      {
        injector: this.injector,
      },
    );
  }

  override show(event: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    this.overlay?.show(event, target);
  }
  override hide() {
    this.overlay?.hide();
  }
  override toggle(event: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    this.overlay?.toggle(event, target);
  }
}
