import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  input,
  output,
  viewChild,
} from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { OverlayDirective } from '../overlay/overlay.directive';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { NavComponent } from '../nav/nav.component';
import { BaseMenuOverlayComponent } from '../menu-resources/base-menu-overlay.component';
import { HideMenuEvent } from '../menu-resources/models';
import { MenuState } from '../menu-resources/menu-state';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';
export interface User {
  [key: string]: string;
  fullname: string;
  picture?: string;
}
@Component({
  selector: 'inf-user-menu',
  standalone: true,
  imports: [
    AvatarModule,
    ButtonModule,
    NgTemplateOutlet,
    OverlayPanelModule,
    NavComponent,
    OverlayDirective,
  ],
  templateUrl: './user-menu.component.html',
  styleUrl: './user-menu.component.scss',
  providers: [MenuState, OverlayMenuState],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserMenuComponent
  extends BaseMenuOverlayComponent
  implements OnDestroy
{
  onShow = output<MouseEvent>();
  onHide = output<MouseEvent>();
  showIcon = input(false);
  alignMenu = input<'center' | 'left' | 'right'>('center');
  appendTo = input<any>();
  user = input<User>();
  overlay = viewChild(OverlayPanel);
  initials = computed(
    () =>
      this.user()
        ?.fullname?.split(' ')
        .slice(0, 2)
        .map((name) => name[0].toUpperCase())
        .join(''),
  );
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
