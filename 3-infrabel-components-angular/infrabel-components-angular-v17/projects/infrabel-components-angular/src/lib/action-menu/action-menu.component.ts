import { DOCUMENT, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  Renderer2,
  TemplateRef,
  computed,
  contentChildren,
  input,
  output,
} from '@angular/core';
import { Button } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { Nullable } from 'primeng/ts-helpers';
import { InfTemplateDirective } from '../inf-template/inf-template.directive';
import { LabelTextDirective } from '../label-text/label-text.directive';
import { LinkComponent } from '../link/link.component';
import { BaseMenuOverlayComponent } from '../menu-resources/base-menu-overlay.component';
import { MenuState } from '../menu-resources/menu-state';
import { HideMenuEvent, ToggleItemEvent } from '../menu-resources/models';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';
import { NavComponent } from '../nav/nav.component';
import { OverlayDirective } from '../overlay/overlay.directive';

@Component({
  selector: 'inf-action-menu',
  standalone: true,
  imports: [
    Button,
    InfTemplateDirective,
    LabelTextDirective,
    LinkComponent,
    NavComponent,
    NgClass,
    NgTemplateOutlet,
    OverlayPanelModule,
    OverlayDirective,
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
  /**
   * Used to determine if an input in the menu is an input switch
   * <example-url>https://tst-example.infrabel.be/designsystemng/action-menu</example-url>
   * @example
   * <inf-action-menu ... >
   *     <ng-template infTemplate="itemSwitch">
   *         <div class="action-menu__switch">
   *             <p-inputSwitch ... />
   *         </div>
   *     </ng-template>
   * </inf-action-menu>
   * @type {Signal<ReadonlyArray<InfTemplateDirective>>}
   */
  infTemplates = contentChildren(InfTemplateDirective);

  /**
   * Triggered when the menu is opened.
   * @example
   * <inf-action-menu
   *   ...
   *   popup
   *   (onShow)="onShow()"
   * >
   *     ...
   * <inf-action-menu />
   * @type {output<MouseEvent>}
   */
  onShow = output<MouseEvent>();
  /**
   * Triggered when the menu is hidden.
   * @example
   * <inf-action-menu
   *   ...
   *   popup
   *   (onHide)="onHide()"
   * >
   *     ...
   * <inf-action-menu />
   * @type {output<MouseEvent>}
   */
  onHide = output<MouseEvent>();

  /**
   * If true, the menu will be a popup floating menu which can be opened and closed.
   * To toggle the open/close state of the menu, use toggleOverlay($event) method.
   * Default mode is false
   * @example
   * <inf-action-menu
   *   ...
   *   popup
   * >
   *     ...
   * <inf-action-menu />
   * @type {output<MouseEvent>}
   */
  popup = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * @deprecated Never used ! Should be deleted !
   */
  btnLabel = input('');
  itemSwitchTemplate = computed<Nullable<TemplateRef<any>>>(() => {
    const infTemplates = this.infTemplates();
    let switchTemplate;
    if (!infTemplates) return null;
    infTemplates.forEach((item) => {
      switch (item.getType()) {
        case 'itemSwitch':
          switchTemplate = item.template;
          return;
        default:
          return;
      }
    });
    return switchTemplate;
  });
  private window: Window;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
    protected override el: ElementRef,
  ) {
    super(el);
    this.window = document.defaultView;
  }

  /**
   * Method used to toggle the menu open/close state.
   * The method will trigger onShow/onHide after changing the menu state.
   * @example
   * <p-button
   *   (click)="menu.toggleOverlay($event)"
   * />
   * <inf-action-menu
   *   ...
   *   #menu
   *   popup
   * >
   *     ...
   * <inf-action-menu />
   */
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
