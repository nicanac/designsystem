import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';
import { FaqItem } from '../../../../../../../infrabel-components-angular/src/public-api';
import { DialogModule } from 'primeng/dialog';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'help-template',
  standalone: true,
  templateUrl: './help-template.component.html',
  styles: '',
  imports: [DialogModule, TranslateModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HelpTemplateComponent {
  @Input() faqItems: FaqItem[];
  @Input({ transform: booleanAttribute }) visible: boolean;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter<boolean>();
}
