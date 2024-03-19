import { Component } from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-badge',
  standalone: true,
  imports: [BadgeModule,DemoPageTitleComponent],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss'
})
export class BadgeComponent {

  notifications = 4;
  moreNotifications = 104;
  max = 99;
  more = '99+';

  amount = (this.notifications < this.max) ? this.notifications.toString() : this.more;
  biggerAmount = (this.moreNotifications < this.max) ? this.moreNotifications.toString() : this.more;
  
  }
