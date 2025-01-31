import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-email-template',
  standalone: true,
  imports: [DemoPageTitleComponent],
  templateUrl: './email-template.component.html',
  styleUrl: './email-template.component.scss',
})
export class EmailTemplateComponent {
  constructor() {}
}

