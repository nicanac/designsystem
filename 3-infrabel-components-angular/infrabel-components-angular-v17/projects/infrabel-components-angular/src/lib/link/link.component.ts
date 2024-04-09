import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'inf-link',
  standalone: true,
  imports: [NgClass, TranslateModule, RouterLink],
  templateUrl: './link.component.html',
  styleUrl: './link.component.scss',
})
export class LinkComponent {
  @Input() routerLink: string;
  @Input() url: string;
  @Input() ariaLabel: string;
  @Input() linkLabel: string;
  @Input() icon: string;
}
