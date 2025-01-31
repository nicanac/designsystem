import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-link-button',
  standalone: true,
  imports: [Button, DemoPageTitleComponent],
  templateUrl: './link-button.component.html',
  styleUrl: './link-button.component.scss',
})
export class LinkButtonComponent {}

