import { Component, EventEmitter, Input, Output } from '@angular/core';

import { AccordionModule } from 'primeng/accordion';
import { LinkComponent } from '../link/link.component';
import { NgTemplateOutlet } from '@angular/common';
import { InfMenuItem } from '../mega-menu/mega-menu.component';

@Component({
  selector: 'inf-mega-menu-mobile',
  standalone: true,
  imports: [AccordionModule, LinkComponent, NgTemplateOutlet],
  templateUrl: './mega-menu-mobile.component.html',
  styleUrl: './mega-menu-mobile.component.scss',
})
export class MegaMenuMobileComponent {
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter();
  reinit = true;

  private _model: InfMenuItem[];
  get model(): InfMenuItem[] {
    return this._model;
  }
  @Input() set model(value: InfMenuItem[]) {
    if (!value || !value.length) return;
    value.forEach(
      (menuItem) =>
        (menuItem.id = menuItem.id || Math.random().toString(36).substring(2)),
    );
    this._model = value;
  }
  @Input() set visible(val: boolean) {
    // Bug in Angular nested animations: we have to reinit the nested element because it inherits void & visible
    if (!val) {
      this.reinit = false;
      setTimeout(() => {
        this.reinit = true;
      });
    }
  }

  closeSidebar() {
    this.visibleChange.emit(false);
  }
}
