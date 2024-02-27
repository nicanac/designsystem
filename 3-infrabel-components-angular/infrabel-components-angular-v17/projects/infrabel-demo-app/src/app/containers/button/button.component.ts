import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { PageTitleComponent } from '../../page-title/page-title.component';

@Component({
  selector: 'demo-button',
  standalone: true,
  imports: [ButtonModule, PageTitleComponent],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {}

