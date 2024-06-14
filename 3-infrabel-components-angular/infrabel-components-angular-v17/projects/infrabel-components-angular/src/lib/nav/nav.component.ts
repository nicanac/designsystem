import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  input,
  output,
  viewChild,
} from '@angular/core';
import {
  InfMenuItem,
  InfTemplateDirective,
  LabelTextDirective,
  LinkComponent,
  ToggleItemEvent,
} from '../../public-api';
import { NgTemplateOutlet, NgClass } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonDirective } from 'primeng/button';
import { Nullable } from 'primeng/ts-helpers';

@Component({
  selector: 'inf-nav',
  standalone: true,
  imports: [
    ButtonDirective,
    InfTemplateDirective,
    LabelTextDirective,
    LinkComponent,
    NgClass,
    NgTemplateOutlet,
    TranslateModule,
  ],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavComponent {
  classPrefix = input.required<string>();
  styleClass = input('');
  itemSwitchTemplate = input<Nullable<TemplateRef<any>>>();
  model = input.required<InfMenuItem[]>();
  onClickItem = output<ToggleItemEvent>();
  onKeydown = output<{ event: KeyboardEvent; btn?: HTMLButtonElement }>();
  btn = viewChild<HTMLButtonElement>('btn');
  isHeader = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });

  constructor(public el: ElementRef) {}

  clickItem(event?: any, item?: InfMenuItem, subMenu?: HTMLElement) {
    this.onClickItem.emit({ event, item, subMenu });
  }
  keydown(event: KeyboardEvent, btn?: HTMLButtonElement) {
    this.onKeydown.emit({ event, btn });
  }
}
