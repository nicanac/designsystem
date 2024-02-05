import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import * as lib from '../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, lib.ExampleComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
}
