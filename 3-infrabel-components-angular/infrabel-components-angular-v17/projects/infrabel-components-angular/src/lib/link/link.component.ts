import { DOCUMENT, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ContentChild,
  EventEmitter,
  Inject,
  Input,
  Output,
  TemplateRef,
  booleanAttribute,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  selector: 'inf-link',
  standalone: true,
  imports: [
    NgClass,
    NgTemplateOutlet,
    TranslocoDirective,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './link.component.html',
  styleUrl: './link.component.scss',
})
export class LinkComponent {
  @ContentChild('customTemplate') customTemplate: TemplateRef<any>;

  @Input() ariaLabel: string;
  @Input() linkLabel: string;
  @Input() icon: string;
  @Input() buttonText: boolean;
  @Input() outlined: boolean;
  @Input() styleClass: string;
  @Input() iconPos: 'left' | 'right' = 'left';
  @Input({ transform: booleanAttribute }) displayAsButton: boolean;

  @Output() onClick: EventEmitter<MouseEvent> = new EventEmitter();

  routerLink: string;

  private window: Window;
  private _url: string;
  constructor(@Inject(DOCUMENT) private doc: any) {
    this.window = document.defaultView;
  }

  get url() {
    return this._url;
  }
  @Input() set url(val: string) {
    if (!val) {
      console.error('Please add an url parameter to the link component');
      return;
    }
    if (!val.includes('http')) {
      this.routerLink = val;
      return;
    }
    if (val.includes(this.window.location.host)) {
      console.error('Internal links should be written as routerLinks');
      return;
    }
    this._url = val;
  }
}
