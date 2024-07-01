import { Button } from 'primeng/button';

import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { NgClass, NgTemplateOutlet } from '@angular/common';

import { BaseMenuComponent } from './base-menu.component';
import { OverlayMenuState } from './overlay-menu-state';
import { KeydownEvent } from './models';
import { LinkComponent } from '../link/link.component';
import { InfUtils } from '../inf-utils';
import { MenuState } from './menu-state';
import { Subscription, filter } from 'rxjs';
import { OverlayPanel } from 'primeng/overlaypanel';

@Component({
  standalone: true,
  imports: [Button, LinkComponent, NgClass, NgTemplateOutlet, TranslateModule],
  template: '',
  styles: '',
  providers: [MenuState, OverlayMenuState],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BaseMenuOverlayComponent
  extends BaseMenuComponent
  implements OnDestroy
{
  trigger: any;
  overlay = viewChild(OverlayPanel);
  override readonly menuState = inject(OverlayMenuState);
  protected destroy$ = InfUtils.destroy();
  private overlaySubscription: Subscription;

  constructor(protected el: ElementRef) {
    super();

    this.menuState.toggle$
      .pipe(
        filter((x) => !!x),
        this.destroy$(),
      )
      .subscribe((event: any) => {
        this.toggleMenuItem({
          event,
          item: event.type === 'resize' && this.activeItem(),
        });
      });
    effect(() => {
      if (this.overlay() && !this.overlaySubscription) {
        this.overlaySubscription = this.menuState.subscribeToOverlay(
          this.overlay(),
        );
      }
    });

    effect(() => {
      const activeItem = this.activeItem();

      if (InfUtils.isNotEmpty(activeItem)) {
        this.menuState.bindOutsideClickListener(el);
        this.menuState.bindResizeListener();
      } else {
        this.menuState.unbindOutsideClickListener();
        this.menuState.unbindResizeListener();
      }
    });
  }

  override keydown(e: KeydownEvent) {
    super.keydown(e);
    if (e.event.key === 'Escape') {
      this.trigger?.focus();
    }
  }

  ngOnDestroy() {
    if(this.overlaySubscription) this.overlaySubscription.unsubscribe();
    this.menuState.unbindOutsideClickListener();
    this.menuState.unbindResizeListener();
  }
}
