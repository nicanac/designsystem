import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { OverlayPanelWrapperBaseComponent } from '../overlay-panel-wrapper-base/overlay-panel-wrapper-base.component';
import { PositionDirective } from '../position/position.directive';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { AccordionModule } from 'primeng/accordion';
export interface FaqItem {
  title: string;
  text: string;
}
@Component({
  selector: 'inf-help',
  standalone: true,
  imports: [
    AccordionModule,
    ButtonModule,
    OverlayPanelModule,
    PositionDirective,
    TranslateModule,
  ],
  templateUrl: './help.component.html',
  styleUrl: './help.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpComponent extends OverlayPanelWrapperBaseComponent {
  @ContentChild('helpTemplate') helpTemplate: TemplateRef<any>;
  @Input() btnLabel: string;
  @Input() icon: string;
  @Output() onClickBtn: EventEmitter<MouseEvent> = new EventEmitter();
  private _faqItems: FaqItem[];
  get faqItems() {
    return this._faqItems;
  }
  @Input({ required: true }) set faqItems(val: FaqItem[]) {
    this._faqItems = val;
  }

  toggleHelp(e: any) {
    if (this.helpTemplate) {
      this.onClickBtn.emit(e);
      return;
    }
    this.overlay.toggle(e);
  }
}
