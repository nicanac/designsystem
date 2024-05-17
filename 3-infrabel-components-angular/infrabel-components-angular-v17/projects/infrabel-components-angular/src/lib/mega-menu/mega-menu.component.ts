import { ButtonModule } from 'primeng/button';
import { LinkComponent } from './../link/link.component';
import {
  Component,
  ElementRef,
  HostBinding,
  Inject,
  Input,
  OnDestroy,
  PLATFORM_ID,
  Renderer2,
  effect,
  signal,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import {
  DOCUMENT,
  NgClass,
  NgTemplateOutlet,
  isPlatformBrowser,
} from '@angular/common';
import { VoidListener } from 'primeng/ts-helpers';
import { InfUtils } from '../inf-utils';
import { MenuItemCommandEvent } from 'primeng/api';

export interface InfMenuItem {
  label?: string;
  id?: string;
  index?: number;
  url?: string;
  routerLink?: string;
  icon?: string;
  items?: InfMenuItem[];
  level?: number;
  expanded?: boolean;
  disabled?: boolean;
  visible?: boolean;
  separator?: boolean;
  inputSwitch?: boolean;
  summaryIcon?: string;
  summaryText?: string;
  summaryBtnText?: string;
  summaryBtnUrl?: string;
  command?(event: MenuItemCommandEvent): void;
}
@Component({
  selector: 'inf-mega-menu',
  standalone: true,
  imports: [
    ButtonModule,
    LinkComponent,
    NgClass,
    NgTemplateOutlet,
    TranslateModule,
  ],
  templateUrl: './mega-menu.component.html',
  styleUrl: './mega-menu.component.scss',
  host: {
    'class': 'header-menu',
  },
})
export class MegaMenuComponent implements OnDestroy {
  @HostBinding('class.header-menu') headerMenu = true;
  protected _model: InfMenuItem[];
  protected activeItem = signal<any>(null);
  protected outsideClickListener: VoidListener;
  protected resizeListener: VoidListener;
  protected window: Window;

  constructor(
    @Inject(DOCUMENT) protected document: Document,
    @Inject(PLATFORM_ID) protected platformId: any,
    public el: ElementRef,
    public renderer: Renderer2,
  ) {
    this.window = document.defaultView;
    effect(() => {
      const activeItem = this.activeItem();
      if (InfUtils.isNotEmpty(activeItem)) {
        this.bindOutsideClickListener();
        this.bindResizeListener();
      } else {
        this.unbindOutsideClickListener();
        this.unbindResizeListener();
      }
    });
  }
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

  toggleMenuItem(item?: InfMenuItem, subMenu?: HTMLElement) {
    const itemId = item?.id;
    if (item && item.disabled) return;
    this._model.forEach((itemModel) => {
      itemModel.expanded =
        itemModel.id === itemId ? !itemModel.expanded : false;
      if (itemModel.id === itemId) {
        this.activeItem.set(itemModel);
      }
    });
    if (!itemId) this.activeItem.set(null);
  }

  keydown(e: KeyboardEvent, btn: HTMLButtonElement) {
    if (e.key === 'Escape') {
      this.closeMenu();
      btn.focus();
    }
  }

  closeMenu(item?: InfMenuItem) {
    this.toggleMenuItem(item);
  }

  ngOnDestroy() {
    this.unbindOutsideClickListener();
    this.unbindResizeListener();
  }

  protected getClickedTargetisFromComponent(event: PointerEvent) {
    return (
      this.el.nativeElement !== event.target &&
      !this.el.nativeElement.contains(event.target)
    );
  }

  private bindOutsideClickListener() {
    if (isPlatformBrowser(this.platformId)) {
      if (!this.outsideClickListener) {
        this.outsideClickListener = this.renderer.listen(
          this.document,
          'click',
          (event: PointerEvent) => {
            const isOutsideContainer =
              this.getClickedTargetisFromComponent(event);

            if (isOutsideContainer) {
              this.closeMenu();
            }
          },
        );
      }
    }
  }

  private unbindOutsideClickListener() {
    if (this.outsideClickListener) {
      this.outsideClickListener();
      this.outsideClickListener = null;
    }
  }

  private bindResizeListener() {
    if (isPlatformBrowser(this.platformId)) {
      if (!this.resizeListener) {
        this.resizeListener = this.renderer.listen(
          this.document.defaultView,
          'resize',
          () => {
            this.closeMenu();
          },
        );
      }
    }
  }

  private unbindResizeListener() {
    if (this.resizeListener) {
      this.resizeListener();
      this.resizeListener = null;
    }
  }
}
