import { Component } from '@angular/core';
import { InputSwitchModule } from 'primeng/inputswitch';
import { LabelTextDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { FormsModule } from '@angular/forms';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-input-switch',
  standalone: true,
  imports: [InputSwitchModule, LabelTextDirective, DemoPageTitleComponent, FormsModule, DemoPageSourceComponent],
  templateUrl: './input-switch.component.html',
  styleUrl: './input-switch.component.scss',
})
export class InputSwitchComponent {
  valueExemple1 = true;
  valueExemple2 = true;
  valueExemple3 = true;
  valueExemple4 = false;
  valueExemple5 = false;
  valueExemple6 = false;
}

