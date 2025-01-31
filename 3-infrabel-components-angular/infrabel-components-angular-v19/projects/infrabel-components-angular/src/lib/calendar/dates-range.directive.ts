/* eslint-disable no-use-before-define */
import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { DatesValidatorService } from './dates-validator.service';

/**
 * Directive that validates if control's value is a valid dates range.
 * It can be used with Angular forms to validate dates range inputs.
 */
@Directive({
  selector: '[infDatesRange]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: DatesRangeDirective,
      multi: true,
    },
  ],
})
export class DatesRangeDirective implements Validator {
  /**
   * Creates a new instance of the DatesRangeDirective class.
   * @param {DatesValidatorService} datesValidator - The dates validator service.
   */
  constructor(private datesValidator: DatesValidatorService) {}

  /**
   * Validates if the control's value represents a valid date range.
   * @param control - The from control to validate.
   * @returns An object with the `range` property if the value is not a valid dates range, or `null` if the value is valid.
   */
  validate(control: AbstractControl): { [key: string]: any } | null {
    return this.datesValidator.range()(control);
  }
}
