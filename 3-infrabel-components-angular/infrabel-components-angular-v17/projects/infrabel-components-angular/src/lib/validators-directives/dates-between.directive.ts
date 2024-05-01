/* eslint-disable no-use-before-define */
import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';
import { DatesValidators } from './../validators/dates.validator';

@Directive({
  selector: '[infDatesBetween]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: DatesBetweenDirective,
      multi: true
    }
  ]
})
export class DatesBetweenDirective implements Validator {
  @Input('infDatesBetween') range: Date[] = [];

  validate(control: AbstractControl): { [key: string]: any } | null {
    return DatesValidators.between(this.range[0], this.range[1])(control);
  }
}
