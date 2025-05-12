import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnInit,
  ViewChild,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { ChipModule } from 'primeng/chip';
import { SourceCodeService } from './source-code.service';
import { ActivatedRoute } from '@angular/router';
import { Highlight } from 'ngx-highlightjs';
import { HighlightLineNumbers } from 'ngx-highlightjs/line-numbers';
import 'highlight.js/styles/androidstudio.min.css';
import { forkJoin } from 'rxjs';
import { ClipboardModule, Clipboard } from '@angular/cdk/clipboard';
import { TranslocoDirective } from '@jsverse/transloco';
import {
  ToastComponent,
  ToastSeverity,
} from '../../../../infrabel-components-angular/src/public-api';
@Component({
  selector: 'inf-demo-page-source-component',
  standalone: true,
  imports: [
    CommonModule,
    AccordionModule,
    ChipModule,
    Highlight,
    HighlightLineNumbers,
    ClipboardModule,
    TranslocoDirective,
    ToastComponent,
  ], // Import necessary modules
  template: `
    <inf-toast />
    <ng-container *transloco="let t">
      <p-accordion>
        <p-accordionTab
          *ngFor="let tab of tabs"
          header="{{ tab.title }}"
        >
          <ng-template pTemplate="header">
            <p-chip label="{{ tab.title }}"></p-chip>
          </ng-template>
          <button
            class="copy-button"
            (click)="copyCode(tab.content)"
          >
            {{ t('infrabel.copyToClipoard') }}
          </button>
          <pre class="overflow-scroll-x"><code [highlight]="tab.content"
        [language]="tab.type" 
        lineNumbers></code></pre>
        </p-accordionTab>
      </p-accordion>
    </ng-container>
  `,
  styleUrls: ['./demo-page-source.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DemoPageSourceComponent implements OnInit {
  // Input to pass the component name
  @Input() componentName: string;
  @Input() code: string;
  @Input() onlyHTML: boolean;
  @ViewChild(ToastComponent) toaster: ToastComponent;

  toastSeverity = ToastSeverity;
  tabs: { title: string; content: string; type: string }[] = [];
  protected readonly route = inject(ActivatedRoute);
  // Inject service
  private sourceService = inject(SourceCodeService);
  private cdr = inject(ChangeDetectorRef);
  private clipboard = inject(Clipboard);
  constructor() {}
  ngOnInit(): void {
    if (this.onlyHTML) {
      this.codeFromInput();
      return;
    }
    this.getCodeFromFile();
  }
  copyCode(content: string) {
    if (this.clipboard.copy(content)) {
      console.log('Copied!');
      this.toaster.add(
        this.toastSeverity.SUCCESS,
        'Copied!',
        'The code has been copied to the clipboard.',
      );
    } else {
      console.warn('Failed to copy.');
    }
  }
  private getCodeFromFile() {
    // Determine the component name
    const name = this.componentName ?? this.route.snapshot.data?.['fileName'];
    if (!name) return console.error('The componentName input is required.');
    // Construct base path to source
    // Fetch both HTML and TypeScript files in parallel
    forkJoin({
      html: this.sourceService.getSource(`${name}.html`),
      ts: this.sourceService.getSource(`${name}.ts`),
    }).subscribe({
      next: ({ html, ts }) => {
        this.tabs = [
          {
            title: 'Html',
            content: this.removeEmptyLines(html),
            type: 'html',
          },
          {
            title: 'TypeScript',
            content: this.removeEmptyLines(ts),
            type: 'ts',
          },
        ];
        // check for changes
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Failed to load sources:', err);
        this.tabs = [
          {
            title: 'Error',
            content: 'Unable to load source files.',
            type: 'text',
          },
        ];
        this.cdr.markForCheck();
      },
    });
  }
  private codeFromInput() {
    this.tabs = [
      {
        title: 'Html',
        content: this.removeEmptyLines(this.code),
        type: 'html',
      },
    ];
    this.cdr.markForCheck();
  }
  private removeEmptyLines(str: string): string {
    return str.replace(/^\s*\n/gm, '').replace(/\n\s*$/g, '');
  }
}
