import { Component, computed, inject } from '@angular/core';
import { ConfigService } from '../../services';
import { NgTemplateOutlet } from '@angular/common';
import { TranslocoDirective } from '@jsverse/transloco';
interface FooterLink {
  label: string;
  link?: string;
}
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [NgTemplateOutlet, TranslocoDirective],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  legals: FooterLink[] = [
    {
      label: 'footer.accessibilityText',
      link: 'footer.accessibilityLink',
    },
    {
      label: 'footer.legalText',
      link: 'footer.legalLink',
    },
    {
      label: 'footer.privacyText',
      link: 'footer.privacyLink',
    },
    {
      label: 'footer.cookiesText',
      link: 'footer.cookiesLink',
    },
    {
      label: 'footer.helpText',
      link: 'footer.helpLink',
    },
  ];

  generals = computed<FooterLink[]>(() => [
    { label: `© ${new Date().getFullYear()} Infrabel` },
    {
      label: `${this.configService.envName} v${this.configService.appVersion}`,
    },
  ]);
  private configService = inject(ConfigService);
}
