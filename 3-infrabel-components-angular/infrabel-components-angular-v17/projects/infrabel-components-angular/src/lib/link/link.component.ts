import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, ContentChild, Input, TemplateRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'inf-link',
  standalone: true,
  imports: [NgClass, NgTemplateOutlet, TranslateModule, RouterLink],
  templateUrl: './link.component.html',
  styleUrl: './link.component.scss',
})
export class LinkComponent {
  @ContentChild('customTemplate') customTemplate: TemplateRef<any>;
  @Input()
  routerLink: string;
  @Input() url: string;
  @Input() ariaLabel: string;
  @Input() linkLabel: string;
  @Input() icon: string;
}
