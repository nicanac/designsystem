import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { LabelTextDirective } from '../../../../../infrabel-components-angular/src/public-api';
import { PageTitleComponent } from '../../page-title/page-title.component';

@Component({
  selector: 'demo-input-labeled',
  standalone: true,
  imports: [InputTextModule, LabelTextDirective, PageTitleComponent],
  templateUrl: './input-labeled.component.html',
  styleUrl: './input-labeled.component.scss',
})
export class InputLabeledComponent {}

