import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { PageTitleComponent } from '../../page-title/page-title.component';

@Component({
  selector: 'demo-input-text',
  standalone: true,
  imports: [InputTextModule, PageTitleComponent],
  templateUrl: './input-text.component.html',
  styleUrl: './input-text.component.scss',
})
export class InputTextComponent {}

