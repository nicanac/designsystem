import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
  ViewChild,
  booleanAttribute,
} from '@angular/core';
import { Button } from 'primeng/button';
import { OverlayPanel } from 'primeng/overlaypanel';
import { InfUtils } from '../inf-utils';

@Component({
  selector: 'inf-overlay-panel-wrapper-base',
  standalone: true,
  imports: [],
  template: '',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BaseOverlayPanelWrapperComponent
  extends OverlayPanel
  implements AfterViewInit
{
  @Input() url: string;
  @Input() type: string;
  @Input() icon: string;
  @Input({ transform: booleanAttribute }) isOnMobileNav = false;

  @ContentChild('customTemplate') customTemplate: TemplateRef<any>;

  @Output() onClickToggleBtn: EventEmitter<MouseEvent> = new EventEmitter();

  @ViewChild('overlay') overlay: OverlayPanel;
  @ViewChild('btn') btn: Button;
  private destroy$ = InfUtils.destroy();

  ngAfterViewInit(): void {
    if (this.type === 'link' && !this.url) {
      console.error('Please add an url to the search component');
    }
    if (this.type === 'custom' && !this.customTemplate) {
      console.error('Please add a custom template to the search component');
    }
    this.overlay?.onShow.pipe(this.destroy$()).subscribe(() => {
      (
        this.overlay.container.querySelector(
          'button, a, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])',
        ) as any
      )?.focus();
    });
  }
  override show(event: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    this.overlay?.show(event, target);
    this.onShow.emit();
  }
  override hide() {
    this.overlay?.hide();
    this.onHide.emit();
  }

  override toggle(e: any, target?: any) {
    this.target = target || e.currentTarget || e.target;
    this.onClickToggleBtn.emit(e);
    this.overlay?.toggle(e);
    if (this.overlay?.overlayVisible) this.onShow.emit();
    else this.onHide.emit();
  }
}
