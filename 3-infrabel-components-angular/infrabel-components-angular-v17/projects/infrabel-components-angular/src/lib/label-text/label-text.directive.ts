import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  Directive,
  ElementRef,
  Inject,
  Input,
  Renderer2,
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
    private renderer: Renderer2,
    @Inject(DOCUMENT) private doc: any,
  ) {
    this.el = this.elementRef.nativeElement;
  }

  @Input() set infLabelText(val: string) {
    this.label = <HTMLLabelElement>this.doc.createElement('label');
    this.label.innerText = val;
  }

  @Input() set infHasLabelLeft(_: any) {
    this.createWrapper();
  }

  @Input() set infHasLabelRight(_: any) {
    this.createWrapper(true);
  }

  @Input({ required: true }) set inputId(val: string) {
    if (this.el.tagName === 'INPUT' || this.el.tagName === 'TEXTAREA') {
      this.renderer.setAttribute(this.el, 'id', val);
    }
  }

  ngAfterViewInit() {
    this.label.htmlFor = this.inputId;
    this.el.parentNode.insertBefore(this.label, this.el);
  }

  private createWrapper(reverse: boolean = false) {
    // To check: in design system, only these elements can have left/right alignment with their label
    // TODO for Gaetan?: adapt classes ->DONE
    // @Catherine: we don't need these for Radiobutton and checkbox. PrimeNG component does this automatically.
    if (
      this.el.tagName === 'P-INPUTSWITCH' 
      //||
      //this.el.tagName === 'P-RADIOBUTTON' ||
      //this.el.tagName === 'P-CHECKBOX'
    ) {
      this.wrapper = <HTMLDivElement>this.doc.createElement('div');
      this.renderer.addClass(this.wrapper, 'p-inputswitch-wrapper');
      if (reverse) this.renderer.addClass(this.wrapper, '--reverse');
      this.el.parentNode.insertBefore(this.wrapper, this.el);
      this.wrapper.appendChild(this.el);
    }
  }
}
