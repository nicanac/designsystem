import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TieredMenu, TieredMenuModule } from 'primeng/tieredmenu';
import { PositionDirective } from '../position/position.directive';

@Component({
  selector: 'inf-catalog',
  standalone: true,
  imports: [ ButtonModule, TieredMenuModule, PositionDirective],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent extends TieredMenu {
  @Input({ required: true }) btnLabel: string;
  @Input() btnSmallLabel: string;
}
