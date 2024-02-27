import { Component } from '@angular/core';
import { InputSwitchModule } from 'primeng/inputswitch';
import { PageTitleComponent } from '../../page-title/page-title.component';

@Component({
  selector: 'demo-input-switch',
  standalone: true,
  imports: [InputSwitchModule, PageTitleComponent],
  templateUrl: './input-switch.component.html',
  styleUrl: './input-switch.component.scss',
})
export class InputSwitchComponent {}

