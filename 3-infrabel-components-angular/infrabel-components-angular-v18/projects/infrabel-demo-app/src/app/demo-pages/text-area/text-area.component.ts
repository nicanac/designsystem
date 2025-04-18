import { Component } from '@angular/core';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { ShowSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-text-area',
  standalone: true,
  imports: [InputTextareaModule, DemoPageTitleComponent, ShowSourceComponent],
  templateUrl: './text-area.component.html',
  styleUrl: './text-area.component.scss',
})
export class TextAreaComponent {}

