import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MessagesModule } from 'primeng/messages';
import { Button } from 'primeng/button';
import { PrimeTemplate } from 'primeng/api';
import { NgIf } from '@angular/common';

export interface MetaAction {
  label: string;
  icon?: string;
  iconPos?: 'left' | 'right';
  onClick: () => void;
}

@Component({
  selector: 'inf-message',
  standalone: true,
  imports: [MessagesModule, PrimeTemplate, NgIf, Button],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  @Input({ required: true }) message!: string;
  @Input() type: 'info' | 'error' | 'warning' | 'success' = 'info';
  @Input() showIcon = false;
  @Input() customIcon?: string;
  @Input() closable = false;
  @Input() metaAction?: MetaAction;

  @Output() closed = new EventEmitter<void>();

  isVisible = true;


  get iconClass(): string {
    if (this.customIcon) {
      return this.customIcon;
    }

    switch (this.type) {
      case 'info':
        return 'fa fa-circle-info';
      case 'success':
        return 'fa fa-circle-check';
      case 'warning':
        return 'fa fa-triangle-exclamation';
      case 'error':
        return 'fa fa-octagon-exclamation';
      default:
        return 'fa fa-info-circle';
    }
  }

  onClose() {
    this.isVisible = false;
    this.closed.emit();
  }
}
