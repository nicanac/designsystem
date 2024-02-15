import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { primeNGModules } from '../../../../../../2-infrabel-theme-primeng/infrabel-theme-primeng-v17/src/primeng-modules';

import * as lib from '../../../infrabel-components-angular/src/public-api';
// import { ChartModule } from 'primeng/chart';
// import { EditorModule } from 'primeng/editor';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, lib.ExampleComponent, ...primeNGModules],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
}

