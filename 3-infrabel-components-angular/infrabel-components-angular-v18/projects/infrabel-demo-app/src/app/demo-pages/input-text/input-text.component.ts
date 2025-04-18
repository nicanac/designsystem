import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { ShowSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-input-text',
  standalone: true,
  imports: [InputTextModule, DemoPageTitleComponent, ShowSourceComponent],
  templateUrl: './input-text.component.html',
  styleUrl: './input-text.component.scss',
})
export class InputTextComponent {}

