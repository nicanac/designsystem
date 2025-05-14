import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { PopupDialogSeverityDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-popup-dialog',
  standalone: true,
  imports: [DialogModule, Button, PopupDialogSeverityDirective, DemoPageSourceComponent],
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

