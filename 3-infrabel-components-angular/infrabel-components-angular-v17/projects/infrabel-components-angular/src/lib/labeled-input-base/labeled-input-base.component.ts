import { Component, HostBinding, Input, OnInit } from '@angular/core';

@Component({
  selector: 'inf-labeled-input-base',
  standalone: true,
  imports: [],
  templateUrl: './labeled-input-base.component.html',
  styleUrl: './labeled-input-base.component.scss',
})
export class LabeledInputBaseComponent implements OnInit {
  @Input() labelText: string = '';
  @Input() labelAfter: boolean = true;
  @Input() labelFor: string = '';
  @HostBinding('class') class = '';

  ngOnInit(): void {
    this.class = this.labelAfter ? 'flex-inverse' : '';
  }
}
