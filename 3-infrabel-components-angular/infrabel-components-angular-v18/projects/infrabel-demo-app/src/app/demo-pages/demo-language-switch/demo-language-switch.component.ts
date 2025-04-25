import { Component } from '@angular/core';
import { LanguageSwitchComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-language-switch',
  standalone: true,
  imports: [LanguageSwitchComponent, DemoPageTitleComponent, DemoPageSourceComponent],
  templateUrl: './demo-language-switch.component.html',
  styleUrl: './demo-language-switch.component.scss',
})
export class DemoLanguageSwitchComponent {}
