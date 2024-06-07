import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  input,
  output,
  viewChild,
} from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { OverlayDirective } from '../overlay/overlay.directive';
import { NavComponent } from '../nav/nav.component';
import { HideMenuEvent } from '../menu-resources/models';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { BaseMenuOverlayComponent } from '../menu-resources/base-menu-overlay.component';
import { MenuState } from '../menu-resources/menu-state';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';

@Component({
  selector: 'inf-catalog',
  standalone: true,
  imports: [ButtonModule, OverlayPanelModule, NavComponent, OverlayDirective],
  providers: [MenuState, OverlayMenuState],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent
  extends BaseMenuOverlayComponent
  implements OnDestroy
{
  // btlLa
  btnLabel = input.required();
  btnSmallLabel = input<string>();
  appendTo = input<any>();
  onShow = output<MouseEvent>();
  onHide = output<MouseEvent>();
  overlay = viewChild(OverlayPanel);

  constructor(protected override el: ElementRef) {
    super(el);
    this.menuState.subscribeToOverlay(this.overlay());
  }

  toggleOverlay(e: MouseEvent, trigger?: any) {
    this.trigger = trigger || e.currentTarget || e.target;
    this.menuState.toggleOverlay(e, trigger, this.overlay());
    if (this.overlay()?.overlayVisible) this.onShow.emit(e);
    else this.onHide.emit(e);
  }

  override hideItem(e: HideMenuEvent) {
    super.hideItem(e);
    if (e.item?.items) return;
    this.overlay()?.hide();
    this.onHide.emit(e.event);
  }
}
