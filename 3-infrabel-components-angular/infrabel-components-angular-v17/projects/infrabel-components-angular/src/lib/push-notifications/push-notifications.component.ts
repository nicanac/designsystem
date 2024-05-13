import { NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  signal,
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
  @Output() onClickNotification: EventEmitter<Notification> =
    new EventEmitter();
  @Output() onClear: EventEmitter<any> = new EventEmitter();
  unreadNumber = signal('0');
  append = this;
  private _notifications: Notification[];

  get notifications() {
    return this._notifications;
  }

  @Input({ required: true }) set notifications(val: Notification[]) {
    if (!val) return;
    this._notifications = val;
    this.unreadNumber.set(this._notifications.length.toString());
  }

  override show(event: any, target?: any) {
    super.show(event, target);
    this.unreadNumber.set('0');
  }

  override toggle(event: any, target?: any) {
    super.toggle(event, target);
    this.unreadNumber.set('0');
  }

  clickNotification(notification: Notification) {
    this.onClickNotification.emit(notification);
  }

  clear() {
    this.onClear.emit();
  }
}
