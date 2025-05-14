import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-email-template',
  standalone: true,
  imports: [DemoPageTitleComponent, DemoPageSourceComponent],
  templateUrl: './email-template.component.html',
  styleUrl: './email-template.component.scss',
})
export class EmailTemplateComponent {
  constructor() {}
}

