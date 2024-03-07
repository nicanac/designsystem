import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[infPopupDialogWarning]',
  standalone: true,
})
export class PopupDialogWarningDirective {
  constructor(public elementRef: ElementRef<HTMLElement>) {}

  @HostListener('onShow', ['$event'])
  setWarningColor() {
    const el = this.elementRef.nativeElement.querySelector(
      '.p-dialog-header',
    ) as HTMLElement;
    if (el) {
      el.classList.add('--warning-dialog-popup');
    }
  }
}
