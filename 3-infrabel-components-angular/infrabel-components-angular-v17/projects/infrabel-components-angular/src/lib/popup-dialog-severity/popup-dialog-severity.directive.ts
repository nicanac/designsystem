import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[infPopupDialogSeverity]',
  standalone: true,
})
export class PopupDialogSeverityDirective {
  constructor(
    private renderer: Renderer2,
    private elementRef: ElementRef<HTMLElement>,
  ) {}

  @Input() set infPopupDialogSeverity(severity: string) {
    this.renderer.addClass(
      this.elementRef.nativeElement,
      `--dialog-popup-${severity}`,
    );
  }
}
