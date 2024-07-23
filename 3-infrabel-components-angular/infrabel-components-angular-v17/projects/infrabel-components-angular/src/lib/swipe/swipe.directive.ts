import { DOCUMENT } from '@angular/common';
import {
  Directive,
  Inject,
  Input,
  Renderer2,
  AfterViewInit,
  HostBinding,
  HostListener,
  OnInit,
} from '@angular/core';
import { InfUtils } from '../inf-utils';
import { Subject, Subscription, debounceTime, fromEvent, take } from 'rxjs';
import { Sidebar } from 'primeng/sidebar';

/**
 * Directive that enables swipe functionality for the `<p-sidebar />` component.
 * It allows the sidebar to be closed by touch gestures on small devices.
 */
@Directive({
  selector: '[infSwipe]',
  standalone: true,
})
export class SwipeDirective implements OnInit, AfterViewInit {
  /**
   * A subject that emits a void value whenever a resize event occurs.
   */
  resize$ = new Subject<void>();
  private window: Window;
  private destroy$ = InfUtils.destroy();

  /**
   * Indicates whether the element is currently being touched.
   */
  private touching = false;
  /**
   * The maximum value for the swipe directive.
   */
  private max = 0;
  /**
   * The starting position for the swipe gesture.
   */
  private startPos = 0;
  /**
   * The ending position of the swipe gesture.
   */
  private endPos = 0;
  /**
   * The position of the swipe directive.
   * Possible values are 'left', 'right', 'top', or 'bottom'.
   */
  private _position: 'left' | 'right' | 'top' | 'bottom' = 'right';
  /**
   * The initial position of the swipe directive.
   */
  private initialPos = this._position;
  /**
   * Indicates whether the swipe direction is vertical or horizontal.
   */
  private isVertical = false;

  private onTouchMoveListener: Subscription;
  private onTouchEndListener: Subscription;
  private _transitionOptions = '';

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private _host: Sidebar,
    private renderer: Renderer2,
  ) {
    this.window = document.defaultView;
    this._host.modal = false;
    this._transitionOptions = this._host.transitionOptions;

    this.resize$
      .pipe(debounceTime(100), this.destroy$())
      .subscribe(() => this.resize());
  }
  get position() {
    return this._position;
  }

  /**
   * Sets the position of the swipe directive.
   * @param val - The position value. Can be one of 'left', 'right', 'top', or 'bottom'.
   */
  @HostBinding('position')
  @Input()
  set position(val: 'left' | 'right' | 'top' | 'bottom') {
    if (!val) return;
    this._position = val;
    this.initialPos = this._position;
    this._host.position = this.position;
    this.isVertical = this._position === 'top' || this._position === 'bottom';
  }
  @HostListener('window:resize')
  /**
   * Handles the resize event.
   */
  onResize(): void {
    this.resize$.next();
  }

  ngOnInit() {
    this.resize();
  }

  ngAfterViewInit(): void {
    if (!this.window.matchMedia('(hover: none)').matches) return;
    let touchStartListener: Subscription;

    this._host.visibleChange
      .pipe(this.destroy$())
      .subscribe((visible: boolean) => {
        if (visible) {
          this.renderer.addClass(
            this._host.el.nativeElement,
            'is-infSwipe-open',
          );
          touchStartListener = fromEvent(
            this._host.container,
            'touchstart',
            this.onTouchStart.bind(this),
          )
            .pipe(this.destroy$())
            .subscribe();
        } else {
          this.renderer.removeClass(
            this._host.el.nativeElement,
            'is-infSwipe-open',
          );
          this._host.transitionOptions = this._transitionOptions;
          touchStartListener.unsubscribe();
        }
      });
  }

  /**
   * Handles the touch start event.
   *
   * @param e - The touch event.
   */
  onTouchStart(e: TouchEvent) {
    this._host.transitionOptions = '0ms';
    const touch = e.touches;
    this.max = this.getMax();
    this.startPos = this.isVertical ? touch[0].pageY : touch[0].pageX;
    this.touching = true;
    this.renderer.setStyle(this._host.container, 'transition', 'all 0.1s ease');

    this.onTouchMoveListener = fromEvent(
      this.document,
      'touchmove',
      this.onTouchMove.bind(this),
    )
      .pipe(this.destroy$())
      .subscribe();
    this.onTouchEndListener = fromEvent(
      this.document,
      'touchend',
      this.onTouchEnd.bind(this),
    )
      .pipe(take(1), this.destroy$())
      .subscribe();
  }

  /**
   * Handles the touch move event.
   *
   * @param e - The touch event object.
   */
  onTouchMove(e: any) {
    if (
      this._host.position === 'bottom' &&
      this._host.container.querySelector('.--scrolling')
    )
      return;
    const touch = e.touches;
    // ensure swiping with one touch and not pinching
    if ((touch && touch.length > 1) || (e.scale && e.scale !== 1)) return;
    this.endPos = this.isVertical
      ? touch[0].pageY - this.startPos
      : touch[0].pageX - this.startPos;
    this.animate();
    e.stopPropagation();
  }

  /**
   * Handles the touch end event.
   */
  onTouchEnd() {
    this.touching = false;
    this.onTouchMoveListener.unsubscribe();
    this.onTouchEndListener.unsubscribe();
    this.animate();
  }

  /**
   * Resizes the element based on certain conditions.
   * If the initial position is 'right', it checks if the host element has a style class of 'mobile-navigation',
   * and if the window width is less than or equal to 479 pixels and the device has no hover capability.
   * If the conditions are met, it sets the position to 'bottom' and enables vertical scrolling.
   * Otherwise, it sets the position to the initial position.
   * If the host element has a style class of 'mobile-navigation', it hides the close icon and
   * hides the host element if the window width is greater than 479 pixels.
   */
  private resize() {
    if (this.initialPos === 'right') {
      if (
        this._host.styleClass !== 'mobile-navigation' &&
        this.window.outerWidth <= 479 &&
        this.window.matchMedia('(hover: none)')?.matches
      ) {
        this._position = 'bottom';
        this.isVertical = true;
      } else {
        this._position = this.initialPos;
      }
      this._host.position = this._position;
    }

    if (this._host.styleClass === 'mobile-navigation') {
      this._host.showCloseIcon = false;
      if (this.window.outerWidth > 479) this._host.visible = false;
    }
  }

  /**
   * Animates the swipe movement based on the touch position.
   * If the touch is released, it determines whether to snap the swipe to the maximum or minimum position.
   * If the touch is still active, it adjusts the end position based on the swipe direction and position.
   * Finally, it applies the transform style to the host container element.
   * If the swipe reaches the maximum position, it triggers the close event after a delay.
   */
  private animate() {
    if (!this.touching) {
      this.endPos =
        Math.abs(this.endPos) > Math.abs(this.max) / 2 ? this.max : 0;
    } else {
      if (this._position === 'bottom' || this._position === 'right')
        this.endPos = this.endPos < 0 ? 0 : this.endPos;
      else this.endPos = this.endPos > 0 ? 0 : this.endPos;
    }
    const style = this.isVertical
      ? `translateY(${this.endPos}px)`
      : `translateX(${this.endPos}px)`;
    this.renderer.setStyle(this._host.container, 'transform', style);

    if (Math.abs(this.endPos) >= Math.abs(this.max)) {
      setTimeout(() => {
        this._host.close(new MouseEvent('click'));
      }, 150);
    }
  }

  /**
   * Returns the maximum value based on the current position.
   * @returns The maximum value.
   */
  private getMax() {
    let max = 0;
    switch (this._position) {
      case 'top':
        max = -this.window.outerHeight;
        break;
      case 'right':
        max = this.window.outerWidth;
        break;
      case 'bottom':
        max = this.window.outerHeight;
        break;
      default:
        max = -this.window.outerWidth;
    }

    return max;
  }
}
