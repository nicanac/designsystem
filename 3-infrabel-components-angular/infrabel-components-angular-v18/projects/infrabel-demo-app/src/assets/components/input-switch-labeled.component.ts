import { Component } from '@angular/core';
import { InputSwitchModule } from 'primeng/inputswitch';
import { LabelTextDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-input-switch-labeled',
  standalone: true,
  imports: [InputSwitchModule, LabelTextDirective, DemoPageTitleComponent, DemoPageSourceComponent],
  templateUrl: './input-switch-labeled.component.html',
  styleUrl: './input-switch-labeled.component.scss',
})
export class InputSwitchLabeledComponent {}

