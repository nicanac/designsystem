import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { InfBadgeDirective } from '../badge/badge.directive';
import { OverlayPanelWrapperBaseComponent } from '../overlay-panel-wrapper-base/overlay-panel-wrapper-base.component';
import { PositionDirective } from '../position/position.directive';
import { LinkComponent } from '../link/link.component';
import { RouterLink } from '@angular/router';
export interface Notification {
  id: string;
  time: Date;
  isRead: boolean;
  title: string;
  description: string;
  url?: string;
  routerLink?: string;
  isButton?: boolean;
  icon?: string;
}
@Component({
  selector: 'inf-push-notifications',
  standalone: true,
  imports: [
    BadgeModule,
    ButtonModule,
    CommonModule,
    InfBadgeDirective,
    LinkComponent,
    OverlayPanelModule,
    PositionDirective,
    RouterLink,
    TranslateModule,
  ],
  templateUrl: './push-notifications.component.html',
  styleUrl: './push-notifications.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PushNotificationsComponent extends OverlayPanelWrapperBaseComponent {
  @Input({ transform: booleanAttribute }) showButtons = false;
  @Output() onMarkAsRead: EventEmitter<Notification> = new EventEmitter();
  @Output() onClickNotification: EventEmitter<Notification> =
    new EventEmitter();
  unreadNumber = '0';
  private _notifications: Notification[];
  get notifications() {
    return this._notifications;
  }
  @Input({ required: true }) set notifications(val: Notification[]) {
    if (!val) return;
    this._notifications = val;
    for (let i = 0; i < this._notifications.length; i++) {
      const notification = this._notifications[i];
      if (
        !notification.routerLink &&
        !notification.url &&
        !notification.isButton
      ) {
        console.error(
          'A notification should include an url, a routerLink or should have a param isButton set to true',
        );
        return;
      }
      if (
        (notification.routerLink || notification.url) &&
        notification.isButton
      ) {
        console.error(
          'A notification cannot have an url or a routerLink if its param isButton is set to true',
        );
        return;
      }
      if (
        (notification.isButton && notification.description.includes('</a>')) ||
        notification.description.includes('routerLink')
      ) {
        console.error(
          'An action notification cannot have an url or a routerLink in its description',
        );
        return;
      }
    }

    this.unreadNumber = this._notifications
      ?.filter((n) => !n.isRead)
      .length.toString();
  }

  markAsRead(notification: Notification) {
    this.onMarkAsRead.emit(notification);
  }

  clickNotification(notification: Notification) {
    this.onClickNotification.emit(notification);
  }
}
