import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { ChartModule } from 'primeng/chart';
import { primeNGModules } from '../../../../3-infrabel-components-angular/infrabel-components-angular-v17/projects/infrabel-demo-app/src/primeng-modules';
// import { EditorModule } from 'primeng/editor';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ...primeNGModules],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'infrabel-theme-primeng-v17';
  isLight = true;

  constructor(@Inject(DOCUMENT) private document: Document) {}
  switchTheme() {
    let themeLink = this.document.getElementById(
      'style-mode',
    ) as HTMLLinkElement;
    this.isLight = !this.isLight;
    if (themeLink.href.includes('light')) {
      themeLink.href = `infrabel-dark-mode.css`;
    } else {
      themeLink.href = `infrabel-light-mode.css`;
    }
  }
}

