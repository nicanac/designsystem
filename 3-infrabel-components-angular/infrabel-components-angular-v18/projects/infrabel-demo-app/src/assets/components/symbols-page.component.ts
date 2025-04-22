import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { SymbolComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { ShowSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-illustrative-icons',
  standalone: true,
  imports: [DemoPageTitleComponent, SymbolComponent, ShowSourceComponent],
  templateUrl: './symbols-page.component.html',
  styleUrl: './symbols-page.component.scss',
})
export class SymbolsPageComponent {}
