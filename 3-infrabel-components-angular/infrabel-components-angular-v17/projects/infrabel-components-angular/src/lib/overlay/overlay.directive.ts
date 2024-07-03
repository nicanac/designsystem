import { DOCUMENT } from '@angular/common';
import {
  Directive,
  EventEmitter,
  Inject,
  Renderer2,
  RendererStyleFlags2,
  computed,
  effect,
  input,
} from '@angular/core';
import { Dropdown } from 'primeng/dropdown';
import { MultiSelect } from 'primeng/multiselect';
import { filter, fromEvent, take, takeUntil, tap } from 'rxjs';
import { InfUtils } from '../inf-utils';
import { Calendar } from 'primeng/calendar';
import { Menu } from 'primeng/menu';
import { OverlayPanel } from 'primeng/overlaypanel';
import { TieredMenu } from 'primeng/tieredmenu';
export enum overlayCls {
  TOP = 'p-overlay--is-top',
  RIGHT = 'p-overlay--is-right',
  BOTTOM = 'p-overlay--is-bottom',
  LEFT = 'p-overlay--is-left',
}
/**
 * Directive for handling overlays in the application.
 * This directive is responsible for positioning and aligning overlays based on the host element.
 * It supports various types of overlays such as menus, dropdowns, calendars, etc.
 */
@Directive({
  selector: '[infOverlay]',
  standalone: true,
})
export class OverlayDirective {
  /**
   * The required infOverlay input for the directive contains the host.
   */
  host = input.required<any>({ alias: 'infOverlay' });
  /**
   * The infOverlayTrigger input contains the element (such as a button) that triggers the opening of the overlay.
   * @remarks
   * Should not be added when the host is a dropdown or a calendar.
   */
  infOverlayTrigger = input<any>();
  /**
   * The optional infOverlayAlign input Forces the horizontal alignment of the overlay and is very rarely used.
   * @remarks
   * The infOverlayAlign can be set to one of the following values:
   * - `'left'` - Aligns the overlay to the left.
   * - `'center'` - Aligns the overlay to the center.
   * - `'right'` - Aligns the overlay to the right.
   */
  infOverlayAlign = input<'left' | 'center' | 'right'>('center');

  private triggerEl = computed<HTMLElement>(
    () =>
      this.infOverlayTrigger()?.el?.nativeElement || this.infOverlayTrigger(),
  );
  private destroy$ = InfUtils.destroy();
  private el: HTMLElement;
  private overlay: Element;
  private onShowEvent: EventEmitter<any>;
  private onHideEvent: EventEmitter<any>;
  constructor(
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
  ) {
    effect(() => {
      const host = this.host();
      // ensure it's triggered only once - no other choice than using effect()
      if (!host || this.onShowEvent) return;
      this.el = host.el.nativeElement;
      this.onShowEvent =
        host instanceof MultiSelect ? host.onPanelShow : host.onShow;
      this.onHideEvent =
        host instanceof MultiSelect ? host.onPanelHide : host.onHide;

      switch (host) {
        case host instanceof TieredMenu:
          this.handleTieredMenu();
          break;
        case host instanceof OverlayPanel:
          this.handleOverlayPanel();
          break;
        case host instanceof Menu:
          setTimeout(() => {
            this.checkTrigger();
            this.handleMenu();
          });
          break;
        case host instanceof Calendar:
          this.handleCalendar();
          break;
        default:
          this.handleDefaultOverlay();
      }
    });
  }

  private checkTrigger() {
    if (!this.triggerEl())
      console.error(
        'please add the parameter [infOverlayTrigger] in order to position the menu relative to its trigger',
      );
  }

  private handleDefaultOverlay() {
    this.subscribeToShowEvent(() => {
      setTimeout(() => {
        this.overlay =
          this.el.querySelector('.p-overlay') ||
          this.document.body.querySelector('.p-overlay');

        this.getPositionAndAddClass();
        this.handleFocus();
      });
    });
  }

  private handleFocus() {
    if (this.host() instanceof Dropdown || this.host() instanceof MultiSelect) {
      const overlay = this.host().overlayViewChild?.el?.nativeElement;
      const filterInput = overlay?.querySelector('.p-dropdown-filter');
      this.addFocusedClass(overlay?.querySelector('.p-focus'), filterInput);
      if (filterInput)
        fromEvent(filterInput, 'mousedown')
          .pipe(takeUntil(this.onHideEvent))
          .subscribe(() =>
            this.addFocusedClass(
              overlay?.querySelector('.p-focus'),
              filterInput,
            ),
          );
    }
  }

  private addFocusedClass(focusedEl: HTMLElement, filterInput: HTMLElement) {
    this.renderer.addClass(focusedEl, 'is-focused');
    if (filterInput) this.renderer.addClass(filterInput, 'is-focused');

    fromEvent(document, 'keydown')
      .pipe(
        filter(
          (e: KeyboardEvent) => e.key === 'ArrowUp' || e.key === 'ArrowDown',
        ),
        takeUntil(this.onHideEvent),
        take(1),
      )
      .subscribe(() => this.removeFocusedClass(focusedEl, filterInput));
  }

  private removeFocusedClass(focusedEl: HTMLElement, filterInput: HTMLElement) {
    this.renderer.removeClass(focusedEl, 'is-focused');
    if (filterInput) this.renderer.removeClass(filterInput, 'is-focused');
  }

  private handleMenu() {
    this.subscribeToShowEvent(() => {
      this.overlay =
        this.el.querySelector('.p-menu-overlay') ||
        this.document.body.querySelector('.p-menu-overlay');
      this.getPositionAndAddClass();
    });
  }
  private handleOverlayPanel() {
    this.subscribeToShowEvent(() => {
      setTimeout(() => {
        this.checkTrigger();
        this.overlay = this.host().container;

        this.getPositionAndAddClass();
        this.centerOverlay();
      });
    });
  }

  private handleTieredMenu() {
    this.subscribeToShowEvent(() => {
      setTimeout(() => {
        this.overlay = this.host().container;
        this.getPositionAndAddClass();
        this.centerOverlay();
      });
    });
  }

  private handleCalendar() {
    this.subscribeToShowEvent(() => {
      setTimeout(() => {
        this.checkTrigger();
        this.overlay =
          this.el.querySelector('.p-datepicker') ||
          this.document.body.querySelector('.p-datepicker');
        this.getPositionAndAddClass();
      });
    });
  }

  private subscribeToShowEvent(callBackFn: () => void) {
    this.onShowEvent.pipe(this.destroy$(), tap(callBackFn)).subscribe();
  }

  private getPositionAndAddClass() {
    if (this.triggerEl()) this.getPositionRelativeToTrigger();
    else this.getPositionDefault();

    if (this.overlay)
      this.renderer.addClass(
        this.overlay,
        `p-overlay--force-align-${this.infOverlayAlign()}`,
      );
  }

  private getPositionRelativeToTrigger() {
    this.onHideEvent
      .pipe(take(1))
      .subscribe(() =>
        this.renderer.removeClass(this.triggerEl(), '--expanded'),
      );

    this.renderer.addClass(this.triggerEl(), '--expanded');
    const refData = this.triggerEl().getBoundingClientRect();
    const overlayData = this.overlay?.getBoundingClientRect();
    if (!overlayData) return;
    this.renderer.addClass(
      this.overlay,
      this.getVerticalClass(overlayData.top < refData.bottom),
    );
    this.renderer.addClass(
      this.overlay,
      this.getHorizontalClass(overlayData.left < refData.left),
    );
  }

  private getPositionDefault() {
    this.renderer.addClass(
      this.overlay,
      this.getVerticalClass(
        parseInt((<HTMLElement>this.overlay).style.top.replace('px', '')) < 0,
      ),
    );
    this.renderer.addClass(
      this.overlay,
      this.getHorizontalClass(
        parseInt((<HTMLElement>this.overlay).style.left.replace('px', '')) < 0,
      ),
    );
  }

  private getVerticalClass(isAbove = false) {
    return isAbove ? overlayCls.TOP : overlayCls.BOTTOM;
  }

  private getHorizontalClass(isLeft = false) {
    return isLeft ? overlayCls.LEFT : overlayCls.RIGHT;
  }

  private centerOverlay() {
    this.renderer.setStyle(
      this.overlay,
      '--trigger-size',
      `${this.triggerEl().getBoundingClientRect().width}px`,
      RendererStyleFlags2.DashCase,
    );

    this.renderer.setStyle(
      this.overlay,
      '--trigger-position-left',
      `${this.triggerEl().getBoundingClientRect().left}px`,
      RendererStyleFlags2.DashCase,
    );
  }
}
