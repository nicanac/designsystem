import { LinkComponent } from './../../../../../../../infrabel-components-angular/src/lib/link/link.component';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import {
  Notification,
  PushNotificationsComponent,
} from '../../../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'notifications-template',
  standalone: true,
  templateUrl: './notifications-template.component.html',
  styles: '',
  imports: [
    InputNumberModule,
    ButtonModule,
    FormsModule,
    LinkComponent,
    TranslateModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationsTemplateComponent {
  @Input() notifications: Notification[];
  @Input() notificationsComponent: PushNotificationsComponent;
}
