import { NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  ViewEncapsulation,
  booleanAttribute,
} from '@angular/core';

@Component({
  selector: 'chevron',
  templateUrl: './chevron.component.html',
  styleUrls: ['./chevron.component.scss'],
  imports: [NgClass],
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChevronComponent {
  @Input({ required: true }) isReversed: boolean;
  @Input() height = '1rem';

  // @HostBinding('class.is-vertical')
  @Input({ transform: booleanAttribute })
  isVertical: boolean;
}
