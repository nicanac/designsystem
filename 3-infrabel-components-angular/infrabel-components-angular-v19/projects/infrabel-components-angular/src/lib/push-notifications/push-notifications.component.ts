import { NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  signal,
} from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { Button } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { InfBadgeDirective } from '../badge/badge.directive';
import { LinkComponent } from '../link/link.component';
import { OverlayDirective } from '../overlay/overlay.directive';
import { BaseOverlayPanelWrapperComponent } from '../base-overlay-panel-wrapper/base-overlay-panel-wrapper.component';
import { TranslocoDirective } from '@jsverse/transloco';
/**
 * Represents a notification.
 */

export interface Notification {
  /**
   * The id of the notification.
   */
  id: string;
  /**
   * The time the notification was sent.
   */
  time: Date;
  /**
   * the title of the notification.
   */
  title: string;
  /**
   * the description of the notification.
   */
  description: string;

  /**
   * the url of the notification (optional).
   */
  url?: string;

  /**
   * the icon of the notification (optional).
   */
  icon?: string;
}
/**
 * Represents a component for push notifications.
 * This component extends the BaseOverlayPanelWrapperComponent class.
* @remarks
* 3 types of display: a simple link to a page, an overlay with a default template, or an overlay with a custom template that you can define in `<ng-template #customTemplate></ng-template>`.
* @example 
* <inf-push-notifications
*   [notifications]="[]"
*   url="/header-navigation"
*   [type]="link"
* />


* @example 
* <inf-push-notifications
*   url="https://infrabel.be"
*   [appendTo]="header"
*   [notifications]="notifications"
*   (onClickNotification)="clickNotification($event)"
*   (onClear)="clearNotifications()"
*   (onShow)="showNotifications()"
*   (onHide)="hideNotifications()"
*   class="max-tablet:hidden" />
 

* @example 
* <inf-push-notifications
*   url="https://infrabel.be"
*   [appendTo]="header"
*   type="custom"
*   [notifications]="notifications"
*   class="max-tablet:hidden">
*   <ng-template #customTemplate>
*     [Your template here]
*   </ng-template>
* </inf-push-notifications>
 
 */
@Component({
  selector: 'inf-push-notifications',
  standalone: true,
  imports: [
    BadgeModule,
    Button,
    InfBadgeDirective,
    LinkComponent,
    NgClass,
    OverlayPanelModule,
    OverlayDirective,
    TranslocoDirective,
  ],
  templateUrl: './push-notifications.component.html',
  styleUrl: './push-notifications.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PushNotificationsComponent extends BaseOverlayPanelWrapperComponent {
  /**
   * Event emitter for when a notification is clicked.
   */
  @Output() onClickNotification: EventEmitter<Notification> =
    new EventEmitter();

  /**
   * Event emitter for when the notifications are cleared.
   */
  @Output() onClear: EventEmitter<any> = new EventEmitter();

  /**
   * The number of unread notifications.
   */
  unreadNumber = signal('0');

  append = this;

  private _notifications: Notification[];

  /**
   * Gets the notifications array.
   */
  get notifications() {
    return this._notifications;
  }

  /**
   * Sets the notifications array.
   */
  @Input({ required: true }) set notifications(val: Notification[]) {
    if (!val) return;
    this._notifications = val;
    this.unreadNumber.set(this._notifications.length.toString());
  }

  /**
   * Overrides the show method from the base class.
   * @param event - The event object.
   * @param target - The target object.
   */
  override show(event: any, target?: any) {
    super.show(event, target);
    this.unreadNumber.set('0');
  }

  /**
   * Overrides the toggle method from the base class and sets the unread number to 0.
   * @param event - The event object.
   * @param target - The target object.
   */
  override toggle(event: any, target?: any) {
    super.toggle(event, target);
    this.unreadNumber.set('0');
  }

  /**
   * Handles the click event on a notification.
   * @param notification - The clicked notification.
   */
  clickNotification(notification: Notification) {
    this.onClickNotification.emit(notification);
  }

  /**
   * Clears the notifications.
   */
  clear() {
    this.onClear.emit();
  }
}
