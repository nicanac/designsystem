import { Component, Inject, Renderer2 } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { primeNGModules } from '../primeng-modules';

import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import * as lib from '../../../infrabel-components-angular/src/public-api';
import { DemoMenuComponent } from './demo-menu/demo-menu.component';
import {
  ConfigService,
  Environment,
  InfUtils,
} from '../../../infrabel-components-angular/src/public-api';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormsModule,
    lib.EnvDirective,
    lib.LanguageSwitchComponent,
    lib.ThemeSwitchComponent,
    lib.AppnameLogoComponent,
    lib.SwipeComponent,
    DemoMenuComponent,
    ...primeNGModules,
    TranslateModule,
  ],
  providers: [TranslateService],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
  envName: Environment;
  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
    private config: ConfigService,
  ) {
    this.envName = this.config.envName;
    InfUtils.handleInputFocus(this.document, this.renderer);
  }
}

