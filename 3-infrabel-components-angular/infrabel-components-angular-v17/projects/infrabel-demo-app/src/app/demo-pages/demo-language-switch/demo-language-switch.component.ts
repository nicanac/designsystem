import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageSwitchComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'demo-language-switch',
  standalone: true,
  imports: [LanguageSwitchComponent, DemoPageTitleComponent, TranslateModule],
  templateUrl: './demo-language-switch.component.html',
  styleUrl: './demo-language-switch.component.scss',
})
export class DemoLanguageSwitchComponent {}
