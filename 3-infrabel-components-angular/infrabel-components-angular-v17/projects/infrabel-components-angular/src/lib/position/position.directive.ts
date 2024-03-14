import { Directive, EventEmitter, Input, Renderer2 } from '@angular/core';
import { MultiSelect } from 'primeng/multiselect';
import { tap } from 'rxjs';
import { InfUtils } from '../inf-utils';
import { TieredMenu } from 'primeng/tieredmenu';
import { Dropdown } from 'primeng/dropdown';

@Directive({
  selector: '[infPosition]',
  standalone: true,
})
export class PositionDirective {
  private destroy$ = InfUtils.destroy();
  private _host: any;
  private el: HTMLElement;
  private triggerEl: HTMLElement;
  private triggerEvent: EventEmitter<any>;
  constructor(private renderer: Renderer2) {}
  get host() {
    return this._host;
  }

  @Input() set infPositionFrom(val: any) {
    this.triggerEl = val.el?.nativeElement || val;
  }

  @Input({ alias: 'infPosition', required: true }) set host(val: any) {
    if (!val) return;
    this._host = val;
    this.el = this._host.el.nativeElement;
    this.triggerEvent = this.host.onShow;
    if (this.host instanceof Dropdown) {
      this.handleDropDown();
      return;
    }
    if (this.host instanceof MultiSelect) {
      this.handleMultiSelect();
      return;
    }
    if (this.host instanceof TieredMenu) {
      setTimeout(() => {
        if (!this.triggerEl)
          console.error(
            'please add the parameter [infPositionFrom] in order to position the menu relative to its trigger',
          );
        this.handleTieredMenu();
      });
    }
  }
  private handleDropDown() {
    this.subscribeToShowEvent(() => this.addClassToDropdown());
  }
  private handleMultiSelect() {
    this.triggerEvent = this.host.onPanelShow;
    this.subscribeToShowEvent(() => this.addClassToDropdown());
  }
  private handleTieredMenu() {
    this.subscribeToShowEvent(() => this.addClassToTieredMenu());
  }

  private subscribeToShowEvent(callBackFn: () => void) {
    this.triggerEvent.pipe(this.destroy$(), tap(callBackFn)).subscribe();
  }

  private addClassToDropdown() {
    const overlay: Element = this.el.querySelector('.p-overlay');
    const cls =
      parseInt((<HTMLElement>overlay).style.top.replace('px', '')) < 0
        ? 'inf-position--top'
        : 'inf-position--bottom';

    this.renderer.addClass(overlay, cls);
  }

  private addClassToTieredMenu() {
    let cls = '';
    const overlay: Element = this.el.querySelector('.p-tieredmenu-overlay');
    const refData = this.triggerEl.getBoundingClientRect();
    const overlayData = overlay.getBoundingClientRect();
    cls =
      overlayData.right >= refData.left
        ? 'inf-position--right'
        : 'inf-position--left';
    this.renderer.addClass(overlay, cls);
    cls =
      overlayData.top >= refData.bottom
        ? 'inf-position--bottom'
        : 'inf-position--top';
    this.renderer.addClass(overlay, cls);
  }
}
