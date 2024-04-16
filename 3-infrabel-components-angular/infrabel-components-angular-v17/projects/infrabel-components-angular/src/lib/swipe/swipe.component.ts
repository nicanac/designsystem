import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, Inject, Input } from '@angular/core';
import { HammerGestureConfig } from '@angular/platform-browser';
import { Sidebar } from 'primeng/sidebar';
import { fromEvent, tap } from 'rxjs';
import { InfUtils } from '../inf-utils';
import 'hammerjs';
@Component({
  selector: 'inf-swipe',
  standalone: true,
  imports: [],
  templateUrl: './swipe.component.html',
  styleUrl: './swipe.component.scss',
})
export class SwipeComponent {
  private _target: any;
  private window: Window;
  private destroy$ = InfUtils.destroy();
  constructor(@Inject(DOCUMENT) private doc: any, private el: ElementRef) {
    this.window = document.defaultView;
  }
  get target() {
    return this._target;
  }

  @Input() set target(val: Sidebar) {
    if (!this.window.matchMedia('(hover: none)').matches || !val) return;
    this._target = val;
    const hammerConfig = new HammerGestureConfig();
    // for iOS unsupported touch-action
    hammerConfig.options = { touchAction: 'pan-y' };
    let hammerLeft = hammerConfig.buildHammer(this.doc.documentElement);
    let hammerRight = hammerConfig.buildHammer(this.el.nativeElement);
    let callbackLeft;
    let callbackRight;
    if (this._target instanceof Sidebar) {
      callbackLeft = () => this._target.show();
      callbackRight = () => this._target.close(new MouseEvent('click'));
      if (this._target.position === 'left') {
        hammerLeft = hammerConfig.buildHammer(this.el.nativeElement);
        hammerRight = hammerConfig.buildHammer(this.doc.documentElement);
        callbackLeft = () => this._target.close(new MouseEvent('click'));
        callbackRight = () => this._target.show();
      }
    }
    // Swipe left won't work on sidebar left due to ngif=visible, so the component does not exists as long as the sidebar is not shown. Same for swipe right on right sidebar
    fromEvent(hammerLeft, 'swipeleft')
      .pipe(this.destroy$(), tap(callbackLeft))
      .subscribe();
    fromEvent(hammerRight, 'swiperight')
      .pipe(this.destroy$(), tap(callbackRight))
      .subscribe();
  }
}
