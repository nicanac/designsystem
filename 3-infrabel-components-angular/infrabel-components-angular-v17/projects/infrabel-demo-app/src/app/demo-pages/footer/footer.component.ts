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
  legals: FooterLink[] = [{ label: 'Accessibility', link: "accessibility" },{ label: 'Legal Notice', link: "legal" }, { label: 'Privacy', link: "privacy" }, { label: 'Cookies', link: "Cookies" }, { label: 'Help', link: "help" }];
  generals: FooterLink[] = [{ label: '© Infrabel 2023' }, { label: 'Service catalog', link: "service-catalog" }, { label: '20230525.1' }]
  constructor() {
  }

}
