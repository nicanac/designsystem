import { NgClass, NgTemplateOutlet } from '@angular/common';
import {
  AfterContentInit,
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ContentChildren,
  EventEmitter,
  HostBinding,
  Input,
  Output,
  QueryList,
  TemplateRef,
  ViewChild,
  booleanAttribute,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { Nullable } from 'primeng/ts-helpers';
import { InfTemplateDirective } from '../inf-template/inf-template.directive';
import { InfUtils } from '../inf-utils';
import { LabelTextDirective } from '../label-text/label-text.directive';
import { LinkComponent } from '../link/link.component';
import {
  InfMenuItem,
  MegaMenuComponent,
} from '../mega-menu/mega-menu.component';
import { OverlayDirective } from '../overlay/overlay.directive';

@Component({
  selector: 'inf-action-menu',
  standalone: true,
  imports: [
    ButtonModule,
    InfTemplateDirective,
    LabelTextDirective,
    LinkComponent,
    NgClass,
    NgTemplateOutlet,
    OverlayPanelModule,
    OverlayDirective,
    TranslateModule,
  ],
  templateUrl: './action-menu.component.html',
  styleUrl: './action-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActionMenuComponent
  extends MegaMenuComponent
  implements AfterContentInit, AfterViewInit
{
  @HostBinding('class.header-menu') override headerMenu = false;
  @Output() onShow: EventEmitter<any> = new EventEmitter();
  @Output() onHide: EventEmitter<any> = new EventEmitter<any>();
  @Output() onClickItem: EventEmitter<any> = new EventEmitter();
  @ViewChild('overlay') overlay: OverlayPanel;
  @ContentChildren(InfTemplateDirective)
  infTemplates?: QueryList<InfTemplateDirective>;
  @Input({ transform: booleanAttribute }) popup = false;
  @Input() btnLabel: string;
  @Input() iconPos: 'left' | 'right' = 'right';
  itemSwitchTemplate: Nullable<TemplateRef<any>>;
  target: any;
  private destroy$ = InfUtils.destroy();

  ngAfterViewInit(): void {
    this.overlay?.onShow.pipe(this.destroy$()).subscribe(() => {
      (
        this.overlay.container.querySelector(
          'button, a, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])',
        ) as any
      )?.focus();
    });
  }

  ngAfterContentInit() {
    this.infTemplates?.forEach((item) => {
      switch (item.getType()) {
        case 'itemSwitch':
          this.itemSwitchTemplate = item.template;
          break;
        default:
          break;
      }
    });
  }

  toggle(e: any, target?: any) {
    this.target = target || e.currentTarget || e.target;
    if (this.overlay) this.overlay.toggle(e);
    if (this.overlay?.overlayVisible) this.onShow.emit();
    else this.onHide.emit();
  }

  show(event: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    this.overlay?.show(event, target);
    this.onShow.emit();
  }
  hide() {
    this.overlay?.hide();
    this.onHide.emit();
  }

  override toggleMenuItem(item: MenuItem, subMenu: HTMLElement) {
    super.toggleMenuItem(item, subMenu);
    if (subMenu)
      setTimeout(() => {
        const { top, left, right, bottom } = subMenu.getBoundingClientRect();
        if (right > this.window.outerWidth) {
          if (left < 0)
            this.renderer.addClass(
              subMenu,
              'action-submenu--center-horizontal',
            );
          else this.renderer.addClass(subMenu, 'action-submenu--left');
        }
        if (bottom > this.window.outerWidth) {
          if (top < 0)
            this.renderer.addClass(subMenu, 'action-submenu--center-vertical');
          else this.renderer.addClass(subMenu, 'action-submenu--top');
        }
      });
  }

  clickItem(event: any, item: MenuItem) {
    if (item.disabled) return;
    this.closeMenu();
    this.onClickItem.emit(item);
    if (item.command)
      return item.command({
        originalEvent: event,
        item,
      });
  }
  override closeMenu(item?: InfMenuItem): void {
    super.closeMenu(item);
    if (this.overlay) this.overlay.hide();
  }

  protected override getClickedTargetisFromComponent(event: PointerEvent) {
    const target = <HTMLElement>event.target;
    return (
      this.el.nativeElement !== target &&
      !this.el.nativeElement.contains(target) &&
      !target.closest('.action-menu')
    );
  }
}
