import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { PositionDirective } from '../position/position.directive';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { BadgeModule } from 'primeng/badge';
import { InfBadgeDirective } from '../badge/badge.directive';
import { OverlayPanelWrapperBaseComponent } from '../overlay-panel-wrapper-base/overlay-panel-wrapper-base.component';
export interface Notification {
  id: string;
  isRead: boolean;
  title: string;
  text: string;
}
@Component({
  selector: 'inf-push-notifications',
  standalone: true,
  imports: [
    BadgeModule,
    ButtonModule,
    CommonModule,
    InfBadgeDirective,
    OverlayPanelModule,
    PositionDirective,
    TranslateModule,
  ],
  templateUrl: './push-notifications.component.html',
  styleUrl: './push-notifications.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PushNotificationsComponent extends OverlayPanelWrapperBaseComponent {
  @Output() onMarkAsRead: EventEmitter<Notification> = new EventEmitter();
  unreadNumber = '0';
  private _notifications: Notification[];
  get notifications() {
    return this._notifications;
  }
  @Input({ required: true }) set notifications(val: Notification[]) {
    this._notifications = val;
    this.unreadNumber = this._notifications
      ?.filter((n) => !n.isRead)
      .length.toString();
  }

  markAsRead(notification: Notification) {
    this.onMarkAsRead.emit(notification);
  }
}
