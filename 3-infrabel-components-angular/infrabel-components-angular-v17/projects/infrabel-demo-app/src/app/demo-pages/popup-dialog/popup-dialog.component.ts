import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { PopupDialogSeverityDirective } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-popup-dialog',
  standalone: true,
  imports: [DialogModule, ButtonModule, PopupDialogSeverityDirective],
  templateUrl: './popup-dialog.component.html',
  styleUrl: './popup-dialog.component.scss',
})
export class PopupDialogComponent {
  withIconVisible = false;
  withoutIconVisible = false;
  withoutActionVisible = false;
  warningVisible = false;
  errorVisible = false;
}
