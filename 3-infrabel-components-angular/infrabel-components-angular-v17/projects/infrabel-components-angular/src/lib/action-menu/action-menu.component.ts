import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  Renderer2,
  TemplateRef,
  contentChildren,
  effect,
  input,
  output,
  viewChild,
} from '@angular/core';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { Nullable } from 'primeng/ts-helpers';
import { InfTemplateDirective } from '../inf-template/inf-template.directive';
import { LabelTextDirective } from '../label-text/label-text.directive';
import { LinkComponent } from '../link/link.component';
import { OverlayDirective } from '../overlay/overlay.directive';
import { DOCUMENT, NgClass, NgTemplateOutlet } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { NavComponent } from '../nav/nav.component';
import { HideMenuEvent, ToggleItemEvent } from '../menu-resources/models';
import { BaseMenuOverlayComponent } from '../menu-resources/base-menu-overlay.component';
import { MenuState } from '../menu-resources/menu-state';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';

@Component({
  selector: 'inf-action-menu',
  standalone: true,
  imports: [
    ButtonModule,
    InfTemplateDirective,
    LabelTextDirective,
    LinkComponent,
    NavComponent,
    NgClass,
    NgTemplateOutlet,
    OverlayPanelModule,
    OverlayDirective,
    TranslateModule,
  ],
  providers: [MenuState, OverlayMenuState],
  templateUrl: './action-menu.component.html',
  styleUrl: './action-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActionMenuComponent
  extends BaseMenuOverlayComponent
  implements OnDestroy
{
  infTemplates = contentChildren(InfTemplateDirective);
  onShow = output<MouseEvent>();
  onHide = output<MouseEvent>();
  overlay = viewChild(OverlayPanel);
  popup = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  btnLabel = input('');
  itemSwitchTemplate: Nullable<TemplateRef<any>>;
  private window: Window;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
    protected override el: ElementRef,
  ) {
    super(el);
    this.window = document.defaultView;

    this.menuState.subscribeToOverlay(this.overlay());
    effect(() => {
      this.infTemplates()?.forEach((item) => {
        switch (item.getType()) {
          case 'itemSwitch':
            this.itemSwitchTemplate = item.template;
            break;
          default:
            break;
        }
      });
    });
  }

  toggleOverlay(e: MouseEvent, trigger?: any) {
    this.trigger = trigger || e.currentTarget || e.target;
    this.menuState.toggleOverlay(e, this.trigger, this.overlay());
    if (this.overlay()?.overlayVisible) this.onShow.emit(e);
    else this.onHide.emit(e);
  }

  override hideItem(e: HideMenuEvent) {
    super.hideItem(e);
    if (e.item?.items) return;
    this.overlay()?.hide();
    this.onHide.emit(e.event);
  }

  override toggleMenuItem(e?: ToggleItemEvent) {
    const { subMenu } = e;
    super.toggleMenuItem(e);
    if (subMenu) {
      this.renderer.removeAttribute(subMenu, 'class');
      this.renderer.addClass(subMenu, 'action-menu__submenu-wrapper');
      setTimeout(() => {
        const { top, left, right, bottom } = subMenu.getBoundingClientRect();

        if (right > this.window.outerWidth) {
          if (left < 0)
            this.renderer.addClass(
              subMenu,
              'action-menu__submenu-wrapper--center-horizontal',
            );
          else
            this.renderer.addClass(
              subMenu,
              'action-menu__submenu-wrapper--left',
            );
        }
        if (bottom > this.window.outerWidth) {
          if (top < 0)
            this.renderer.addClass(
              subMenu,
              'action-menu__submenu-wrapper--center-vertical',
            );
          else
            this.renderer.addClass(
              subMenu,
              'action-menu__submenu-wrapper--top',
            );
        }
      });
    }
  }
}
