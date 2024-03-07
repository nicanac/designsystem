import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { PopupDialogWarningDirective } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-popup-dialog',
  standalone: true,
  imports: [DialogModule, ButtonModule, PopupDialogWarningDirective],
  templateUrl: './popup-dialog.component.html',
  styleUrl: './popup-dialog.component.scss',
})
export class PopupDialogComponent {
  withIconVisible = false;
  withoutIconVisible = false;
  withoutActionVisible = false;
  warningColorVisible = false;
}
