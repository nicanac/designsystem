import {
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
import { MaxBadgeValueDirective } from '../max-badge-value/max-badge-value.directive';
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
    MaxBadgeValueDirective,
    OverlayPanelModule,
    PositionDirective,
    TranslateModule,
  ],
  templateUrl: './push-notifications.component.html',
  styleUrl: './push-notifications.component.scss',
})
export class PushNotificationsComponent extends OverlayPanel {
  @Output() onMarkAsRead: EventEmitter<Notification> = new EventEmitter();
  @ViewChild('overlay')
  overlay: OverlayPanel;
  unreadNumber = '0';
  private _notifications: Notification[];
  get notifications() {
    return this._notifications;
  }
  @Input({ required: true }) set notifications(val: Notification[]) {
    this._notifications = val;
    this.unreadNumber = this._notifications
      .filter((n) => !n.isRead)
      .length.toString();
  }
  override show(event: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    this.overlay?.show(event, target);
  }
  override hide() {
    this.overlay?.hide();
  }
  override toggle(event: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    this.overlay?.toggle(event, target);
  }

  markAsRead(notification: Notification) {
    this.onMarkAsRead.emit(notification);
  }
}
