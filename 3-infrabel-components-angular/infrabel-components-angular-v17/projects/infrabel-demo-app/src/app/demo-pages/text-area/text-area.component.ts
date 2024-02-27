import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-text-area',
  standalone: true,
  imports: [DemoPageTitleComponent],
  templateUrl: './text-area.component.html',
  styleUrl: './text-area.component.scss',
})
export class TextAreaComponent {}

