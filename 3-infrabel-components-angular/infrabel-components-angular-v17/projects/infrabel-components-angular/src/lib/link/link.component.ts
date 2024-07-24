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

/**
 * Represents a link component.
 */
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
  /**
   * The optional custom template for the link component.
   */
  @ContentChild('customTemplate') customTemplate: TemplateRef<any>;

  /**
   * The ARIA label for the link component (if no label is provided).
   */
  @Input() ariaLabel: string;

  /**
   * The label for the link component.
   */
  @Input() linkLabel: string;

  /**
   * The icon for the link component.
   */
  @Input() icon: string;

  /**
   * Specifies whether the link component should be displayed as a button.
   */
  @Input() buttonText: boolean;

  /**
   * Specifies whether the link component should be outlined.
   */
  @Input() outlined: boolean;

  /**
   * The CSS class for the link component.
   */
  @Input() styleClass: string;

  /**
   * The position of the icon in the link component.
   */
  @Input() iconPos: 'left' | 'right' = 'left';

  /**
   * Specifies whether the link component should be displayed as a button.
   */
  @Input({ transform: booleanAttribute }) displayAsButton: boolean;

  /**
   * The event emitted when the link component is clicked.
   */
  @Output() onClick: EventEmitter<MouseEvent> = new EventEmitter();

  /**
   * The router link for the link component (automatically computed from the url param).
   */
  routerLink: string;

  private window: Window;
  private _url: string;

  constructor(@Inject(DOCUMENT) private doc: any) {
    this.window = document.defaultView;
  }

  /**
   * Gets the URL of the link component.
   * @returns The URL of the link component.
   */
  get url() {
    return this._url;
  }

  /**
   * Sets the URL of the link component.
   */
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
