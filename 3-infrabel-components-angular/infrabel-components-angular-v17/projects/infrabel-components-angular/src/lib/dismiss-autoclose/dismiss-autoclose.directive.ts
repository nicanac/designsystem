import { Directive, HostListener, Input } from '@angular/core';
import { TieredMenu } from 'primeng/tieredmenu';

@Directive({
  selector: '[infDismissAutoClose]',
  standalone: true,
})
export class DismissAutoCloseDirective {
  private _menu: TieredMenu;

  @Input({ alias: 'infDismissAutoClose', required: true }) set menu(
    val: TieredMenu,
  ) {
    this._menu = val;
    this._menu.onOverlayClick = () => {
      this._menu.popup = true;
    };
  }

  @HostListener('click') onClick() {
    this._menu.popup = false;
  }
}

