import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-link-button',
  standalone: true,
  imports: [ButtonModule, DemoPageTitleComponent],
  templateUrl: './link-button.component.html',
  styleUrl: './link-button.component.scss'
})
export class LinkButtonComponent {

}
