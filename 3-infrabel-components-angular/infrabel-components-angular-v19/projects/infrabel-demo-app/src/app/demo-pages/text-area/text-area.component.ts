import { Component } from '@angular/core';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-text-area',
  standalone: true,
  imports: [InputTextareaModule, DemoPageTitleComponent],
  templateUrl: './text-area.component.html',
  styleUrl: './text-area.component.scss',
})
export class TextAreaComponent {}

