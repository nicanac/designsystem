import { Component } from '@angular/core';
import { InputSwitchModule } from 'primeng/inputswitch';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-input-switch',
  standalone: true,
  imports: [InputSwitchModule, DemoPageTitleComponent],
  templateUrl: './input-switch.component.html',
  styleUrl: './input-switch.component.scss',
})
export class InputSwitchComponent {}

