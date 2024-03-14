import { Component } from '@angular/core';
import { DividerModule } from 'primeng/divider';


@Component({
  selector: 'demo-dropdown',
  standalone: true,
  imports: [DividerModule],
  templateUrl: './divider.component.html',
  styleUrl: './divider.component.scss',
})

export class DividerComponent {}
