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
import { Button } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { TabViewModule } from 'primeng/tabview';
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
    Button,
    ChipModule,
    Highlight,
    HighlightLineNumbers,
    ClipboardModule,
    TabViewModule,
    TranslocoDirective,
    ToastComponent,
  ], // Import necessary modules
  template: `
    <inf-toast />
    <ng-container *transloco="let t">
      <div *ngIf="this.onlyHTML" class="codesnippets-container">
        <div class="p-tabview p-component">
          <div class="p-tabview-nav-container">
            <div
              class="p-tabview-nav-content"
              data-pc-section="navcontent"
            >
              <ul
                role="tablist"
                class="p-tabview-nav"
                data-pc-section="nav"
              >
                <li
                  [ngClass]="{ 'p-highlight': isHtmlVisible }"
                  role="presentation"
                >
                  <a
                    role="tab"
                    (click)="toggleHtml()"
                    class="p-element p-ripple p-tabview-nav-link"
                    id="pn_id_83_header_action"
                    aria-controls="pn_id_83_content"
                    aria-selected="true"
                    tabindex="0"
                    aria-disabled="false"
                    data-pc-index="0"
                    data-pc-section="headeraction"
                  >
                    <span class="p-tabview-title">Html</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div
            *ngIf="isHtmlVisible"
            class="p-tabview-panels"
          >
            <div
              role="tabpanel"
              *ngFor="let tab of tabs"
              class="p-tabview-panel"
              id="pn_id_83_content"
              aria-hidden="false"
              aria-labelledby="pn_id_83_header_action"
              data-pc-name="tabpanel"
            >
              <p-button
                label="{{ t('infrabel.copy') }}"
                icon="far fa-copy"
                [link]="true"
                styleClass="p-button-link--clean"
                class="copy-button"
                (click)="copyCode(tab.content)"
              ></p-button>
              <pre>
                <code [highlight]="tab.content" class="overflow-scroll-x overflow-scroll-y"
              [language]="tab.type" 
              lineNumbers></code></pre>
            </div>
          </div>
        </div>

        
      </div>
      <div *ngIf="!this.onlyHTML" class="codesnippets-container">
      <p-tabView infTabView>
              <p-tabPanel *ngFor="let tab of tabs" header="{{ tab.title }}">
                <p-button label="{{ t('infrabel.copy') }}" icon="far fa-copy" [link]="true" styleClass="p-button-link--clean" class="copy-button" (click)="copyCode(tab.content)"></p-button>
              <pre>
                <code [highlight]="tab.content" class="overflow-scroll-x overflow-scroll-y"
              [language]="tab.type" 
              lineNumbers></code></pre>
            </p-tabPanel>
          </p-tabView>
      </div>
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
  isHtmlVisible = false;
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

  toggleHtml() {
    this.isHtmlVisible = !this.isHtmlVisible;
  }

  copyCode(content: string) {
    if (this.clipboard.copy(content)) {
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
