import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { LinkComponent } from '../link/link.component';
import { PositionDirective } from '../position/position.directive';
import { OverlayPanelWrapperBaseComponent } from '../overlay-panel-wrapper-base/overlay-panel-wrapper-base.component';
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
