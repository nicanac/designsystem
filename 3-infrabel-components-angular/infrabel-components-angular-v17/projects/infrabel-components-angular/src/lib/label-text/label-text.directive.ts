import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  Directive,
  ElementRef,
  Inject,
  Input,
  Renderer2,
  booleanAttribute,
} from '@angular/core';

@Directive({
  selector: '[infLabelText]',
  standalone: true,
})
export class LabelTextDirective implements AfterViewInit {
  el: any;
  private wrapper: HTMLDivElement;
  private label: HTMLLabelElement;
  private _inputId: string;

  constructor(
    private renderer: Renderer2,
    public elementRef: ElementRef<any>,
    @Inject(DOCUMENT) private doc: any,
  ) {
    this.el = this.elementRef.nativeElement;
  }

  @Input({ required: true }) set inputId(val: string) {
    if (this.el.tagName === 'INPUT' || this.el.tagName === 'TEXTAREA') {
      this.renderer.setAttribute(this.el, 'id', val);
    }
    this._inputId = val;
    if (this.label)
      this.renderer.setAttribute(this.label, 'for', this._inputId);
  }

  @Input() set infLabelText(val: string) {
    this.label = <HTMLLabelElement>this.doc.createElement('label');
    this.label.innerText = val;
    if (this._inputId)
      this.renderer.setAttribute(this.label, 'for', this._inputId);
  }

  @Input({ transform: booleanAttribute }) set infHasLabelLeft(_: any) {
    this.createWrapper();
  }

  @Input({ transform: booleanAttribute }) set infHasLabelRight(_: any) {
    this.createWrapper(true);
  }

  ngAfterViewInit() {
    this.el.parentNode.insertBefore(this.label, this.el);
  }

  private createWrapper(reverse: boolean = false) {
    if (this.el.tagName === 'P-INPUTSWITCH') {
      this.wrapper = <HTMLDivElement>this.doc.createElement('div');
      this.renderer.addClass(this.wrapper, 'p-inputswitch-wrapper');
      if (reverse) this.renderer.addClass(this.wrapper, '--reverse');
      this.el.parentNode.insertBefore(this.wrapper, this.el);
      this.wrapper.appendChild(this.el);
    }
  }
}
