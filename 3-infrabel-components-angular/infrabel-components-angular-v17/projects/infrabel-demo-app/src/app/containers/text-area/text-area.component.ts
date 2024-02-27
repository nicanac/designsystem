import { Component } from '@angular/core';
import { PageTitleComponent } from '../../page-title/page-title.component';

@Component({
  selector: 'demo-text-area',
  standalone: true,
  imports: [PageTitleComponent],
  templateUrl: './text-area.component.html',
  styleUrl: './text-area.component.scss',
})
export class TextAreaComponent {}

