import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'demo-popup-dialog',
  standalone: true,
  imports: [DialogModule, ButtonModule],
  templateUrl: './popup-dialog.component.html',
  styleUrl: './popup-dialog.component.scss',
})
export class PopupDialogComponent {
  visible = false;
}
