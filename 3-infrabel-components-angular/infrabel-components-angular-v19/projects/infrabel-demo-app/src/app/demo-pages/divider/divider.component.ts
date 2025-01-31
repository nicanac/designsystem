import { Component } from '@angular/core';
import { DividerModule } from 'primeng/divider';

/**
 * DividerComponent is very a component that adds a divider to the HTML page using
 * PrimeNG's DividerModule
 */
@Component({
  selector: 'demo-divider',
  standalone: true,
  imports: [DividerModule],
  templateUrl: './divider.component.html',
  styleUrl: './divider.component.scss',
})

export class DividerComponent {}
