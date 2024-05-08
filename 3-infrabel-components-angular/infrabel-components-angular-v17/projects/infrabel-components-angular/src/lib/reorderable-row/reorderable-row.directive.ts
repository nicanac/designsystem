import { Directive, ElementRef } from '@angular/core';
import { fromEvent } from 'rxjs';
  
  @Directive({
    selector: '[infReorderableRow]',
    standalone: true,
  })
  export class ReorderableRowDirective {

    constructor(private el: ElementRef){
      fromEvent(this.el.nativeElement, 'mousedown', this.onMouseUp.bind(this));
    }

    onMouseUp() {
      this.el.nativeElement.draggable = false;
    }
  }