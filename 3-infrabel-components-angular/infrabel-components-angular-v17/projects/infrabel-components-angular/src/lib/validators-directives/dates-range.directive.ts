/* eslint-disable no-use-before-define */
import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { DatesValidatorService } from '../validators/dates-validator.service';

@Directive({
  selector: '[infDatesRange]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: DatesRangeDirective,
      multi: true
    }
  ]
})
export class DatesRangeDirective implements Validator {

  constructor(private datesValidator: DatesValidatorService) {}

  validate(control: AbstractControl): { [key: string]: any } | null {
    return this.datesValidator.range()(control);
  }
}
