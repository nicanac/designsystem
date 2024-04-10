import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { Button } from 'primeng/button';
import { OverlayPanel } from 'primeng/overlaypanel';

@Component({
  selector: 'inf-overlay-panel-wrapper-base',
  standalone: true,
  imports: [],
  template: '',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverlayPanelWrapperBaseComponent extends OverlayPanel {
  @Input() routerLink: string;
  @Input() url: string;
  @Input() icon: string;

  @ContentChild('customTemplate') customTemplate: TemplateRef<any>;

  @Output() onClickBtn: EventEmitter<MouseEvent> = new EventEmitter();

  @ViewChild('overlay') overlay: OverlayPanel;
  @ViewChild('btn') btn: Button;
  override show(event: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    this.overlay?.show(event, target);
  }
  override hide() {
    this.overlay?.hide();
  }

  override toggle(e: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    if (this.customTemplate) {
      this.onClickBtn.emit(e);
      return;
    }
    this.overlay.toggle(e);
  }
}
