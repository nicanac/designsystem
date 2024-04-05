import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

interface FooterLink {
  link?: string;
  label: string;
}

@Component({
  selector: 'demo-footer',
  standalone: true,
  imports: [FormsModule, CommonModule, DemoPageTitleComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})

export class FooterComponent {
  legals: FooterLink[] = [{ label: 'Accessibility', link: 'javascript:void(0);' },{ label: 'Legal Notice', link: "javascript:void(0);" }, { label: 'Privacy', link: "javascript:void(0);" }, { label: 'Cookies', link: "javascript:void(0);" }, { label: 'Help', link: "javascript:void(0);" }];
  generals: FooterLink[] = [{ label: '© Infrabel 2023' }, { label: 'Service catalog', link: "javascript:void(0);" }, { label: '20230525.1' }]
  constructor() {
  }

}
