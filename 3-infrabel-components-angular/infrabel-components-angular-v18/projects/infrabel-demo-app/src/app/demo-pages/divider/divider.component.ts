import { Component } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { ShowSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

/**
 * DividerComponent is very a component that adds a divider to the HTML page using
 * PrimeNG's DividerModule
 */

@Component({
  selector: 'demo-divider',
  standalone: true,
  imports: [DividerModule, ShowSourceComponent],
  templateUrl: './divider.component.html',
  styleUrl: './divider.component.scss',
})

export class DividerComponent {}
