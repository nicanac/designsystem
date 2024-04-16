import { NgClass } from '@angular/common';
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
import { LinkComponent } from '../link/link.component';
import { OverlayPanelWrapperBaseComponent } from '../overlay-panel-wrapper-base/overlay-panel-wrapper-base.component';
import { PositionDirective } from '../position/position.directive';
export interface Notification {
  id: string;
  time: Date;
  isRead: boolean;
  title: string;
  description: string;
  url?: string;
  icon?: string;
}
@Component({
  selector: 'inf-push-notifications',
  standalone: true,
  imports: [
    BadgeModule,
    ButtonModule,
    InfBadgeDirective,
    LinkComponent,
    NgClass,
    OverlayPanelModule,
    PositionDirective,
    TranslateModule,
  ],
  templateUrl: './push-notifications.component.html',
  styleUrl: './push-notifications.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PushNotificationsComponent extends OverlayPanelWrapperBaseComponent {
  @Input() seeAllUrl: string;
  @Output() onClickNotification: EventEmitter<Notification> =
    new EventEmitter();
  @Output() onClear: EventEmitter<any> = new EventEmitter();
  unreadNumber = '0';
  private _notifications: Notification[];
  private _showButtons = false;

  get notifications() {
    return this._notifications;
  }
  get showButtons() {
    return this._showButtons;
  }
  @Input({ required: true }) set notifications(val: Notification[]) {
    if (!val) return;
    this._notifications = val;
    this.unreadNumber = this._notifications
      ?.filter((n) => !n.isRead)
      .length.toString();
  }
  @Input({ transform: booleanAttribute }) set showButtons(val: boolean) {
    this._showButtons = val;
    if (this._showButtons && !this.seeAllUrl) {
      console.error(
        'Please add a parameter "seeAllUrl" to Push notifications component',
      );
    }
  }

  clickNotification(notification: Notification) {
    this.onClickNotification.emit(notification);
  }

  clear(e: any) {
    this.onClear.emit();
  }
}
