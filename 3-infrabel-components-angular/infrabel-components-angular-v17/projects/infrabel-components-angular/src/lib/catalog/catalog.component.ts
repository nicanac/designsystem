import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TieredMenu, TieredMenuModule } from 'primeng/tieredmenu';
import { OverlayDirective } from '../overlay/overlay.directive';

@Component({
  selector: 'inf-catalog',
  standalone: true,
  imports: [ButtonModule, TieredMenuModule, OverlayDirective],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent extends TieredMenu {
  @Input({ required: true }) btnLabel: string;
  @Input() btnSmallLabel: string;
}
