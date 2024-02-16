import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  Directive,
  ElementRef,
  Inject,
  Input,
} from '@angular/core';

@Directive({
  selector: '[infLabelText]',
  standalone: true,
})
export class LabelTextDirective implements AfterViewInit {
  el: any;
  private wrapper: HTMLDivElement;
  private label: HTMLLabelElement;

  constructor(
    private elementRef: ElementRef<any>,
    @Inject(DOCUMENT) private doc: any,
  ) {
    this.el = this.elementRef.nativeElement;
  }

  @Input() set infLabelText(val: string) {
    this.label = <HTMLLabelElement>this.doc.createElement('label');
    this.label.innerText = val;
  }

  @Input() set hasLabelLeft(val: any) {
    this.createWrapper();
  }

  @Input() set hasLabelRight(val: any) {
    this.createWrapper(true);
  }

  @Input({ required: true }) set inputId(val: string) {
    this.label.htmlFor = val;
  }

  ngAfterViewInit() {
    this.el.parentNode.insertBefore(this.label, this.el);
  }

  private createWrapper(reverse: boolean = false) {
    this.wrapper = <HTMLDivElement>this.doc.createElement('div');
    this.wrapper.classList.add('flex');
    if (reverse) this.wrapper.classList.add('flex-row-reverse');
    this.el.parentNode.insertBefore(this.wrapper, this.el);
    this.wrapper.appendChild(this.el);
  }
}
