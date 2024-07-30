import { Component, inject, Renderer2 } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { InfUtils } from '@infrabel/infrabel-components-angular';
import { DOCUMENT } from '@angular/common';
import { FooterComponent, SideNavComponent } from './core/components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FooterComponent, SideNavComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'ds3-ng-quickstart';
  private document = inject(DOCUMENT);
  private renderer = inject(Renderer2);
  constructor() {
    InfUtils.handleInputFocus(this.document, this.renderer);
  }
}

