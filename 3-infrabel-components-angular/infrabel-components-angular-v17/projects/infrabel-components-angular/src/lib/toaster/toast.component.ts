import { AsyncPipe, CommonModule, JsonPipe } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
} from '@angular/core';
import { Message, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { Toast, ToastModule } from 'primeng/toast';

import 'hammerjs';
import { InfUtils } from '../inf-utils';
import { ToastService, durationMS } from './toast.service';
import { ToastType } from './toast.types';
import { tap } from 'rxjs';

@Component({
  selector: 'inf-toast',
  standalone: true,
  imports: [ToastModule, ButtonModule, JsonPipe, AsyncPipe, CommonModule],
  providers: [MessageService, ToastService],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
})
export class ToastComponent {
  @ViewChild(Toast) toastParent!: Toast;

  public progressCircleRadius = 17;
  public progressCircleCircumference = Math.PI * 2 * this.progressCircleRadius;

  public readonly durationMS = durationMS;
  public elementTimes$ = this._toastService.elements$.pipe(
    tap((elementTimes) => {
      const elements = this.toastParent.messages;
      elements.forEach( (el) => {
        const elapsedTime = elementTimes.get(el.id);
        if ( elapsedTime && elapsedTime >= durationMS ){
          this.closeToast(el);
        }
      });
    }),
  );

  private defaultTouch = { x: 0, y: 0, time: 0 };
  private destroy$ = InfUtils.destroy();
  private touchedMessage: Message | undefined = undefined;
  constructor(
    private readonly _elementRef: ElementRef,
    private readonly _toastService: ToastService,
    private readonly _changeDetector: ChangeDetectorRef,
  ) {}

  @HostListener('touchstart', ['$event'])
  @HostListener('touchend', ['$event'])
  @HostListener('touchcancel', ['$event'])
  handleTouch(event: TouchEvent) {
    const touch = event.touches[0] || event.changedTouches[0];
    // check the events
    switch (event.type) {
      case 'touchstart': {
        this.defaultTouch.x = touch.pageX;
        this.defaultTouch.y = touch.pageY;
        this.defaultTouch.time = event.timeStamp;
        break;
      }
      case 'touchend': {
        const deltaX = touch.pageX - this.defaultTouch.x;
        const deltaTime = event.timeStamp - this.defaultTouch.time;
        if (deltaTime < 500) {
          if (Math.abs(deltaX) > 60) {
            if (deltaX > 0) {
              this.closeToast(this.touchedMessage);
              this.touchedMessage = undefined;
            }
          }
        }
        break;
      }
      case 'touchcancel': {
        this.defaultTouch = { x: 0, y: 0, time: 0 };
        break;
      }
    }
  }

  public touchstart($event: any, msg: Message): void {
    this.touchedMessage = msg;
  }

  public showToast(
    type: ToastType,
    title: string,
    text: string,
    link?: string,
  ): void {
    this._toastService.registerToast(type, title, text, link);
  }
  public delayToasts(messageid: number): void {
    const messages: Message[] | null | undefined = this.toastParent.messages;
    if (messages !== null && messages !== undefined) {
      this._toastService.pauseToasts(messages);
      this._elementRef.nativeElement
        .querySelectorAll('p-toastitem > div:not([id="' + messageid + '"])')
        .forEach((el: any) => {
          el.dispatchEvent(new MouseEvent('mouseenter'));
        });
    }
  }
  public closeToast(message: Message): void {
    if (message) {
      this._toastService.clearToast(message);
      const toastItem = this._elementRef.nativeElement.querySelector(
        'p-toastitem > div[id="' + message.id + '"]',
      );
      toastItem.dispatchEvent(new MouseEvent('mouseleave'));
    }
  }
  public resumeToasts(messageid: number): void {
    const msg: Message[] | null | undefined = this.toastParent.messages;
    if (msg !== null && msg !== undefined) {
      this._toastService.resumeToasts(msg);
    }
    this._elementRef.nativeElement
      .querySelectorAll('p-toastitem > div:not([id="' + messageid + '"])')
      .forEach((el: any) => el.dispatchEvent(new MouseEvent('mouseleave')));
  }
}

