import { Directive, ElementRef, Host, Optional } from '@angular/core';
import { Stepper } from 'primeng/stepper';
import { InfUtils } from '../inf-utils';

/**
 * Directive for the stepper component.
 * This directive is used to manage the focus on the active step in the stepper. It should be used on the `<p-stepper>` component.
 */
@Directive({
  selector: '[infStepper]',
  standalone: true,
})
export class StepperDirective {
  private destroy$ = InfUtils.destroy();

  /**
   * Constructs a new instance of the StepperDirective class.
   * @param stepper - The Stepper instance.
   * @param el - The ElementRef instance.
   */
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
