import { Directive } from '@angular/core';
import { TableModule } from 'primeng/table';
import { NgModel } from '@angular/forms';
  
  @Directive({
    selector: '[dragTable]',
    standalone: true,
  })
  export class ReorderTableDirective {
    private minusBtn: HTMLButtonElement;
    private plusBtn: HTMLButtonElement;

    // fromEvent(this.el.nativeElement, 'mousedown', this.onMouseUp.bind(this));
  }