import { Directive, ElementRef, Input } from '@angular/core';

@Directive({
  selector: '[infPopupDialogSeverity]',
  standalone: true,
})
export class PopupDialogSeverityDirective {
  constructor(public elementRef: ElementRef<HTMLElement>) {}

  @Input() set infPopupDialogSeverity(severity: string) {
    this.elementRef.nativeElement.classList.add(`--dialog-popup-${severity}`);
  }
}
