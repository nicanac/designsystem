import { Component, Input, SecurityContext } from '@angular/core';
import { PanelModule } from 'primeng/panel';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { NgClass } from '@angular/common';
@Component({
  selector: 'inf-data-tag',
  standalone: true,
  imports: [PanelModule, TagModule, CardModule, NgClass],
  templateUrl: './data-tag.component.html',
  styleUrl: './data-tag.component.scss',
})
export class DataTagComponent {
  @Input() icon = '';
  @Input() size: 'large' | 'small' = 'large'; 

  private _unsafeHtmlContent = '';
  sanitizedContent: SafeHtml | string = null;

  constructor(private sanitizer: DomSanitizer) {}

  @Input() set unsafeHtmlContent(value: string) {
    this._unsafeHtmlContent = value;
    this.sanitizedContent = this.sanitizeHtmlContent(value);
  }

  get unsafeHtmlContent(): string {
    return this._unsafeHtmlContent;
  }

  private sanitizeHtmlContent(value: string): string {
    return this.sanitizer.sanitize(SecurityContext.HTML, value) || '';
  }
}