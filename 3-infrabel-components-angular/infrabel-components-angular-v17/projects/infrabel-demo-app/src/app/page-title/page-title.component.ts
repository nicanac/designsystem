import { CommonModule } from '@angular/common';
import { Component, Input, booleanAttribute } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'page-title',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-title.component.html',
  styleUrl: './page-title.component.scss',
})
export class PageTitleComponent {
  @Input({ transform: booleanAttribute }) subtitle = false;
  pageTitle: string;
  constructor(protected readonly route: ActivatedRoute) {
    this.pageTitle = <string>this.route.snapshot.routeConfig?.title;
  }
}

