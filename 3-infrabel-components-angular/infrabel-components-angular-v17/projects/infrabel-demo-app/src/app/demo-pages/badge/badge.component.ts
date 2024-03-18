import { Component } from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { TabViewModule } from 'primeng/tabview';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-badge',
  standalone: true,
  imports: [BadgeModule,DemoPageTitleComponent, TabViewModule],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss'
})
export class BadgeComponent {

  notifications = 4;
  moreNotifications = 104;

  amount = (this.notifications < 99) ? this.notifications.toString() : '99+';
  biggerAmount = (this.moreNotifications < 99) ? this.moreNotifications.toString() : '99+';
   
  }
