import { Component, Inject, Renderer2 } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { primeNGModules } from '../primeng-modules';
import { ScrollDetectDirective } from '../../../infrabel-components-angular/src/public-api';

import { FormsModule } from '@angular/forms';
import * as lib from '../../../infrabel-components-angular/src/public-api';
import { DemoMenuComponent } from './demo-menu/demo-menu.component';
import { InfUtils } from '../../../infrabel-components-angular/src/public-api';
import { DOCUMENT } from '@angular/common';
import { ConfigService, Environment } from './services/config.service';
import { DomInjectorService } from './demo-page-source-component/inject-source.service';
export const envMapper = {
  [Environment.DEV]: lib.EnvironmentGroup.DEV,
  [Environment.INT]: lib.EnvironmentGroup.DEV,
  [Environment.DEG]: lib.EnvironmentGroup.DEV,
  [Environment.BLD]: lib.EnvironmentGroup.DEV,
  [Environment.TST]: lib.EnvironmentGroup.TST,
  [Environment.ACC]: lib.EnvironmentGroup.QAT,
  [Environment.PRE]: lib.EnvironmentGroup.PRE,
  [Environment.EVA]: lib.EnvironmentGroup.PRE,
  [Environment.EDU]: lib.EnvironmentGroup.PRE,
  [Environment.PRD]: lib.EnvironmentGroup.NONE,
};
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormsModule,
    ScrollDetectDirective,
    lib.EnvDirective,
    lib.LanguageSwitchComponent,
    lib.ThemeSwitchComponent,
    lib.AppnameLogoComponent,
    DemoMenuComponent,
    ...primeNGModules,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
  envGroup: lib.EnvironmentGroup;
  envName: Environment;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer: Renderer2,
    private config: ConfigService,
    private domInjector: DomInjectorService,
  ) {
    InfUtils.handleInputFocus(this.document, this.renderer);
    this.envName = this.config.envName;
    this.envGroup = envMapper[this.envName];
  }
  
}

