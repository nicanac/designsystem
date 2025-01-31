import { Injectable } from '@angular/core';
import { MenuState } from './menu-state';
import { OverlayPanel } from 'primeng/overlaypanel';
import { InfUtils } from '../inf-utils';
/**
 * Represents the state of an overlay menu.
 */
@Injectable()
export class OverlayMenuState extends MenuState {
  private destroy$ = InfUtils.destroy();

  /**
   * Subscribes to the overlay's onShow event and focuses the first focusable element when the overlay is shown.
   * @param overlay - The overlay panel to subscribe to.
   * @returns A subscription to the onShow event.
   */
  subscribeToOverlay(overlay: OverlayPanel) {
    return overlay?.onShow.pipe(this.destroy$()).subscribe(() => {
      (
        overlay.container.querySelector(
          'button, a, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])',
        ) as any
      )?.focus();
    });
  }

  /**
   * Toggles the overlay panel.
   * @param e - The mouse event that triggered the toggle.
   * @param trigger - The trigger element.
   * @param overlay - The overlay panel to toggle.
   */
  toggleOverlay(e: MouseEvent, trigger?: any, overlay?: OverlayPanel): void {
    if (trigger.tagName === 'P-BUTTON')
      trigger = trigger.querySelector('button');
    if (overlay) overlay.toggle(e, trigger);
  }
}
