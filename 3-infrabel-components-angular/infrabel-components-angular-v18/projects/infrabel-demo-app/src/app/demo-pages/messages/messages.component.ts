import { Component } from '@angular/core';
import {
  MessageComponent,
  MetaAction,
} from '../../../../../infrabel-components-angular/src/lib/message/message.component';
import { DemoPageSourceComponent } from '../../demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'messages',
  standalone: true,
  imports: [MessageComponent, MessageComponent, DemoPageSourceComponent],
  templateUrl: './messages.component.html',
  styleUrl: './messages.component.scss',
})
export class MessagesComponent {

  openAction: MetaAction = {
    label: 'Open',
    icon: 'fa fa-folder-open',
    iconPlacement: 'before',
    onClick: () => {
      console.log('Open clicked!');
      alert('Open action triggered');
    }
  };

  viewAction: MetaAction = {
    label: 'View Details',
    icon: 'fa fa-arrow-right',
    iconPlacement: 'after',
    onClick: () => {
      console.log('View details clicked!');
      alert('View details action triggered');
    }
  };

  retryAction: MetaAction = {
    label: 'Retry',
    onClick: () => {
      console.log('Retry clicked!');
      alert('Retry action triggered');
    }
  };

}
