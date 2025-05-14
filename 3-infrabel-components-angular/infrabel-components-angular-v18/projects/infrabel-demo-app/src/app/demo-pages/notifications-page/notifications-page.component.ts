import { Button } from 'primeng/button';
import { LinkComponent } from './../../../../../infrabel-components-angular/src/lib/link/link.component';
import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import {
  Notification,
  PushNotificationsComponent,
} from '../../../../../infrabel-components-angular/src/public-api';
import { TranslocoDirective } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'notifications-page',
  standalone: true,
  imports: [
    PushNotificationsComponent,
    LinkComponent,
    Button,
    DemoPageTitleComponent,
    TranslocoDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './notifications-page.component.html',
  styleUrl: './notifications-page.component.scss',
})
export class NotificationsPageComponent {
  showNotifButtons = false;
  notifications: Notification[] = [
    {
      id: Math.random().toString(36).substring(2),
      time: this.randomDate(new Date(2012, 0, 1), new Date()),
      title: 'Notification with RouterLink',
      description: 'app.notificationText',
      icon: 'far fa-sun',
      url: '/header-navigation',
    },
    {
      id: Math.random().toString(36).substring(2),
      time: this.randomDate(new Date(2012, 0, 1), new Date()),
      title: 'Notification with RouterLink',
      description: 'app.notificationText',
      icon: 'far fa-sun',
      url: '/header-navigation',
    },
    {
      id: Math.random().toString(36).substring(2),
      time: this.randomDate(new Date(2012, 0, 1), new Date()),
      title: 'Notification with url',
      description: 'app.notificationText',
      icon: 'far fa-bell',
      url: 'https://infrabel.be',
    },
    {
      id: Math.random().toString(36).substring(2),
      time: this.randomDate(new Date(2012, 0, 1), new Date()),
      title: 'Notification as actionButton',
      description: 'app.notificationText',
      icon: 'far fa-sun',
    },
  ];

  clearNotifications() {
    this.notifications = [];
  }
  showNotifications() {
    console.log('show Notifications');
  }
  hideNotifications() {
    console.log('Hide Notifications');
  }

  clickNotification(notification: Notification) {
    console.log(
      `Notification clicked: ${notification.id} - ${notification.title}`,
    );
  }
  private randomDate(start: Date, end: Date) {
    return new Date(
      start.getTime() + Math.random() * (end.getTime() - start.getTime()),
    );
  }
}

