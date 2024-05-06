import { DOCUMENT } from '@angular/common';
import {
  Directive,
  Inject,
  Input,
  Renderer2,
  AfterViewInit,
  HostBinding,
} from '@angular/core';
import { InfUtils } from '../inf-utils';
import { Subscription, fromEvent } from 'rxjs';
import { Sidebar } from 'primeng/sidebar';

@Directive({
  selector: '[infSwipe]',
  standalone: true,
})
export class SwipeDirective implements AfterViewInit {
  private window: Window;
  // private _host: any;
  private destroy$ = InfUtils.destroy();

  private touching = false;
  private min = 0;
  private max = 0;
  private startPos = 0;
  private endPos = 0;
  private _position: 'left' | 'right' | 'top' | 'bottom' = 'right';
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
    if (this.position === 'right') {
      if (this._host.styleClass !== 'mobile-navigation') {
        this.position = 'bottom';
      }
      this._host.position = this.position;
    }

    if (this._host.styleClass === 'mobile-navigation')
      this._host.showCloseIcon = false;
  }
  get position() {
    return this._position;
  }
  @Input()
  @HostBinding()
  set position(val: 'left' | 'right' | 'top' | 'bottom') {
    this._position = val;
    this.isVertical = this._position === 'top' || this._position === 'bottom';
  }

  ngAfterViewInit(): void {
    if (!this.window.matchMedia('(hover: none)').matches) return;
    let touchStartListener: Subscription;

    this._host.visibleChange.subscribe((visible: boolean) => {
      if (visible) {
        this.renderer.addClass(this._host.el.nativeElement, 'is-infSwipe-open');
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
    ).subscribe();
    this.onTouchEndListener = fromEvent(
      this.document,
      'touchend',
      this.onTouchEnd.bind(this),
    ).subscribe();
  }

  onTouchMove(e: any) {
    const touch = e.touches;
    // ensure swiping with one touch and not pinching
    if ((touch && touch.length > 1) || (e.scale && e.scale !== 1)) return;
    this.endPos = this.isVertical
      ? touch[0].pageY - this.startPos
      : touch[0].pageX - this.startPos;
    this.animate();
    e.stopPropagation();
  }

  onTouchEnd() {
    this.touching = false;
    this.onTouchMoveListener.unsubscribe();
    this.onTouchEndListener.unsubscribe();
    this.animate();
  }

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
