import { Component, HostBinding, Input } from '@angular/core';

@Component({
  selector: 'inf-labeled-input-base',
  standalone: true,
  imports: [],
  templateUrl: './labeled-input-base.component.html',
  styleUrl: './labeled-input-base.component.scss',
})
export class LabeledInputBaseComponent {
  @HostBinding('class') class = '';

  @Input() labelFor = '';
  @Input() labelText = '';
  @Input() set hasLabelAfter(val: boolean) {
    this.class += val ? 'flex-inverse' : '';
  }
}

