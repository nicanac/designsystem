import { AsyncPipe, JsonPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  ViewChild,
  WritableSignal,
  signal,
} from '@angular/core';
import { Message, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { Toast, ToastModule } from 'primeng/toast';

import { filter, interval, takeWhile, tap } from 'rxjs';
import { InfUtils } from '../inf-utils';
import { ToastSeverity } from './toast.severity';
import { LinkComponent } from '../link/link.component';

interface LinkData {
  link?: string;
  action?: () => void;
}
@Component({
  selector: 'inf-toast',
  standalone: true,
  imports: [ToastModule, ButtonModule, JsonPipe, AsyncPipe, LinkComponent],
  providers: [MessageService],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  @ViewChild(Toast) toast!: Toast;

  messageLife = 10000;
  elapsedTimesByMessage: WritableSignal<Map<string, number>> = signal(
    new Map(),
  );

  readonly progressCircleRadius = 15;
  readonly progressCircleCircumference =
    Math.PI * 2 * this.progressCircleRadius;

  private defaultTouch = { x: 0, y: 0, time: 0 };
  private touchedMessage: Message | undefined = undefined;
  private isToastPaused = false;
  private updateElapsedTimeInterval = 50;
  private destroy$ = InfUtils.destroy();

  constructor(private readonly _messageService: MessageService) {}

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
    severity: ToastSeverity,
    summary: string,
    detail: string,
    icon?: string,
    link?: string,
    action?: () => void,
  ): void {
    const id = Math.random().toString(36).substring(2);
    this.elapsedTimesByMessage().set(id, 0);
    if (this.elapsedTimesByMessage().size === 1) {
      this._startIncrement();
    }
    this._messageService.add({
      id,
      severity,
      summary,
      icon,
      detail,
      data: {
        link,
        action,
      } as LinkData,
    });
  }

  public delayToast(e: MouseEvent, message: Message): void {
    this.isToastPaused = true;
    this.toast.containerViewChild.nativeElement
      .querySelectorAll('.p-toast-message')
      .forEach(
        (messageEl: HTMLDivElement) =>
          messageEl.id !== message.id &&
          messageEl.dispatchEvent(new MouseEvent('mouseenter')),
      );
  }

  public closeToast(message: Message): void {
    const index = this.toast.messages.findIndex((x) => x.id === message.id);
    this.toast.onMessageClose({ message, index });
    this.elapsedTimesByMessage().delete(message.id);
    this.isToastPaused = false;
  }

  public resumeToast(e: MouseEvent, message: Message): void {
    this.isToastPaused = false;
    this.toast.containerViewChild.nativeElement
      .querySelectorAll('.p-toast-message')
      .forEach(
        (messageEl: HTMLDivElement) =>
          messageEl.id !== message.id &&
          messageEl.dispatchEvent(new MouseEvent('mouseleave')),
      );
  }

  private _startIncrement() {
    interval(this.updateElapsedTimeInterval)
      .pipe(
        filter(() => !this.isToastPaused),
        this.destroy$(),
        tap(() => {
          const newMap = new Map();
          this.elapsedTimesByMessage().forEach((elapsedTime, messageId) => {
            if (elapsedTime <= this.messageLife) {
              newMap.set(
                messageId,
                elapsedTime + this.updateElapsedTimeInterval,
              );
            } else {
              const expiredMessageIndex = this.toast.messages.findIndex(
                (msg) => msg.id === messageId,
              );
              this.toast.onMessageClose({
                message: this.toast.messages[expiredMessageIndex],
                index: expiredMessageIndex,
              });
            }
          });
          this.elapsedTimesByMessage.set(newMap);
        }),
        takeWhile(() => this.elapsedTimesByMessage().size > 0),
      )
      .subscribe();
  }
}

