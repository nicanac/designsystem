import { Component, Input, OnInit, inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { ChipModule } from 'primeng/chip';
import { HttpClient } from '@angular/common/http';
import { ComponentSourceService } from './source-code.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'inf-demo-page-source-component',
  standalone: true,
  imports: [CommonModule, AccordionModule, ChipModule],  // Import necessary modules
  template: `
    <p-accordion >
      <p-accordionTab *ngFor="let tab of tabs" header="{{tab.title}}">
        <ng-template pTemplate="header" >
          <p-chip label="{{tab.title}}"></p-chip>
        </ng-template>
        <pre class="overflow-scroll-x"><code >{{tab.content}}</code></pre>
      </p-accordionTab>
    </p-accordion>
  `,
  styleUrls: ['./demo-page-source.component.scss']
})
export class ShowSourceComponent implements OnInit {
  @Input() componentName!: string;  // Input to pass the component name
  tabs: { title: string, content: string }[] = [];

  private sourceService = inject(ComponentSourceService); // Inject service

  constructor(protected readonly route: ActivatedRoute) {}

  ngOnInit(): void {
console.log(this.componentName);

    this.componentName = <string>this.route.snapshot.data?.['fileName'];
    if (!this.componentName) {
      console.error('The componentName input is required.');
      return;
    }
console.log(this.componentName);

    const basePath = `assets/components/${this.componentName}`;

    // Fetch HTML code and process it to extract the desired div elements
    this.sourceService.getSource(`${basePath}.html`).subscribe((htmlCode: string) => {
    //   this.extractAndAppendHtml(htmlCode);
      this.appendTab('Html', htmlCode, 'language-html');
    });

    // Fetch TypeScript code and append it to the accordion
    this.sourceService.getSource(`${basePath}.ts`).subscribe((typescriptCode: string) => {
      this.appendTab('TypeScript', typescriptCode, 'language-typescript');
    });
  }

  private extractAndAppendHtml(htmlCode: string): void {
    // Create a temporary DOM element to parse the HTML content
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = htmlCode;

    // Select all div elements with the class 'section-box --transparent'
    const sectionBoxes = tempDiv.querySelectorAll('div.section-box.--transparent');

    // Extract inner HTML of each section-box and append it to the tabs
    sectionBoxes.forEach((box: HTMLElement, index: number) => {
      this.appendTab(`HTML Section ${index + 1}`, box.innerHTML, 'language-html');
    });
  }

  private appendTab(title: string, content: string, languageClass: string): void {
    // Push a new tab into the tabs array
    this.tabs.push({ title, content });
  }
}