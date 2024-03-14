import { Directive, EventEmitter, Input, Renderer2 } from '@angular/core';
import { MultiSelect } from 'primeng/multiselect';
import { tap } from 'rxjs';
import { InfUtils } from '../inf-utils';

@Directive({
  selector: '[infPositionDropdown]',
  standalone: true,
})
export class PositionDropdownDirective {
  private destroy$ = InfUtils.destroy();
  private _host: any;
  constructor(private renderer: Renderer2) {}
  get host() {
    return this._host;
  }

  @Input({ alias: 'infPositionDropdown', required: true }) set host(val: any) {
    this._host = val;
    let obs: EventEmitter<any>;
    if (this._host) {
      obs = this.host.onShow;
      if (this.host instanceof MultiSelect) {
        obs = this.host.onPanelShow;
      }
      obs
        .pipe(
          this.destroy$(),
          tap(() => {
            const ddContainer =
              this._host.el.nativeElement.querySelector('.p-overlay');
            const cls =
              parseInt(ddContainer.style.top.replace('px')) < 0
                ? 'dropdown--top'
                : 'dropdown--bottom';

            this.renderer.addClass(ddContainer, cls);
          }),
        )
        .subscribe();
    }
  }
}
