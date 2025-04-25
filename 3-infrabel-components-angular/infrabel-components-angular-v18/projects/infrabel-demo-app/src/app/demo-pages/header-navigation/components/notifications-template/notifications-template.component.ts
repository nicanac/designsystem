import { LinkComponent } from './../../../../../../../infrabel-components-angular/src/lib/link/link.component';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import {
  Notification,
  PushNotificationsComponent,
} from '../../../../../../../infrabel-components-angular/src/public-api';
import { TranslocoDirective } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'notifications-template',
  standalone: true,
  templateUrl: './notifications-template.component.html',
  styles: '',
  imports: [
    InputNumberModule,
    Button,
    FormsModule,
    LinkComponent,
    TranslocoDirective,
    DemoPageSourceComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationsTemplateComponent {
  @Input() notifications: Notification[];
  @Input() notificationsComponent: PushNotificationsComponent;
}
