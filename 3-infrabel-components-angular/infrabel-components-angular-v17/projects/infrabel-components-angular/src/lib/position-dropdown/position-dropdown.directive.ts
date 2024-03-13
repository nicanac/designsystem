import { Directive, OnInit, Renderer2 } from '@angular/core';
import { Dropdown } from 'primeng/dropdown';
import { InfUtils } from '../inf-utils';
import { tap } from 'rxjs';

@Directive({
  selector: '[infPositionDropdown]',
  standalone: true,
})
export class PositionDropdownDirective implements OnInit {
  private destroy$ = InfUtils.destroy();
  constructor(private dropdown: Dropdown, private renderer: Renderer2) {}

  ngOnInit() {
    this.dropdown.onShow
      .pipe(
        this.destroy$(),
        tap((dd) => {
          const ddContainer =
            this.dropdown.el.nativeElement.querySelector('.p-overlay');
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
