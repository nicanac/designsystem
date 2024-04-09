import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';
import {
  FaqItem,
  HelpComponent,
  PositionDirective,
} from '../../../../../../../infrabel-components-angular/src/public-api';
import { DialogModule } from 'primeng/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { OverlayPanelWrapperBaseComponent } from '../../../../../../../infrabel-components-angular/src/lib/overlay-panel-wrapper-base/overlay-panel-wrapper-base.component';

@Component({
  selector: 'help-template',
  standalone: true,
  templateUrl: './help-template.component.html',
  styles: '',
  imports: [DialogModule, TranslateModule, PositionDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpTemplateComponent extends OverlayPanelWrapperBaseComponent {
  @Input() faqItems: FaqItem[];
  @Input() helpComponent: HelpComponent;
  @Input({ transform: booleanAttribute }) visible: boolean;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter<boolean>();
}
