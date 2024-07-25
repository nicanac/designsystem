import { Component, Inject, Renderer2 } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarMenuComponent } from './menu/components/sidebar-menu/sidebar-menu.component';

import { InfUtils } from '@infrabel/infrabel-components-angular';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SidebarMenuComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'ds3-ng-quickstart';
  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
  ) {
    InfUtils.handleInputFocus(this.document, this.renderer);
  }
}

