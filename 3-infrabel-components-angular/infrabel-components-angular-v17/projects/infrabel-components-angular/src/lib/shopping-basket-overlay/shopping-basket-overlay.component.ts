import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { InfBadgeDirective } from '../badge/badge.directive';
import { OverlayPanelWrapperBaseComponent } from '../overlay-panel-wrapper-base/overlay-panel-wrapper-base.component';
import { PositionDirective } from '../position/position.directive';

@Component({
  selector: 'inf-shopping-basket-dropdown',
  standalone: true,
  imports: [
    BadgeModule,
    ButtonModule,
    InfBadgeDirective,
    PositionDirective,
    OverlayPanelModule,
    TranslateModule,
  ],
  templateUrl: './shopping-basket-overlay.component.html',
  styleUrl: './shopping-basket-overlay.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShoppingBasketOverlayComponent extends OverlayPanelWrapperBaseComponent {
  @Input({ required: true }) items: any[];
}
