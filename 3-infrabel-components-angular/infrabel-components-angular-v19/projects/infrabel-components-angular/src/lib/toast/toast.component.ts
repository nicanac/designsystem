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
import { Button } from 'primeng/button';
import { Toast, ToastModule } from 'primeng/toast';

import { filter, interval, takeWhile, tap } from 'rxjs';
import { InfUtils } from '../inf-utils';
import { LinkComponent } from '../link/link.component';
import { ToastSeverity } from './toast.severity';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * Represents the data for a link in the toast component.
 */
interface LinkData {
  /**
   * The URL of the link.
   */
  link?: string;
  /**
   * The label of the link.
   */
  linkLabel?: string;

  /**
   * The action to be performed when the link is clicked.
   */
  action?: () => void;
}
/**
 * Represents a Toast Component.
 *
 * @remarks
 * The ToastComponent is responsible for displaying toast messages to the user.
 * It provides methods for showing, closing, and managing toast messages.
 *
 * @example
 * ```typescript
 * const toast = new ToastComponent();
 * toast.showToast('success', 'Success', 'Operation completed successfully');
 * ```
 * <example-url>https://tst-example.infrabel.be/designsystemng/toaster</example-url>
 */
@Component({
  selector: 'inf-toast',
  standalone: true,
  imports: [
    ToastModule,
    Button,
    JsonPipe,
    AsyncPipe,
    LinkComponent,
    TranslocoDirective,
  ],
  providers: [MessageService],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  /**
   * The Toast instance.
   */
  @ViewChild(Toast) toast!: Toast;

  /**
   * The life duration of each toast message in milliseconds.
   */
  messageLife = 10000;

  /**
   * The elapsed times for each toast message.
   */
  elapsedTimesByMessage: WritableSignal<Map<string, number>> = signal(
    new Map(),
  );

  /**
   * The radius of the progress circle in pixels.
   */
  readonly progressCircleRadius = 15;

  /**
   * The circumference of the progress circle in pixels.
   */
  readonly progressCircleCircumference =
    Math.PI * 2 * this.progressCircleRadius;

  /**
   * The default touch coordinates and timestamp.
   */
  private defaultTouch = { x: 0, y: 0, time: 0 };

  /**
   * The currently touched message.
   */
  private touchedMessage: Message | undefined = undefined;

  /**
   * Indicates whether the toast is paused or not.
   */
  private isToastPaused = false;

  /**
   * The interval for updating elapsed times.
   */
  private updateElapsedTimeInterval = 50;

  /**
   * The destroy signal for cleaning up subscriptions.
   */
  private destroy$ = InfUtils.destroy();

  /**
   * Creates an instance of ToastComponent.
   *
   * @param _messageService - The message service for displaying toast messages.
   */
  constructor(private readonly _messageService: MessageService) {}

  /**
   * Handles touch events on the toast component.
   *
   * @param event - The touch event.
   */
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
              this.delete(this.touchedMessage);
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

  /**
   * Sets the currently touched message.
   *
   * @param $event - The touch event.
   * @param msg - The touched message.
   */
  touchstart(msg: Message): void {
    this.touchedMessage = msg;
  }

  /**
   * Shows a toast message.
   *
   * @param severity - The severity of the toast message.
   * @param summary - The summary text of the toast message.
   * @param detail - The detail text of the toast message.
   * @param icon - The icon of the toast message.
   * @param link - The link of the toast message.
   * @param action - The action to be performed when the toast message is clicked.
   * @param sticky - Indicates whether the toast message is sticky or not.
   */
  add(
    severity: ToastSeverity,
    summary: string,
    detail: string,
    icon?: string,
    link?: string,
    linkLabel?: string,
    action?: () => void,
    sticky: boolean = false,
    id: string = Math.random().toString(36).substring(2),
  ): void {
    if (!sticky) this.elapsedTimesByMessage().set(id, 0);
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
        linkLabel,
        action,
      } as LinkData,
      sticky: sticky,
    });
  }

  /**
   * Pauses the toast and highlights other toast messages.
   *
   * @param e - The mouse event.
   * @param message - The message to be delayed.
   */
  delay(message: Message): void {
    this.isToastPaused = true;
    this.toast.containerViewChild.nativeElement
      .querySelectorAll('.p-toast-message')
      .forEach(
        (messageEl: HTMLDivElement) =>
          messageEl.id !== message.id &&
          messageEl.dispatchEvent(new MouseEvent('mouseenter')),
      );
  }

  /**
   * Closes a toast message.
   *
   * @param message - The message to be closed.
   */
  delete(message: Message): void {
    const index = this.toast.messages.findIndex(
      (x: Message) => x.id === message.id,
    );
    this.toast.onMessageClose({ message, index });
    this.elapsedTimesByMessage().delete(message.id);
    this.isToastPaused = false;
  }

  /**
   * Hides all messages.
   *
   */
  deleteAll() {
    this.toast.messageService.clear();
    this.elapsedTimesByMessage().clear();
    this.isToastPaused = false;
  }

  /**
   * Resumes the toast and removes the highlight from other toast messages.
   *
   * @param e - The mouse event.
   * @param message - The message to be resumed.
   */
  public resume(message: Message): void {
    this.isToastPaused = false;
    this.toast.containerViewChild.nativeElement
      .querySelectorAll('.p-toast-message')
      .forEach(
        (messageEl: HTMLDivElement) =>
          messageEl.id !== message.id &&
          messageEl.dispatchEvent(new MouseEvent('mouseleave')),
      );
  }

  /**
   * Starts the interval for updating elapsed times.
   */
  private _startIncrement() {
    interval(this.updateElapsedTimeInterval)
      .pipe(
        filter(() => !this.isToastPaused),
        this.destroy$(),
        tap(() => {
          const newMap = new Map();
          this.elapsedTimesByMessage().forEach(
            (elapsedTime: number, messageId: string) => {
              if (elapsedTime <= this.messageLife) {
                newMap.set(
                  messageId,
                  elapsedTime + this.updateElapsedTimeInterval,
                );
              }
            },
          );
          this.elapsedTimesByMessage.set(newMap);
        }),
        takeWhile(() => this.elapsedTimesByMessage().size > 0),
      )
      .subscribe();
  }
}

