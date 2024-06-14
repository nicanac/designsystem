import { Injectable } from '@angular/core';
import { MenuState } from './menu-state';
import { OverlayPanel } from 'primeng/overlaypanel';
import { InfUtils } from '../inf-utils';

@Injectable()
export class OverlayMenuState extends MenuState {
  private destroy$ = InfUtils.destroy();

  subscribeToOverlay(overlay: OverlayPanel) {
    return overlay?.onShow.pipe(this.destroy$()).subscribe(() => {
      (
        overlay.container.querySelector(
          'button, a, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])',
        ) as any
      )?.focus();
    });
  }

  toggleOverlay(e: MouseEvent, trigger?: any, overlay?: OverlayPanel) {
    if (trigger.tagName === 'P-BUTTON')
      trigger = trigger.querySelector('button');
    if (overlay) overlay.toggle(e, trigger);
  }
}
