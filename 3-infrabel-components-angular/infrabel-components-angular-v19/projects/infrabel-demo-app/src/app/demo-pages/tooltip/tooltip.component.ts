import { Component } from '@angular/core';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ButtonDirective } from 'primeng/button';

import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'tooltip',
  standalone: true,
  imports: [
    AutoCompleteModule,
    ButtonDirective,
    DemoPageTitleComponent,
    TooltipModule,
  ],
  templateUrl: './tooltip.component.html',
  styleUrl: './tooltip.component.scss',
})
export class TooltipComponent {}

