import { PositionDirective } from './../position/position.directive';
import { Component, ViewChild } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';

@Component({
  selector: 'inf-shopping-basket-dropdown',
  standalone: true,
  imports: [
    ButtonModule,
    PositionDirective,
    OverlayPanelModule,
    TranslateModule,
  ],
  templateUrl: './shopping-basket-dropdown.component.html',
  styleUrl: './shopping-basket-dropdown.component.scss',
})
export class ShoppingBasketDropdownComponent extends OverlayPanel {
  @ViewChild('overlay')
  overlay: OverlayPanel;
  override show(event: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    this.overlay?.show(event, target);
  }
  override hide() {
    this.overlay?.hide();
  }
  override toggle(event: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    this.overlay?.toggle(event, target);
  }
}
