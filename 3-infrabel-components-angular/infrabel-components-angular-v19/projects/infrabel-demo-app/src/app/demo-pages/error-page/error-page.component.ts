import { Component } from '@angular/core';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { Button } from 'primeng/button';
import {
  Error401PageComponent,
  Error404PageComponent,
  Error500PageComponent,
  Error504PageComponent,
  DefaultErrorPageComponent,
  InfErrorPageComponent,
} from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'error-page',
  standalone: true,
  imports: [
    DemoPageTitleComponent,
    Error401PageComponent,
    Error404PageComponent,
    Error500PageComponent,
    Error504PageComponent,
    DefaultErrorPageComponent,
    InfErrorPageComponent,
    Button,
  ],
  templateUrl: './error-page.component.html',
  styleUrl: './error-page.component.scss',
})
export class ErrorPageComponent {
  constructor() {
  }
}

