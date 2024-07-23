import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';

/**
 * Directive for applying severity class to a popup dialog element.
 */
@Directive({
  selector: '[infPopupDialogSeverity]',
  standalone: true,
})
export class PopupDialogSeverityDirective {
  constructor(
    private renderer: Renderer2,
    private elementRef: ElementRef<HTMLElement>,
  ) {}

  /**
   * Sets the severity class for the popup dialog element.
   */
  @Input() set infPopupDialogSeverity(severity: string) {
    this.renderer.addClass(
      this.elementRef.nativeElement,
      `--dialog-popup-${severity}`,
    );
  }
}

