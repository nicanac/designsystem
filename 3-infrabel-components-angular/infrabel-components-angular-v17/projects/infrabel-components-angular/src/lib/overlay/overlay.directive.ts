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
@Directive({
  selector: '[infOverlay]',
  standalone: true,
})
export class OverlayDirective {
  host = input.required<any>({ alias: 'infOverlay' });
  infOverlayTrigger = input<any>();
  infOverlayAlign = input<'left' | 'center' | 'right'>('center');

  private el = computed<HTMLElement>(() => this.host().el.nativeElement);
  private triggerEl = computed<HTMLElement>(
    () =>
      this.infOverlayTrigger()?.el?.nativeElement || this.infOverlayTrigger(),
  );
  private destroy$ = InfUtils.destroy();
  private onShowEvent: EventEmitter<any>;
  private onHideEvent: EventEmitter<any>;
  private overlay: Element;
  constructor(
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
  ) {
    effect(() => {
      if (!!this.host() && !this.onShowEvent) {
        this.onShowEvent = this.host().onShow;
        this.onHideEvent = this.host().onHide;

        if (this.host() instanceof MultiSelect) {
          this.onShowEvent = this.host().onPanelShow;
          this.onHideEvent = this.host().onPanelHide;
        }

        if (this.host() instanceof TieredMenu) {
          this.handleTieredMenu();
          return;
        }

        if (this.host() instanceof OverlayPanel) {
          this.handleOverlayPanel();
          return;
        }
        if (this.host() instanceof Menu) {
          setTimeout(() => {
            this.checkTrigger();
            this.handleMenu();
          });
          return;
        }

        if (this.host() instanceof Calendar) {
          this.handleCalendar();
          return;
        }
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
          this.el().querySelector('.p-overlay') ||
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
        this.el().querySelector('.p-menu-overlay') ||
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
          this.el().querySelector('.p-datepicker') ||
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
    this.host()
      .onHide.pipe(take(1))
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
