import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { NgTemplateOutlet } from '@angular/common';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';


interface FooterLink {
  link?: string;
  label: string;
}


@Component({
  selector: 'demo-footer',
  standalone: true,
  imports: [FormsModule, DemoPageTitleComponent, NgTemplateOutlet, DemoPageSourceComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  /**
 * An array of legal links to be displayed in the footer.
 */
  legals: FooterLink[] = [
    { label: 'Accessibility', link: 'https://infrabel.be' },
    { label: 'Legal Notice', link: 'https://infrabel.be' },
    { label: 'Privacy', link: 'https://infrabel.be' },
    { label: 'Cookies', link: 'https://infrabel.be' },
    { label: 'Help', link: 'https://infrabel.be' },
  ];
  /**
 * An array of general links to be displayed in the footer.
 */
  generals: FooterLink[] = [
    { label: '© Infrabel 2024' },
    { label: 'Service catalog', link: 'https://infrabel.be' },
    { label: '20230525.1' },
  ];
  /**
 * Constructs a new instance of the FooterComponent.
 */
  constructor() { }
}

