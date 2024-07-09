import { FilterNavPipe } from '../pipes/filter-nav.pipe';
import { NavComponent } from '../nav/nav.component';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostBinding,
  OnDestroy,
  effect,
  input,
  model,
  viewChild,
} from '@angular/core';

import { LinkComponent } from '../link/link.component';
import { NgTemplateOutlet } from '@angular/common';
import { HideMenuEvent } from '../menu-resources/models';
import { BaseMenuComponent } from '../menu-resources/base-menu.component';
import { MenuState } from '../menu-resources/menu-state';
import { InfUtils } from '../inf-utils';
import { filter } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { TranslateModule } from '@ngx-translate/core';
import { SearchNavComponent } from '../search-nav/search-nav.component';

@Component({
  selector: 'inf-mega-menu-mobile',
  standalone: true,
  imports: [
    LinkComponent,
    FilterNavPipe,
    NavComponent,
    NgTemplateOutlet,
    SearchNavComponent,
    TranslateModule,
  ],
  templateUrl: './mega-menu-mobile.component.html',
  providers: [MenuState],
  styleUrl: './mega-menu-mobile.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MegaMenuMobileComponent
  extends BaseMenuComponent
  implements OnDestroy
{
  searchTerm = input('');
  visible = model(false);
  visible$ = toObservable(this.visible);
  trigger = input<any>();
  megamenu = viewChild<NavComponent>('megaMenu');
  protected destroy$ = InfUtils.destroy();
  constructor(protected el: ElementRef) {
    super();
    this.menuState.bindResizeListener();
    this.menuState.toggle$
      .pipe(
        filter((x) => !!x),
        this.destroy$(),
      )
      .subscribe(() => {
        this.toggleMenuItem(null);
        this.visible.set(false);
      });
    // Can't write model Signal in effects or computed so we need an observable
    this.visible$.pipe(this.destroy$()).subscribe((visible) => {
      if (!visible)
        setTimeout(() => {
          this.toggleMenuItem(null);
        }, 100);
    });
    effect(() => {
      // effect needed because isInputSearch can be modified by a click
      this.isInputSearch = typeof this.searchTerm() === 'string';
    });
  }
  @HostBinding('class.is-open') get isOpen() {
    return this.visible();
  }

  override hideItem(e: HideMenuEvent) {
    super.hideItem(e);

    if (!!e.item?.items?.length) return;
    this.visible.set(false);
  }

  ngOnDestroy() {
    this.menuState.unbindResizeListener();
  }
}
