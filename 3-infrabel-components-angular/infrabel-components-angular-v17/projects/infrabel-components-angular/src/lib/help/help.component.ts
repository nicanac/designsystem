import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { OverlayPanelWrapperBaseComponent } from '../overlay-panel-wrapper-base/overlay-panel-wrapper-base.component';
import { PositionDirective } from '../position/position.directive';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { AccordionModule } from 'primeng/accordion';
import { LinkComponent } from '../link/link.component';
export interface FaqItem {
  title: string;
  description: string;
}
@Component({
  selector: 'inf-help',
  standalone: true,
  imports: [
    AccordionModule,
    ButtonModule,
    LinkComponent,
    OverlayPanelModule,
    PositionDirective,
    TranslateModule,
  ],
  templateUrl: './help.component.html',
  styleUrl: './help.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpComponent extends OverlayPanelWrapperBaseComponent {
  @Input() btnLabel: string;
  private _faqItems: FaqItem[];
  get faqItems() {
    return this._faqItems;
  }
  @Input() set faqItems(val: FaqItem[]) {
    this._faqItems = val;
  }
}
