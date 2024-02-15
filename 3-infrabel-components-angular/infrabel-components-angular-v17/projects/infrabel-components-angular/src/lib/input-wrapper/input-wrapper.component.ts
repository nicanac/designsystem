import { Component, HostBinding, Input } from '@angular/core';

@Component({
  selector: 'inf-input-wrapper',
  standalone: true,
  imports: [],
  templateUrl: './input-wrapper.component.html',
  styleUrl: './input-wrapper.component.scss',
})
export class InputWrapperComponent {
  @HostBinding('class') class = '';
  @Input() inputId = '';
  @Input() labelText = '';
  @Input() set hasLabelAfter(val: boolean) {
    this.class += val ? 'flex-inverse' : '';
  }
}

