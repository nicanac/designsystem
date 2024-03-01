import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-button',
  standalone: true,
  imports: [ButtonModule, DemoPageTitleComponent],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {}

