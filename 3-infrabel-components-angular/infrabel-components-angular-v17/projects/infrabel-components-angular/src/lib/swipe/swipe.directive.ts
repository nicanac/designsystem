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

@Directive({
  selector: '[infSwipe]',
  standalone: true,
})
/**
 * Directive that enables swipe functionality for a sidebar component.
 * It allows the sidebar to be closed by touch gestures on small devices.
 */
export class SwipeDirective implements OnInit, AfterViewInit {
  resize$ = new Subject<void>();
  private window: Window;
  private destroy$ = InfUtils.destroy();

  private touching = false;
  private max = 0;
  private startPos = 0;
  private endPos = 0;
  private _position: 'left' | 'right' | 'top' | 'bottom' = 'right';
  private initialPos = this._position;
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

  onTouchEnd() {
    this.touching = false;
    this.onTouchMoveListener.unsubscribe();
    this.onTouchEndListener.unsubscribe();
    this.animate();
  }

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
