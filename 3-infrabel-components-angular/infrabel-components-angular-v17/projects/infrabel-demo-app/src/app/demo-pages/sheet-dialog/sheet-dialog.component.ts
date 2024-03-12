import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { SidebarModule } from 'primeng/sidebar';

@Component({
  selector: 'demo-sheet-dialog',
  standalone: true,
  imports: [SidebarModule, ButtonModule],
  templateUrl: './sheet-dialog.component.html',
  styleUrl: './sheet-dialog.component.scss',
})
export class SheetDialogComponent {
  sidebarVisible = false;
}
