import { ButtonModule } from 'primeng/button';
import { LinkComponent } from './../link/link.component';
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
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
  JsonPipe,
  NgTemplateOutlet,
  isPlatformBrowser,
} from '@angular/common';
import { VoidListener } from 'primeng/ts-helpers';
import { InfUtils } from '../inf-utils';

export interface InfMenuItem {
  label: string;
  url?: string;
  icon?: string;
  items?: InfMenuItem[];
  expanded?: boolean;
  disabled?: boolean;
  visible?: boolean;
}
export interface InfMegaMenuItem {
  label: string;
  id?: string;
  url?: string;
  icon?: string;
  items?: InfMenuItem[];
  expanded?: boolean;
  disabled?: boolean;
  summaryIcon?: string;
  summaryText?: string;
  summaryBtnText?: string;
  summaryBtnUrl?: string;
}
@Component({
  selector: 'inf-mega-menu',
  standalone: true,
  imports: [
    ButtonModule,
    LinkComponent,
    NgTemplateOutlet,
    TranslateModule,
    JsonPipe,
  ],
  templateUrl: './mega-menu.component.html',
  styleUrl: './mega-menu.component.scss',
})
export class MegaMenuComponent implements OnDestroy {
  private _model: InfMegaMenuItem[];

  private activeItem = signal<any>(null);

  private outsideClickListener: VoidListener;

  private resizeListener: VoidListener;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: any,
    public el: ElementRef,
    public renderer: Renderer2,
    public cd: ChangeDetectorRef,
  ) {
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

  toggleMegaMenuItem(id?: string) {
    this._model.forEach((item) => {
      item.expanded = item.id === id ? !item.expanded : false;
      if (item.id === id) {
        this.activeItem.set(item);
      }
    });
    if (!id) this.activeItem.set(null);
  }

  keydown(e: KeyboardEvent, btn: HTMLButtonElement) {
    if (e.key === 'Escape') {
      this.closeMegaMenu();
      btn.focus();
    }
  }

  closeMegaMenu() {
    this.toggleMegaMenuItem();
  }

  ngOnDestroy() {
    this.unbindOutsideClickListener();
    this.unbindResizeListener();
  }

  private bindOutsideClickListener() {
    if (isPlatformBrowser(this.platformId)) {
      if (!this.outsideClickListener) {
        this.outsideClickListener = this.renderer.listen(
          this.document,
          'click',
          (event: PointerEvent) => {
            const isOutsideContainer =
              this.el.nativeElement !== event.target &&
              !this.el.nativeElement.contains(event.target);

            if (isOutsideContainer) {
              this.closeMegaMenu();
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
            this.closeMegaMenu();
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
