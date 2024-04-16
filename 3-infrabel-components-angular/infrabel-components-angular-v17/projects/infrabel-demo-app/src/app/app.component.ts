import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { primeNGModules } from '../primeng-modules';

import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import * as lib from '../../../infrabel-components-angular/src/public-api';
import { DemoMenuComponent } from './demo-menu/demo-menu.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormsModule,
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
}

