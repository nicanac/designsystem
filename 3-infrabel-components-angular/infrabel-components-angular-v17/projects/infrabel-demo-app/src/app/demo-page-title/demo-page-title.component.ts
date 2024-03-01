import { CommonModule } from '@angular/common';
import { Component, Input, booleanAttribute } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'demo-page-title',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './demo-page-title.component.html',
  styleUrl: './demo-page-title.component.scss',
})
export class DemoPageTitleComponent {
  @Input({ transform: booleanAttribute }) subtitle = false;
  pageTitle: string;
  constructor(protected readonly route: ActivatedRoute) {
    this.pageTitle = <string>this.route.snapshot.routeConfig?.title;
  }
}

