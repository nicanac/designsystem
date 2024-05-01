/* eslint-disable no-use-before-define */
import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { DatesValidators } from '../validators/dates.validator';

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
  validate(control: AbstractControl): { [key: string]: any } | null {
    return DatesValidators.range()(control);
  }
}
