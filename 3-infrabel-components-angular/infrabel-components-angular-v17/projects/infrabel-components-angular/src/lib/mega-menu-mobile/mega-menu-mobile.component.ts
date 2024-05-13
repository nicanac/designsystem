import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InfMegaMenuItem } from '../mega-menu/mega-menu.component';
import { AccordionModule } from 'primeng/accordion';
import { LinkComponent } from '../link/link.component';
import { NgTemplateOutlet } from '@angular/common';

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

  private _model: InfMegaMenuItem[];
  get model(): InfMegaMenuItem[] {
    return this._model;
  }
  @Input() set model(value: InfMegaMenuItem[]) {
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
