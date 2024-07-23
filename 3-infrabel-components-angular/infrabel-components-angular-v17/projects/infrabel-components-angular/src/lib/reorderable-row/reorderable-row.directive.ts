import { Directive, ElementRef } from '@angular/core';
import { fromEvent } from 'rxjs';

/**
 * Directive to enhance reorderable row style.
 */
@Directive({
  selector: '[infReorderableRow]',
  standalone: true,
})
export class ReorderableRowDirective {
  constructor(private el: ElementRef) {
    fromEvent(this.el.nativeElement, 'mousedown', this.onMouseUp.bind(this));
  }

  /**
   * Event handler for the 'mouseup' event.
   * Disables the draggable property of the element.
   */
  onMouseUp() {
    this.el.nativeElement.draggable = false;
  }
}

