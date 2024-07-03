import { Directive, ElementRef, Host, Optional } from '@angular/core';
import { Stepper } from 'primeng/stepper';
import { InfUtils } from '../inf-utils';

@Directive({
  selector: '[infStepper]',
  standalone: true,
})
export class StepperDirective {
  private destroy$ = InfUtils.destroy();
  constructor(
    private stepper: Stepper,
    @Host() @Optional() private el: ElementRef,
  ) {
    stepper.activeStepChange.pipe(this.destroy$()).subscribe(() => {
      setTimeout(() => {
        this.el.nativeElement
          .querySelector('.p-stepper-content')
          ?.querySelector(
            'button, a, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])',
          )
          ?.focus();
      });
    });
  }
}
