/* eslint-disable no-use-before-define */
import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { DatesValidatorService } from './dates-validator.service';

/**
 * Directive that validates if a date falls between a given range.
 * It can be used with Angular forms to validate date inputs.
 */
@Directive({
  selector: '[infDatesBetween]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: DatesBetweenDirective,
      multi: true,
    },
  ],
})
export class DatesBetweenDirective implements Validator {
  /**
   * The range of dates to validate against.
   */
  @Input('infDatesBetween') range: Date[] = [];

  /**
   * Creates a new instance of the DatesBetweenDirective class.
   * @param {DatesValidatorService} datesValidator - The dates validator service.
   */
  constructor(private datesValidator: DatesValidatorService) {}

  /**
   * Validates if the control's value falls between the specified range of dates.
   * @param control - The form control to validate.
   * @returns An object with validation errors if the control's value is not within the range, otherwise null.
   */
  validate(control: AbstractControl): { [key: string]: any } | null {
    return this.datesValidator.between(this.range[0], this.range[1])(control);
  }
}

