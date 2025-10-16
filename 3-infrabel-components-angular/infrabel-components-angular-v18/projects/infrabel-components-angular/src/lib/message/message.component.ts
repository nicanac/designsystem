import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MessagesModule } from 'primeng/messages';
import { PrimeTemplate } from 'primeng/api';
import { NgIf } from '@angular/common';

export interface MetaAction {
  label: string;
  icon?: string;
  iconPlacement?: 'before' | 'after';
  onClick: () => void;
}

@Component({
  selector: 'inf-message',
  standalone: true,
  imports: [MessagesModule, PrimeTemplate, NgIf],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  @Input({ required: true }) message!: string;
  @Input() type: 'info' | 'error' | 'warn' | 'success' = 'info';
  @Input() showIcon = true;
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
        return 'fa fa-info-circle';
      case 'success':
        return 'fa fa-check-circle';
      case 'warn':
        return 'fa fa-exclamation-triangle';
      case 'error':
        return 'fa fa-times-circle';
      default:
        return 'fa fa-info-circle';
    }
  }

  onClose() {
    this.isVisible = false;
    this.closed.emit();
  }
}
