import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Menu, MenuModule } from 'primeng/menu';

@Component({
  selector: 'inf-catalog',
  standalone: true,
  imports: [CommonModule, MenuModule, ButtonModule],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
})
export class CatalogComponent extends Menu {
  @Input({ required: true }) btnLabel: string;
  @Input() btnSmallLabel: string;
}
