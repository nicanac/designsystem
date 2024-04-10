import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Menu, MenuModule } from 'primeng/menu';
import { PositionDirective } from '../position/position.directive';

@Component({
  selector: 'inf-catalog',
  standalone: true,
  imports: [CommonModule, ButtonModule, MenuModule, PositionDirective],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent extends Menu {
  @Input({ required: true }) btnLabel: string;
  @Input() btnSmallLabel: string;
}
