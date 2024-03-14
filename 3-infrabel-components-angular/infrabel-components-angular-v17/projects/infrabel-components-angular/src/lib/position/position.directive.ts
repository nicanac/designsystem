import { Directive, EventEmitter, Input, Renderer2 } from '@angular/core';
import { MultiSelect } from 'primeng/multiselect';
import { tap } from 'rxjs';
import { InfUtils } from '../inf-utils';
import { TieredMenu } from 'primeng/tieredmenu';
import { Dropdown } from 'primeng/dropdown';
import { Calendar } from 'primeng/calendar';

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
  private overlay: Element;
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
      return;
    }
    if (this.host instanceof Calendar) {
      this.handleCalendar();
      return;
    }
  }
  private handleDropDown() {
    this.subscribeToShowEvent(() => {
      this.overlay = this.el.querySelector('.p-overlay');
      this.getPositionAndAddClass();
    });
  }
  private handleMultiSelect() {
    this.triggerEvent = this.host.onPanelShow;
    this.subscribeToShowEvent(() => {
      this.overlay = this.el.querySelector('.p-overlay');
      this.getPositionAndAddClass();
    });
  }
  private handleTieredMenu() {
    this.subscribeToShowEvent(() => {
      this.overlay = this.el.querySelector('.p-tieredmenu-overlay');
      this.getPositionRelativeToTrigger();
    });
  }

  private handleCalendar() {
    this.subscribeToShowEvent(() => {
      this.overlay = this.el.querySelector('.p-datepicker');
      this.getPositionAndAddClass();
    });
  }

  private subscribeToShowEvent(callBackFn: () => void) {
    this.triggerEvent.pipe(this.destroy$(), tap(callBackFn)).subscribe();
  }

  private getPositionAndAddClass() {
    if (this.triggerEl) this.getPositionRelativeToTrigger();
    else this.getPositionDefault();
  }

  private getPositionRelativeToTrigger() {
    let cls = '';
    const refData = this.triggerEl.getBoundingClientRect();
    const overlayData = this.overlay.getBoundingClientRect();
    cls =
      overlayData.right >= refData.left
        ? 'inf-position--right'
        : 'inf-position--left';
    this.renderer.addClass(this.overlay, cls);
    cls =
      overlayData.top >= refData.bottom
        ? 'inf-position--bottom'
        : 'inf-position--top';
    this.renderer.addClass(this.overlay, cls);
  }

  private getPositionDefault() {
    let cls = '';
    cls =
      parseInt((<HTMLElement>this.overlay).style.top.replace('px', '')) < 0
        ? 'inf-position--top'
        : 'inf-position--bottom';

    this.renderer.addClass(this.overlay, cls);
    cls =
      parseInt((<HTMLElement>this.overlay).style.left.replace('px', '')) < 0
        ? 'inf-position--left'
        : 'inf-position--right';

    this.renderer.addClass(this.overlay, cls);
  }
}
