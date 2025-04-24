import { ChangeDetectorRef, Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { ChipModule } from 'primeng/chip';
import { ComponentSourceService } from './source-code.service';
import { ActivatedRoute } from '@angular/router';
import { Highlight } from 'ngx-highlightjs';
import { HighlightLineNumbers } from 'ngx-highlightjs/line-numbers';
import 'highlight.js/styles/androidstudio.min.css';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'inf-demo-page-source-component',
  standalone: true,
  imports: [CommonModule, AccordionModule, ChipModule, Highlight, HighlightLineNumbers],  // Import necessary modules
  template: `
    <p-accordion >
      <p-accordionTab *ngFor="let tab of tabs" header="{{tab.title}}">
        <ng-template pTemplate="header" >
          <p-chip label="{{tab.title}}"></p-chip>
        </ng-template>
        <pre class="overflow-scroll-x"><code [highlight]="tab.content"
        [language]="tab.type" 
        lineNumbers></code></pre>
      </p-accordionTab>
    </p-accordion>
  `,
  styleUrls: ['./demo-page-source.component.scss']
})
export class ShowSourceComponent implements OnInit {
  // Input to pass the component name
  @Input() componentName!: string;
  @Input() code!: string;
  @Input() onlyHTML!: boolean;

  tabs: { title: string, content: string, type: string }[] = [];
  protected readonly route = inject(ActivatedRoute);
  // Inject service
  private sourceService = inject(ComponentSourceService);
  private cdr = inject(ChangeDetectorRef);
  constructor() { }
  ngOnInit(): void {
    if (this.onlyHTML) {
      this.codeFromInput();
      return;
    }
    this.getCodeFromFile();
  }
  private getCodeFromFile() {
    // Determine the component name
    const name = this.componentName ?? this.route.snapshot.data?.['fileName'];
    if (!name) return console.error('The componentName input is required.');
    // Construct base path to source
    const basePath = `assets/components/${name}`;
    // Fetch both HTML and TypeScript files in parallel
    forkJoin({
      html: this.sourceService.getSource(`${basePath}.html`),
      ts: this.sourceService.getSource(`${basePath}.ts`)
    }).subscribe(({ html, ts }) => {
      this.tabs = [
        { title: 'Html', content: html, type: 'html' },
        { title: 'TypeScript', content: ts, type: 'ts' }
      ];
      // check for changes
      this.cdr.markForCheck();
    });
  }
  private codeFromInput() {
    this.tabs = [
      { title: 'Html', content: this.code, type: 'html' },
    ];
    this.cdr.markForCheck();
  }
}