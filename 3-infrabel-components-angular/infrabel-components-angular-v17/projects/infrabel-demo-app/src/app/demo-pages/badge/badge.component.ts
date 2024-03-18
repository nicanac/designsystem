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
  lessNotifications = 104;

  amount = (this.notifications < 99) ? this.notifications.toString() : '99+';
  smallerAmount = (this.lessNotifications < 99) ? this.lessNotifications.toString() : '99+';

  index = 0;
  hide = false;


  makeChange(){

    if(this.index === 2)
    {
      this.notifications = this.notifications>1 ? this.notifications-1 : 0;
      this.amount = (this.notifications < 99) ? this.notifications.toString() : '99+';
      this.hide = this.notifications===0 ? true : false;
    }

    
  }
}
